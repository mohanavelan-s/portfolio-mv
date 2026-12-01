import type { VercelRequest, VercelResponse } from '@vercel/node';
import { isAllowedOrigin, isHoneypotTriggered, validateContactInput } from './_lib/validator.js';
import { checkRateLimit, getClientIp } from './_lib/rateLimiter.js';
import { sendContactEmail, sendVisitorAcknowledgement } from './_lib/emailService.js';
import { ContactApiResponse } from './_lib/types.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  // 1. Only allow POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      success: false,
      error: 'Method not allowed. POST is required.',
    } satisfies ContactApiResponse);
    return;
  }

  // 2. Enforce application/json Content-Type
  const contentType = (req.headers['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    res.status(400).json({
      success: false,
      error: 'Invalid Content-Type. Expected application/json.',
    } satisfies ContactApiResponse);
    return;
  }

  // 3. Origin / Referer validation
  const originHeader = (req.headers['origin'] || req.headers['referer']) as string | undefined;
  if (!isAllowedOrigin(originHeader)) {
    res.status(403).json({
      success: false,
      error: 'Forbidden request origin.',
    } satisfies ContactApiResponse);
    return;
  }

  // 4. Safely parse JSON body
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({
        success: false,
        error: 'Malformed JSON payload.',
      } satisfies ContactApiResponse);
      return;
    }
  }

  if (!body || typeof body !== 'object') {
    res.status(400).json({
      success: false,
      error: 'Missing or invalid request payload.',
    } satisfies ContactApiResponse);
    return;
  }

  // 5. Rate limiting (per-IP)
  const clientIp = getClientIp(req);
  const rateLimitResult = await checkRateLimit(clientIp);

  if (rateLimitResult.status === 'error') {
    res.status(503).json({
      success: false,
      error: 'Rate limiting service temporarily unavailable. Please try again shortly.',
    } satisfies ContactApiResponse);
    return;
  }

  if (rateLimitResult.status === 'rate_limited') {
    res.setHeader('Retry-After', String(rateLimitResult.retryAfter || 900));
    res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a few minutes before submitting again.',
    } satisfies ContactApiResponse);
    return;
  }

  // 6. Honeypot check (Silently discard bot spam without sending email)
  if (isHoneypotTriggered(body)) {
    console.log('[Contact API] Honeypot triggered, discarding request quietly.');
    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received.',
    } satisfies ContactApiResponse);
    return;
  }

  // 7. Server-side validation and sanitization
  const validation = validateContactInput(body);
  if (!validation.valid || !validation.data) {
    res.status(400).json({
      success: false,
      error: validation.error || 'Invalid form input.',
      fieldErrors: validation.fieldErrors,
    } satisfies ContactApiResponse);
    return;
  }

  // 8. Dispatch owner notification email via Resend
  const emailResult = await sendContactEmail(validation.data);

  if (!emailResult.success) {
    if (
      emailResult.error === 'CONFIG_MISSING_API_KEY' ||
      emailResult.error === 'CONFIG_MISSING_FROM_EMAIL'
    ) {
      res.status(503).json({
        success: false,
        error: 'Contact email service is not configured yet. Please email directly at mohanavelandev@gmail.com.',
      } satisfies ContactApiResponse);
      return;
    }

    res.status(502).json({
      success: false,
      error: 'Unable to deliver message at this moment. Please email directly at mohanavelandev@gmail.com.',
    } satisfies ContactApiResponse);
    return;
  }

  // 9. Dispatch automatic personalized acknowledgement email to visitor
  // Treated as a separate operation: if owner notification was accepted,
  // do not fail the request or mislead the user if the acknowledgement fails.
  try {
    const ackResult = await sendVisitorAcknowledgement(validation.data);
    if (!ackResult.success) {
      console.warn('[Contact API] Visitor acknowledgement dispatch failed. Safe status code:', ackResult.error || 'Unknown');
    }
  } catch (ackErr) {
    console.warn('[Contact API] Unexpected error during visitor acknowledgement dispatch.');
  }

  // 10. Successful response
  res.status(200).json({
    success: true,
    message: 'Thank you! Your message has been sent successfully.',
  } satisfies ContactApiResponse);
}
