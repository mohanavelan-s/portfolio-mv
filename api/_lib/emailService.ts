import { Resend } from 'resend';
import { ValidatedContactData } from './types.js';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface SendEmailResult {
  success: boolean;
  id?: string;
  error?: 'CONFIG_MISSING_API_KEY' | 'CONFIG_MISSING_FROM_EMAIL' | 'TIMEOUT' | 'PROVIDER_ERROR';
  details?: string;
}

/**
 * Sends notification email to the portfolio owner (mohanavelandev@gmail.com).
 */
export async function sendContactEmail(
  data: ValidatedContactData,
  options?: {
    apiKey?: string;
    fromEmail?: string;
    toEmail?: string;
    timeoutMs?: number;
  }
): Promise<SendEmailResult> {
  const apiKey = options?.apiKey ?? process.env.RESEND_API_KEY;
  const fromEmail = options?.fromEmail ?? process.env.CONTACT_FROM_EMAIL;
  const toEmail = options?.toEmail ?? (process.env.CONTACT_TO_EMAIL || 'mohanavelandev@gmail.com');
  const timeoutMs = options?.timeoutMs ?? 10000;

  if (!apiKey || apiKey.trim().length === 0) {
    console.error('[EmailService] Missing RESEND_API_KEY environment variable.');
    return {
      success: false,
      error: 'CONFIG_MISSING_API_KEY',
    };
  }

  if (!fromEmail || fromEmail.trim().length === 0) {
    console.error('[EmailService] Missing CONTACT_FROM_EMAIL environment variable.');
    return {
      success: false,
      error: 'CONFIG_MISSING_FROM_EMAIL',
    };
  }

  const timestampIso = new Date().toISOString();
  const timestampFormatted = new Date().toUTCString();

  const textBody = `New portfolio contact form submission received on mvdev.in:

From: ${data.name} <${data.email}>
Subject: ${data.subject}
Date: ${timestampFormatted} (${timestampIso})

Message:
------------------------------------------------------------
${data.message}
------------------------------------------------------------

Reply directly to this email to contact ${data.name} at ${data.email}.
`;

  const htmlBody = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Portfolio Contact: ${escapeHtml(data.subject)}</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #292828; background-color: #f8f8f7; margin: 0; padding: 24px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e5e5e4; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
      <tr>
        <td style="padding: 24px 32px; background: #292828; color: #ffffff;">
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #aaaaaa; display: block; font-weight: 600;">mvdev.in Portfolio</span>
          <h1 style="margin: 4px 0 0 0; font-size: 20px; font-weight: 600; color: #ffffff; letter-spacing: -0.02em;">New Contact Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding: 32px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
            <tr>
              <td style="padding: 6px 0; color: #777777; font-size: 13px; width: 90px; vertical-align: top;">From:</td>
              <td style="padding: 6px 0; color: #292828; font-size: 14px; font-weight: 600;">${escapeHtml(data.name)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #777777; font-size: 13px; vertical-align: top;">Email:</td>
              <td style="padding: 6px 0; color: #292828; font-size: 14px;"><a href="mailto:${escapeHtml(data.email)}" style="color: #292828; text-decoration: underline;">${escapeHtml(data.email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #777777; font-size: 13px; vertical-align: top;">Subject:</td>
              <td style="padding: 6px 0; color: #292828; font-size: 14px; font-weight: 500;">${escapeHtml(data.subject)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #777777; font-size: 13px; vertical-align: top;">Received:</td>
              <td style="padding: 6px 0; color: #777777; font-size: 13px;">${escapeHtml(timestampFormatted)}</td>
            </tr>
          </table>

          <div style="background: #f8f8f7; border: 1px solid #eeeeed; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
            <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #777777; display: block; margin-bottom: 8px;">Message Content:</span>
            <p style="margin: 0; font-size: 14px; color: #333231; white-space: pre-wrap; word-break: break-word; font-family: inherit;">${escapeHtml(data.message)}</p>
          </div>

          <p style="margin: 0; font-size: 12px; color: #888888; border-top: 1px solid #eeeeed; padding-top: 16px;">
            Reply directly to this email to respond to ${escapeHtml(data.name)} (&lt;${escapeHtml(data.email)}&gt;).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const resend = new Resend(apiKey);

  try {
    const sendPromise = resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `Portfolio Contact: ${data.subject}`,
      text: textBody,
      html: htmlBody,
    });

    const timeoutPromise = new Promise<{ data: null; error: { name: string; message: string } }>((_, reject) => {
      setTimeout(() => reject(new Error('TIMEOUT')), timeoutMs);
    });

    const { data: resendData, error: resendError } = await Promise.race([sendPromise, timeoutPromise]);

    if (resendError) {
      console.error('[EmailService] Resend API rejected message. Code/Type:', resendError.name || 'Unknown');
      return {
        success: false,
        error: 'PROVIDER_ERROR',
        details: resendError.name,
      };
    }

    if (!resendData?.id) {
      console.error('[EmailService] Resend API returned empty message id.');
      return {
        success: false,
        error: 'PROVIDER_ERROR',
      };
    }

    console.log(`[EmailService] Owner notification successfully dispatched. Message ID: ${resendData.id}`);
    return {
      success: true,
      id: resendData.id,
    };
  } catch (err) {
    if (err instanceof Error && err.message === 'TIMEOUT') {
      console.error('[EmailService] Owner email dispatch timed out.');
      return {
        success: false,
        error: 'TIMEOUT',
      };
    }

    console.error('[EmailService] Unexpected network or client error during owner email dispatch.');
    return {
      success: false,
      error: 'PROVIDER_ERROR',
    };
  }
}

/**
 * Sends automatic personalized acknowledgement email to the visitor.
 */
export async function sendVisitorAcknowledgement(
  data: ValidatedContactData,
  options?: {
    apiKey?: string;
    fromEmail?: string;
    replyToEmail?: string;
    timeoutMs?: number;
  }
): Promise<SendEmailResult> {
  const apiKey = options?.apiKey ?? process.env.RESEND_API_KEY;
  const fromEmail = options?.fromEmail ?? process.env.CONTACT_FROM_EMAIL;
  const replyToEmail = options?.replyToEmail ?? (process.env.CONTACT_TO_EMAIL || 'mohanavelandev@gmail.com');
  const timeoutMs = options?.timeoutMs ?? 10000;

  if (!apiKey || apiKey.trim().length === 0) {
    console.error('[EmailService] Missing RESEND_API_KEY environment variable for acknowledgement.');
    return {
      success: false,
      error: 'CONFIG_MISSING_API_KEY',
    };
  }

  if (!fromEmail || fromEmail.trim().length === 0) {
    console.error('[EmailService] Missing CONTACT_FROM_EMAIL environment variable for acknowledgement.');
    return {
      success: false,
      error: 'CONFIG_MISSING_FROM_EMAIL',
    };
  }

  const textBody = `Hi ${data.name},

Thanks for reaching out through my portfolio! I've received your message and appreciate you taking the time to contact me.

I'll review it and get back to you as soon as I can.

Best,
Mohanavelan
`;

  const htmlBody = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Thanks for reaching out</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #292828; background-color: #f8f8f7; margin: 0; padding: 24px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e5e5e4; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
      <tr>
        <td style="padding: 24px 32px; background: #292828; color: #ffffff;">
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #aaaaaa; display: block; font-weight: 600;">Mohanavelan S · mvdev.in</span>
          <h1 style="margin: 4px 0 0 0; font-size: 20px; font-weight: 600; color: #ffffff; letter-spacing: -0.02em;">Thanks for reaching out</h1>
        </td>
      </tr>
      <tr>
        <td style="padding: 32px;">
          <p style="margin: 0 0 16px 0; font-size: 15px; color: #292828;">Hi ${escapeHtml(data.name)},</p>
          <p style="margin: 0 0 16px 0; font-size: 14px; color: #444342; line-height: 1.6;">
            Thanks for reaching out through my portfolio! I've received your message and appreciate you taking the time to contact me.
          </p>
          <p style="margin: 0 0 24px 0; font-size: 14px; color: #444342; line-height: 1.6;">
            I'll review it and get back to you as soon as I can.
          </p>
          <p style="margin: 0; font-size: 14px; color: #292828; font-weight: 600;">
            Best,<br />
            Mohanavelan S
          </p>
          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #eeeeed; font-size: 12px; color: #888888;">
            <a href="https://mvdev.in" style="color: #292828; text-decoration: none; font-weight: 500;">mvdev.in</a> · Software &amp; AI Engineering
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const resend = new Resend(apiKey);

  try {
    const sendPromise = resend.emails.send({
      from: fromEmail,
      to: [data.email],
      replyTo: replyToEmail,
      subject: 'Thanks for reaching out',
      text: textBody,
      html: htmlBody,
    });

    const timeoutPromise = new Promise<{ data: null; error: { name: string; message: string } }>((_, reject) => {
      setTimeout(() => reject(new Error('TIMEOUT')), timeoutMs);
    });

    const { data: resendData, error: resendError } = await Promise.race([sendPromise, timeoutPromise]);

    if (resendError) {
      console.warn('[EmailService] Resend API rejected visitor acknowledgement. Code/Type:', resendError.name || 'Unknown');
      return {
        success: false,
        error: 'PROVIDER_ERROR',
        details: resendError.name,
      };
    }

    if (!resendData?.id) {
      console.warn('[EmailService] Resend API returned empty id for visitor acknowledgement.');
      return {
        success: false,
        error: 'PROVIDER_ERROR',
      };
    }

    console.log(`[EmailService] Visitor acknowledgement successfully dispatched. Message ID: ${resendData.id}`);
    return {
      success: true,
      id: resendData.id,
    };
  } catch (err) {
    if (err instanceof Error && err.message === 'TIMEOUT') {
      console.warn('[EmailService] Visitor acknowledgement dispatch timed out.');
      return {
        success: false,
        error: 'TIMEOUT',
      };
    }

    console.warn('[EmailService] Error during visitor acknowledgement dispatch.');
    return {
      success: false,
      error: 'PROVIDER_ERROR',
    };
  }
}
