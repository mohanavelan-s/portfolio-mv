import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';

export const mockResendSend = vi.fn();

vi.mock('resend', () => {
  return {
    Resend: class {
      emails = {
        send: mockResendSend,
      };
    },
  };
});

import { validateContactInput, isAllowedOrigin, isHoneypotTriggered } from '../api/_lib/validator.js';
import { checkRateLimit, getClientIp, _resetMemoryStore } from '../api/_lib/rateLimiter.js';
import { sendContactEmail, sendVisitorAcknowledgement, escapeHtml } from '../api/_lib/emailService.js';
import handler from '../api/contact.js';
import fs from 'fs';
import path from 'path';

// Helper to create mock VercelRequest and VercelResponse
function createMockHttp({
  method = 'POST',
  headers = { 'content-type': 'application/json', origin: 'https://mvdev.in' },
  body = {},
  remoteAddress = '192.168.1.100',
}: {
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
  remoteAddress?: string;
} = {}) {
  const req: any = {
    method,
    headers: { ...headers },
    body,
    socket: { remoteAddress },
  };

  const resData: {
    statusCode: number;
    headers: Record<string, string>;
    jsonBody?: any;
    ended: boolean;
  } = {
    statusCode: 200,
    headers: {},
    ended: false,
  };

  const res: any = {
    status(code: number) {
      resData.statusCode = code;
      return res;
    },
    setHeader(name: string, value: string) {
      resData.headers[name] = value;
      return res;
    },
    json(body: any) {
      resData.jsonBody = body;
      resData.ended = true;
      return res;
    },
    end() {
      resData.ended = true;
      return res;
    },
    get statusCode() {
      return resData.statusCode;
    },
  };

  return { req, res, resData };
}

describe('1. Contact Input Validation & Sanitization', () => {
  it('accepts valid input and trims whitespace', () => {
    const result = validateContactInput({
      name: '  Alex Smith  ',
      email: ' alex@example.com ',
      subject: '  Collaboration Project  ',
      message: '  Hello, let us build something together.  ',
    });

    expect(result.valid).toBe(true);
    expect(result.data).toEqual({
      name: 'Alex Smith',
      email: 'alex@example.com',
      subject: 'Collaboration Project',
      message: 'Hello, let us build something together.',
    });
  });

  it('provides a default subject when omitted or empty', () => {
    const result = validateContactInput({
      name: 'Alex Smith',
      email: 'alex@example.com',
      message: 'Hello!',
    });

    expect(result.valid).toBe(true);
    expect(result.data?.subject).toBe('Portfolio Inquiry');
  });

  it('rejects missing or empty name', () => {
    const result = validateContactInput({
      name: '   ',
      email: 'alex@example.com',
      message: 'Hello!',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.name).toBeDefined();
  });

  it('rejects name exceeding 100 characters', () => {
    const result = validateContactInput({
      name: 'A'.repeat(101),
      email: 'alex@example.com',
      message: 'Hello!',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.name).toContain('cannot exceed 100');
  });

  it('rejects CR/LF injection in name', () => {
    const result = validateContactInput({
      name: 'Alex\r\nBcc: victim@example.com',
      email: 'alex@example.com',
      message: 'Hello!',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.name).toContain('invalid line break');
  });

  it('rejects invalid email formats', () => {
    const invalidEmails = ['invalid-email', 'alex@', '@domain.com', 'alex@domain'];
    for (const email of invalidEmails) {
      const result = validateContactInput({
        name: 'Alex',
        email,
        message: 'Hello!',
      });
      expect(result.valid).toBe(false);
      expect(result.fieldErrors?.email).toBeDefined();
    }
  });

  it('rejects CR/LF injection in email address', () => {
    const result = validateContactInput({
      name: 'Alex',
      email: 'alex@example.com\nSubject: Injected',
      message: 'Hello!',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.email).toBeDefined();
  });

  it('rejects CR/LF injection in subject', () => {
    const result = validateContactInput({
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Legit Subject\r\nBcc: evil@phish.com',
      message: 'Hello!',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.subject).toBeDefined();
  });

  it('rejects missing or empty message', () => {
    const result = validateContactInput({
      name: 'Alex',
      email: 'alex@example.com',
      message: '   ',
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.message).toBeDefined();
  });

  it('rejects message exceeding 5000 characters', () => {
    const result = validateContactInput({
      name: 'Alex',
      email: 'alex@example.com',
      message: 'M'.repeat(5001),
    });

    expect(result.valid).toBe(false);
    expect(result.fieldErrors?.message).toContain('cannot exceed 5000');
  });
});

describe('2. Honeypot & Origin Validation', () => {
  it('detects honeypot field when populated', () => {
    expect(isHoneypotTriggered({ honeypot: 'spam-bot-value' })).toBe(true);
    expect(isHoneypotTriggered({ company_hp: 'spam-bot-value' })).toBe(true);
    expect(isHoneypotTriggered({ website: 'https://spam.com' })).toBe(true);
    expect(isHoneypotTriggered({ honeypot: '' })).toBe(false);
    expect(isHoneypotTriggered({})).toBe(false);
  });

  it('allows production portfolio origins', () => {
    expect(isAllowedOrigin('https://mvdev.in')).toBe(true);
    expect(isAllowedOrigin('https://www.mvdev.in')).toBe(true);
    expect(isAllowedOrigin('https://mvdev.in/contact')).toBe(true);
  });

  it('allows local development and preview origins', () => {
    expect(isAllowedOrigin('http://localhost:3000')).toBe(true);
    expect(isAllowedOrigin('http://localhost:5173')).toBe(true);
    expect(isAllowedOrigin('http://127.0.0.1:3000')).toBe(true);
    expect(isAllowedOrigin('https://preview-deploy.vercel.app')).toBe(true);
  });

  it('rejects unauthorized external origins', () => {
    expect(isAllowedOrigin('https://malicious-phishing.com')).toBe(false);
    expect(isAllowedOrigin('http://mvdev.in')).toBe(false); // Insecure HTTP in production
    expect(isAllowedOrigin('not-a-valid-url')).toBe(false);
  });
});

describe('3. Rate Limiting', () => {
  beforeEach(() => {
    _resetMemoryStore();
  });

  it('extracts IP correctly from trusted Cloudflare & Vercel headers', () => {
    expect(getClientIp({ headers: { 'cf-connecting-ip': '203.0.113.195' } })).toBe('203.0.113.195');
    expect(getClientIp({ headers: { 'x-real-ip': '198.51.100.42' } })).toBe('198.51.100.42');
    expect(getClientIp({ headers: { 'x-vercel-forwarded-for': '198.51.100.43, 10.0.0.1' } })).toBe('198.51.100.43');
    expect(getClientIp({ headers: { 'x-forwarded-for': '198.51.100.44, 10.0.0.2' } })).toBe('198.51.100.44');
    expect(getClientIp({ headers: {}, socket: { remoteAddress: '127.0.0.1' } })).toBe('127.0.0.1');
  });

  it('allows up to 5 requests per IP in a 15-minute window and blocks the 6th', async () => {
    const ip = '192.0.2.1';

    // First 5 requests should be allowed
    for (let i = 1; i <= 5; i++) {
      const res = await checkRateLimit(ip);
      expect(res.allowed).toBe(true);
      expect(res.status).toBe('allowed');
      expect(res.remaining).toBe(5 - i);
    }

    // 6th request must be rate limited
    const blocked = await checkRateLimit(ip);
    expect(blocked.allowed).toBe(false);
    expect(blocked.status).toBe('rate_limited');
    expect(blocked.retryAfter).toBeGreaterThan(0);
    expect(blocked.remaining).toBe(0);

    // Another IP should still be allowed
    const otherIpRes = await checkRateLimit('192.0.2.2');
    expect(otherIpRes.allowed).toBe(true);
  });
});

describe('4. Email Content & Sanitization', () => {
  it('escapes HTML special characters safely', () => {
    const malicious = '<script>alert("XSS")</script> & "quotes" \'single\'';
    const escaped = escapeHtml(malicious);

    expect(escaped).not.toContain('<script>');
    expect(escaped).toContain('&lt;script&gt;');
    expect(escaped).toContain('&amp;');
    expect(escaped).toContain('&quot;');
    expect(escaped).toContain('&#39;');
  });

  it('returns safe error when RESEND_API_KEY is missing', async () => {
    const result = await sendContactEmail(
      {
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Inquiry',
        message: 'Hello',
      },
      { apiKey: '', fromEmail: 'contact@mvdev.in' }
    );

    expect(result.success).toBe(false);
    expect(result.error).toBe('CONFIG_MISSING_API_KEY');
  });

  it('returns safe error when CONTACT_FROM_EMAIL is missing', async () => {
    const result = await sendContactEmail(
      {
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Inquiry',
        message: 'Hello',
      },
      { apiKey: 're_test_key', fromEmail: '' }
    );

    expect(result.success).toBe(false);
    expect(result.error).toBe('CONFIG_MISSING_FROM_EMAIL');
  });

  it('personalizes visitor acknowledgement email with visitor name and escapes HTML in name', async () => {
    let capturedParams: any = null;
    mockResendSend.mockImplementationOnce(async (params: any) => {
      capturedParams = params;
      return { data: { id: 'msg_ack_test_123' }, error: null };
    });

    const result = await sendVisitorAcknowledgement(
      {
        name: 'Sarah Connor <img src=x onerror=alert(1)>',
        email: 'sarah@resistance.org',
        subject: 'Defense System Review',
        message: 'Confidential strategic plans.',
      },
      {
        apiKey: 're_test_key',
        fromEmail: 'Mohanavelan S <contact@mvdev.in>',
        replyToEmail: 'mohanavelandev@gmail.com',
      }
    );

    expect(result.success).toBe(true);
    expect(capturedParams).toBeDefined();
    expect(capturedParams.to).toEqual(['sarah@resistance.org']);
    expect(capturedParams.from).toBe('Mohanavelan S <contact@mvdev.in>');
    expect(capturedParams.replyTo).toBe('mohanavelandev@gmail.com');
    expect(capturedParams.subject).toBe('Thanks for reaching out');
    expect(capturedParams.text).toContain('Hi Sarah Connor <img src=x onerror=alert(1)>,');
    expect(capturedParams.text).toContain("Thanks for reaching out through my portfolio!");
    expect(capturedParams.html).toContain('Hi Sarah Connor &lt;img src=x onerror=alert(1)&gt;,');
    // Ensure original message content is NOT disclosed in the acknowledgement
    expect(capturedParams.text).not.toContain('Confidential strategic plans');
    expect(capturedParams.html).not.toContain('Confidential strategic plans');

    mockResendSend.mockReset();
  });

  it('returns safe error when RESEND_API_KEY is missing for acknowledgement', async () => {
    const result = await sendVisitorAcknowledgement(
      {
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Inquiry',
        message: 'Hello',
      },
      { apiKey: '', fromEmail: 'contact@mvdev.in' }
    );

    expect(result.success).toBe(false);
    expect(result.error).toBe('CONFIG_MISSING_API_KEY');
  });

  it('returns safe error when CONTACT_FROM_EMAIL is missing for acknowledgement', async () => {
    const result = await sendVisitorAcknowledgement(
      {
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Inquiry',
        message: 'Hello',
      },
      { apiKey: 're_test_key', fromEmail: '' }
    );

    expect(result.success).toBe(false);
    expect(result.error).toBe('CONFIG_MISSING_FROM_EMAIL');
  });
});

describe('5. Serverless API Endpoint (POST /api/contact)', () => {
  beforeEach(() => {
    _resetMemoryStore();
    mockResendSend.mockReset();
  });

  it('rejects non-POST HTTP methods with 405 Method Not Allowed and sets Allow header', async () => {
    for (const method of ['GET', 'PUT', 'DELETE', 'PATCH']) {
      const { req, res, resData } = createMockHttp({ method });
      await handler(req, res);

      expect(resData.statusCode).toBe(405);
      expect(resData.headers['Allow']).toBe('POST');
      expect(resData.jsonBody.success).toBe(false);
      expect(resData.jsonBody.error).toContain('Method not allowed');
    }
  });

  it('rejects invalid Content-Type with 400 Bad Request', async () => {
    const { req, res, resData } = createMockHttp({
      headers: { 'content-type': 'text/plain' },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(400);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.jsonBody.error).toContain('application/json');
  });

  it('rejects disallowed Origin with 403 Forbidden', async () => {
    const { req, res, resData } = createMockHttp({
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil-unauthorized-site.com',
      },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(403);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.jsonBody.error).toContain('Forbidden');
  });

  it('rejects missing or empty form fields with 400 and fieldErrors', async () => {
    const { req, res, resData } = createMockHttp({
      body: { name: '', email: 'not-an-email', message: '' },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(400);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.jsonBody.fieldErrors).toBeDefined();
    expect(resData.jsonBody.fieldErrors.name).toBeDefined();
    expect(resData.jsonBody.fieldErrors.email).toBeDefined();
    expect(resData.jsonBody.fieldErrors.message).toBeDefined();
    expect(mockResendSend).not.toHaveBeenCalled();
  });

  it('silently discards spam when honeypot is populated and returns 200 without sending email', async () => {
    const { req, res, resData } = createMockHttp({
      body: {
        name: 'Bot User',
        email: 'bot@spam.com',
        message: 'Spam message',
        honeypot: 'bot-filled-field',
      },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(200);
    expect(resData.jsonBody.success).toBe(true);
    expect(mockResendSend).not.toHaveBeenCalled();
  });

  it('enforces rate limiting and returns 429 when threshold is reached', async () => {
    const testIp = '10.20.30.40';

    // Submit 5 valid requests (they may fail at missing config, but consume rate limits)
    for (let i = 0; i < 5; i++) {
      const { req, res } = createMockHttp({
        remoteAddress: testIp,
        body: {
          name: 'Tester',
          email: 'test@example.com',
          message: 'Valid inquiry message.',
        },
      });
      await handler(req, res);
    }

    // 6th request must be rejected with 429
    const { req, res, resData } = createMockHttp({
      remoteAddress: testIp,
      body: {
        name: 'Tester',
        email: 'test@example.com',
        message: 'Valid inquiry message.',
      },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(429);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.headers['Retry-After']).toBeDefined();
  });

  it('returns 503 when Resend credentials are not configured without leaking internals', async () => {
    const originalKey = process.env.RESEND_API_KEY;
    const originalFrom = process.env.CONTACT_FROM_EMAIL;
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_FROM_EMAIL;

    const { req, res, resData } = createMockHttp({
      body: {
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Engineering Position',
        message: 'I would like to discuss an opportunity.',
      },
    });
    await handler(req, res);

    expect(resData.statusCode).toBe(503);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.jsonBody.error).toContain('not configured yet');
    // Ensure no stack traces or secrets leak in response
    expect(JSON.stringify(resData.jsonBody)).not.toContain('RESEND_API_KEY');

    // Restore env
    if (originalKey) process.env.RESEND_API_KEY = originalKey;
    if (originalFrom) process.env.CONTACT_FROM_EMAIL = originalFrom;
  });

  it('delivers email successfully using mocked Resend, dispatching both owner notification and visitor acknowledgement', async () => {
    process.env.RESEND_API_KEY = 're_test_mock_key';
    process.env.CONTACT_FROM_EMAIL = 'Mohanavelan S <contact@mvdev.in>';
    process.env.CONTACT_TO_EMAIL = 'mohanavelandev@gmail.com';

    const capturedSendCalls: any[] = [];
    mockResendSend.mockImplementation(async (params: any) => {
      capturedSendCalls.push(params);
      return { data: { id: `msg_resend_mock_${capturedSendCalls.length}` }, error: null };
    });

    const { req, res, resData } = createMockHttp({
      body: {
        name: 'Grace Hopper',
        email: 'grace@navy.mil',
        subject: 'Compiler Research',
        message: 'We should collaborate on distributed systems.',
        // Attacker attempting to override destination / sender
        to: 'attacker@evil.com',
        from: 'spoofed@evil.com',
      },
    });

    await handler(req, res);

    expect(resData.statusCode).toBe(200);
    expect(resData.jsonBody.success).toBe(true);
    expect(resData.jsonBody.message).toContain('sent successfully');

    // Exactly 2 emails dispatched: Owner notification, then Visitor acknowledgement
    expect(mockResendSend).toHaveBeenCalledTimes(2);
    expect(capturedSendCalls.length).toBe(2);

    // 1. Owner notification email assertions
    const ownerEmail = capturedSendCalls[0];
    expect(ownerEmail.from).toBe('Mohanavelan S <contact@mvdev.in>');
    expect(ownerEmail.to).toEqual(['mohanavelandev@gmail.com']);
    expect(ownerEmail.replyTo).toBe('grace@navy.mil');
    expect(ownerEmail.subject).toBe('Portfolio Contact: Compiler Research');
    expect(ownerEmail.text).toContain('From: Grace Hopper <grace@navy.mil>');
    expect(ownerEmail.text).toContain('Compiler Research');
    expect(ownerEmail.text).toContain('We should collaborate on distributed systems.');
    expect(ownerEmail.html).toContain('Grace Hopper');

    // 2. Visitor acknowledgement email assertions
    const ackEmail = capturedSendCalls[1];
    expect(ackEmail.from).toBe('Mohanavelan S <contact@mvdev.in>');
    expect(ackEmail.to).toEqual(['grace@navy.mil']);
    expect(ackEmail.replyTo).toBe('mohanavelandev@gmail.com');
    expect(ackEmail.subject).toBe('Thanks for reaching out');
    expect(ackEmail.text).toContain('Hi Grace Hopper,');
    expect(ackEmail.text).toContain("Thanks for reaching out through my portfolio! I've received your message");
    expect(ackEmail.text).toContain('Mohanavelan');
    // Ensure visitor message is not echoed back
    expect(ackEmail.text).not.toContain('We should collaborate on distributed systems.');
    expect(ackEmail.html).toContain('Hi Grace Hopper,');
    expect(ackEmail.html).not.toContain('We should collaborate on distributed systems.');

    mockResendSend.mockReset();
  });

  it('remains resilient and returns 200 if visitor acknowledgement fails after owner email succeeds', async () => {
    process.env.RESEND_API_KEY = 're_test_mock_key';
    process.env.CONTACT_FROM_EMAIL = 'Mohanavelan S <contact@mvdev.in>';
    process.env.CONTACT_TO_EMAIL = 'mohanavelandev@gmail.com';

    // First call (owner) succeeds, second call (ack) fails
    mockResendSend
      .mockResolvedValueOnce({
        data: { id: 'msg_owner_success' },
        error: null,
      })
      .mockResolvedValueOnce({
        data: null,
        error: { name: 'rate_limit_exceeded', message: 'Resend rate limited' },
      });

    const { req, res, resData } = createMockHttp({
      body: {
        name: 'Katherine Johnson',
        email: 'kjohnson@nasa.gov',
        subject: 'Orbital Mechanics',
        message: 'Calculations look solid.',
      },
    });

    await handler(req, res);

    expect(resData.statusCode).toBe(200);
    expect(resData.jsonBody.success).toBe(true);
    expect(resData.jsonBody.message).toContain('sent successfully');
    expect(mockResendSend).toHaveBeenCalledTimes(2);

    mockResendSend.mockReset();
  });

  it('handles Resend provider error safely and returns 502 with non-sensitive message without sending acknowledgement', async () => {
    process.env.RESEND_API_KEY = 're_test_mock_key';
    process.env.CONTACT_FROM_EMAIL = 'Mohanavelan S <contact@mvdev.in>';

    mockResendSend.mockResolvedValueOnce({
      data: null,
      error: { name: 'validation_error', message: 'Domain not verified' },
    });

    const { req, res, resData } = createMockHttp({
      body: {
        name: 'Ada Lovelace',
        email: 'ada@analytical.org',
        message: 'First program ideas.',
      },
    });

    await handler(req, res);

    expect(resData.statusCode).toBe(502);
    expect(resData.jsonBody.success).toBe(false);
    expect(resData.jsonBody.error).toContain('Unable to deliver message at this moment');
    // Ensure raw provider error details are not dumped in the response
    expect(JSON.stringify(resData.jsonBody)).not.toContain('Domain not verified');
    // Acknowledgement must never be attempted if owner notification failed
    expect(mockResendSend).toHaveBeenCalledTimes(1);

    mockResendSend.mockReset();
  });
});

describe('6. Security & Build Asset Verification', () => {
  it('confirms that no private API key or secret token exists in dist assets', () => {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(distPath)) {
      return; // If not built yet, skip
    }

    const distAssets = fs.readdirSync(path.join(distPath, 'assets'));
    for (const file of distAssets) {
      if (file.endsWith('.js')) {
        const content = fs.readFileSync(path.join(distPath, 'assets', file), 'utf-8');
        expect(content).not.toContain('RESEND_API_KEY');
        expect(content).not.toContain('re_');
        expect(content).not.toContain('UPSTASH_REDIS_REST_TOKEN');
      }
    }
  });
});

describe('7. Portfolio Email CTA & Clipboard Actions', () => {
  it('verifies ContactSection CTA uses internal Link to /contact with Send a message label', () => {
    const filePath = path.resolve(process.cwd(), 'src/components/home/ContactSection.tsx');
    const content = fs.readFileSync(filePath, 'utf-8');

    // Main CTA must navigate to /contact, not use mailto:
    expect(content).toContain('to="/contact"');
    expect(content).not.toContain('href="mailto:mohanavelandev@gmail.com"');

    // Button label must be "Send a message", not the email address
    expect(content).toContain('Send a message');

    // Copy action must target the exact recipient address and handle error feedback
    expect(content).toContain("'mohanavelandev@gmail.com'");
    expect(content).toContain('Copied!');
    expect(content).toContain('Failed to copy');
  });

  it('verifies ContactPage CTA uses internal navigation and does not expose mailto as primary action', () => {
    const filePath = path.resolve(process.cwd(), 'src/pages/ContactPage.tsx');
    const content = fs.readFileSync(filePath, 'utf-8');

    // Main CTA must navigate internally, not use mailto:
    expect(content).toContain('to="/contact#direct-note"');
    expect(content).not.toContain('href="mailto:mohanavelandev@gmail.com"');
    expect(content).toContain('Send a message');

    // Copy action must target the exact recipient address and handle error feedback
    expect(content).toContain("'mohanavelandev@gmail.com'");
    expect(content).toContain('Copied!');
    expect(content).toContain('Failed to copy');
  });

  it('verifies dist production build has updated Send a message CTA', () => {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(distPath)) {
      return;
    }

    const distAssets = fs.readdirSync(path.join(distPath, 'assets'));
    let foundSendAMessage = false;
    for (const file of distAssets) {
      if (file.endsWith('.js')) {
        const content = fs.readFileSync(path.join(distPath, 'assets', file), 'utf-8');
        if (content.includes('Send a message')) {
          foundSendAMessage = true;
        }
      }
    }
    expect(foundSendAMessage).toBe(true);
  });
});

