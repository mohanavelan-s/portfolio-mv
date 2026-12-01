import { ContactPayload, ValidationResult } from './types.js';

// Standard RFC 5322 compliant email regex pattern
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Header injection pattern (Carriage Return or Line Feed)
const CRLF_REGEX = /[\r\n]/;

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 5000;

/**
 * Checks whether the incoming request origin is permitted.
 */
export function isAllowedOrigin(originHeader?: string | null): boolean {
  if (!originHeader) {
    // If no origin/referer is specified (e.g. server-to-server or test runner), allow
    return true;
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    return false;
  }

  const hostname = originUrl.hostname.toLowerCase();
  const protocol = originUrl.protocol.toLowerCase();

  // Production domain matches
  if (hostname === 'mvdev.in' || hostname === 'www.mvdev.in') {
    return protocol === 'https:';
  }

  // Vercel preview deployments (e.g., *-mohanavelan-s-portfolio.vercel.app)
  if (hostname.endsWith('.vercel.app') && protocol === 'https:') {
    return true;
  }

  // Local development environments
  const isLocalhost =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0';

  if (isLocalhost && (protocol === 'http:' || protocol === 'https:')) {
    return true;
  }

  return false;
}

/**
 * Checks if the honeypot field is populated.
 */
export function isHoneypotTriggered(body: unknown): boolean {
  if (!body || typeof body !== 'object') {
    return false;
  }
  const payload = body as Record<string, unknown>;
  const honeypotVal = payload.honeypot ?? payload.website ?? payload.company_hp;
  if (typeof honeypotVal === 'string' && honeypotVal.trim().length > 0) {
    return true;
  }
  return false;
}

/**
 * Validates and sanitizes incoming contact payload.
 */
export function validateContactInput(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      error: 'Invalid request body. JSON object expected.',
    };
  }

  const payload = body as ContactPayload;

  // Check honeypot first
  if (isHoneypotTriggered(payload)) {
    return {
      valid: false,
      isHoneypot: true,
      error: 'Spam detected.',
    };
  }

  const fieldErrors: Record<string, string> = {};

  // 1. Validate Name
  if (typeof payload.name !== 'string') {
    fieldErrors.name = 'Name is required.';
  } else {
    const trimmedName = payload.name.trim();
    if (trimmedName.length === 0) {
      fieldErrors.name = 'Name cannot be empty.';
    } else if (trimmedName.length > MAX_NAME_LENGTH) {
      fieldErrors.name = `Name cannot exceed ${MAX_NAME_LENGTH} characters.`;
    } else if (CRLF_REGEX.test(trimmedName)) {
      fieldErrors.name = 'Name contains invalid line break characters.';
    }
  }

  // 2. Validate Email
  if (typeof payload.email !== 'string') {
    fieldErrors.email = 'Email address is required.';
  } else {
    const trimmedEmail = payload.email.trim();
    if (trimmedEmail.length === 0) {
      fieldErrors.email = 'Email address cannot be empty.';
    } else if (trimmedEmail.length > MAX_EMAIL_LENGTH) {
      fieldErrors.email = `Email address cannot exceed ${MAX_EMAIL_LENGTH} characters.`;
    } else if (CRLF_REGEX.test(trimmedEmail)) {
      fieldErrors.email = 'Email contains invalid line break characters.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
  }

  // 3. Validate Subject (Optional, with safe default)
  let cleanSubject = 'Portfolio Inquiry';
  if (payload.subject !== undefined && payload.subject !== null) {
    if (typeof payload.subject !== 'string') {
      fieldErrors.subject = 'Subject must be a string.';
    } else {
      const trimmedSubject = payload.subject.trim();
      if (trimmedSubject.length > MAX_SUBJECT_LENGTH) {
        fieldErrors.subject = `Subject cannot exceed ${MAX_SUBJECT_LENGTH} characters.`;
      } else if (CRLF_REGEX.test(trimmedSubject)) {
        fieldErrors.subject = 'Subject contains invalid line break characters.';
      } else if (trimmedSubject.length > 0) {
        cleanSubject = trimmedSubject;
      }
    }
  }

  // 4. Validate Message
  if (typeof payload.message !== 'string') {
    fieldErrors.message = 'Message is required.';
  } else {
    const trimmedMessage = payload.message.trim();
    if (trimmedMessage.length === 0) {
      fieldErrors.message = 'Message cannot be empty.';
    } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      fieldErrors.message = `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      error: 'Please correct the highlighted form errors.',
      fieldErrors,
    };
  }

  return {
    valid: true,
    data: {
      name: (payload.name as string).trim(),
      email: (payload.email as string).trim(),
      subject: cleanSubject,
      message: (payload.message as string).trim(),
    },
  };
}
