export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  honeypot?: unknown;
}

export interface ValidatedContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  data?: ValidatedContactData;
  error?: string;
  fieldErrors?: Record<string, string>;
  isHoneypot?: boolean;
}

export interface RateLimitResult {
  allowed: boolean;
  status: 'allowed' | 'rate_limited' | 'error';
  retryAfter?: number;
  remaining?: number;
}

export interface ContactApiResponse {
  success: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}
