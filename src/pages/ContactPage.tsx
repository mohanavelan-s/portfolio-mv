import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { RouteMeta, Link } from '../router';
import { CORE_PAGES_SEO } from '../data/seo';
import { Mail, Linkedin, Github, Instagram, MapPin, Copy, Check, ArrowRight, Send, AlertCircle, Loader2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimeoutRef = useRef<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    const emailToCopy = 'mohanavelandev@gmail.com';
    if (copyTimeoutRef.current) {
      window.clearTimeout(copyTimeoutRef.current);
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailToCopy);
        setCopyStatus('copied');
        copyTimeoutRef.current = window.setTimeout(() => setCopyStatus('idle'), 2000);
        return;
      }

      if (typeof document !== 'undefined') {
        const textArea = document.createElement('textarea');
        textArea.value = emailToCopy;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          setCopyStatus('copied');
          copyTimeoutRef.current = window.setTimeout(() => setCopyStatus('idle'), 2000);
          return;
        }
      }

      throw new Error('Clipboard copy not supported or permitted');
    } catch {
      setCopyStatus('error');
      copyTimeoutRef.current = window.setTimeout(() => setCopyStatus('idle'), 2500);
    }
  };

  const validateClientForm = (): boolean => {
    const errors: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = 'Please enter your name.';
    } else if (trimmedName.length > 100) {
      errors.name = 'Name must be 100 characters or fewer.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    } else if (trimmedEmail.length > 254) {
      errors.email = 'Email address is too long.';
    }

    if (formData.subject.trim().length > 150) {
      errors.subject = 'Subject must be 150 characters or fewer.';
    }

    if (!trimmedMessage) {
      errors.message = 'Please enter your message.';
    } else if (trimmedMessage.length > 5000) {
      errors.message = 'Message must be 5,000 characters or fewer.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (!validateClientForm()) {
      setErrorMessage('Please correct the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || undefined,
          message: formData.message.trim(),
          honeypot: honeypot.trim() || undefined,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
        setHoneypot('');
      } else {
        setStatus('error');
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(
          data.error ||
            'Unable to deliver your message at this moment. Your message content has been preserved. Please try again or email directly at mohanavelandev@gmail.com.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'A network error occurred while sending your message. Your entered details have been preserved. Please try again or write directly to mohanavelandev@gmail.com.'
      );
    }
  };

  const seo = CORE_PAGES_SEO['/contact'];

  return (
    <>
      <RouteMeta
        title={seo.title}
        description={seo.description}
        canonical={seo.canonicalUrl}
        ogType={seo.ogType}
        ogImage={seo.ogImage}
        ogImageAlt={seo.ogImageAlt}
        jsonLd={seo.jsonLd}
      />

      <article className="w-full pt-28 pb-20 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto">
        {/* Top Header */}
        <div className="pb-6 border-b border-black/[0.06] mb-12 flex items-center justify-between">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777]">
            Connect &amp; Opportunities
          </span>
          <span className="font-mono text-[12px] text-[#292828] font-bold">Contact &amp; Connect</span>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-7">
            <span className="kicker-tag font-semibold text-[12px] tracking-widest uppercase text-[#777] mb-3 block">
              Initiate Collaboration
            </span>
            <h1 className="text-[clamp(38px,7.5vw,112px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] m-0 mb-6">
              Let&apos;s Build<br />
              Something.
            </h1>

            <div className="max-w-[620px] mb-8">
              <p className="text-[18px] sm:text-[20px] font-semibold text-[#292828] m-0 mb-2">
                Mohanavelan S
              </p>
              <p className="text-[16px] sm:text-[18px] leading-[1.4] font-medium text-[#444342] m-0 mb-4">
                Open to internships and full-time roles in AI, Data &amp; Software Engineering.
              </p>
              <p className="text-[14px] leading-relaxed text-[#555453] m-0">
                I am actively seeking software and AI engineering opportunities where I can design, build, and deploy production systems. Whether you have a role in mind, want to discuss an AI/ML architecture, or collaborate on a product — reach out directly.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact#direct-note"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('direct-note')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Send a message</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e4e4e3] transition-colors border border-black/[0.04] cursor-pointer"
                title={
                  copyStatus === 'copied'
                    ? 'Email copied to clipboard'
                    : copyStatus === 'error'
                    ? 'Failed to copy email'
                    : 'Copy email to clipboard'
                }
                aria-label={
                  copyStatus === 'copied'
                    ? 'Email copied to clipboard'
                    : copyStatus === 'error'
                    ? 'Failed to copy email'
                    : 'Copy email to clipboard'
                }
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : copyStatus === 'error' ? (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-600" />
                    <span className="text-amber-700">Failed to copy</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#555]" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <span className="sr-only" aria-live="polite">
                {copyStatus === 'copied'
                  ? 'Email address mohanavelandev@gmail.com copied to clipboard.'
                  : copyStatus === 'error'
                  ? 'Failed to copy email address to clipboard.'
                  : ''}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-end">
            <div className="image-card w-full max-w-[460px] aspect-square rounded-[32px] overflow-hidden relative shadow-xl">
              <img
                src="/assets/cta.png"
                alt="Mohanavelan S engineering workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Channels & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-12 border-t border-black/[0.08]">
          {/* Channels & Availability Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] block">
              Official Channels
            </span>

            <div className="pb-6 border-b border-black/[0.06]">
              <h3 className="text-[16px] sm:text-[18px] font-bold text-[#292828] m-0 mb-2 leading-snug">
                Final Year &amp; 2027 Graduation Availability
              </h3>
              <p className="text-[14px] text-[#444342] m-0 leading-relaxed">
                Available for internships, co-ops, and full-time software engineering, AI/ML engineering, and full-stack positions starting immediately or post-graduation (2023–2027).
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/mohanavelan-s"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white border border-black/[0.05] hover:border-black/[0.15] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-[#292828]" />
                  <div>
                    <span className="text-[14px] font-bold text-[#292828] block">GitHub</span>
                    <span className="text-[11px] text-[#777]">github.com/mohanavelan-s</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#888] group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://linkedin.com/in/mohanavelan-s"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white border border-black/[0.05] hover:border-black/[0.15] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#292828]" />
                  <div>
                    <span className="text-[14px] font-bold text-[#292828] block">LinkedIn</span>
                    <span className="text-[11px] text-[#777]">linkedin.com/in/mohanavelan-s</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#888] group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://instagram.com/zero._mv._"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white border border-black/[0.05] hover:border-black/[0.15] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#292828]" />
                  <div>
                    <span className="text-[14px] font-bold text-[#292828] block">Instagram</span>
                    <span className="text-[11px] text-[#777]">zero._mv._</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#888] group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="p-4 rounded-xl bg-white border border-black/[0.05] flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#292828]" />
                <div>
                  <span className="text-[14px] font-bold text-[#292828] block">Location</span>
                  <span className="text-[11px] text-[#777]">Tamil Nadu, India (Open to Remote &amp; Relocation)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Message Form */}
          <div id="direct-note" className="lg:col-span-7 bg-[#f4f4f3] p-8 sm:p-10 rounded-[32px] border border-black/[0.04]">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Send a Direct Note
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-semibold text-[#292828] tracking-tight mb-6">
              Start a Conversation
            </h2>

            {/* Submission Status Region (aria-live) */}
            <div aria-live="polite" className="sr-only">
              {status === 'submitting' && 'Sending your message, please wait.'}
              {status === 'success' && "Thanks for reaching out! I've received your message and will get back to you as soon as I can."}
              {status === 'error' && (errorMessage || 'An error occurred while sending your message.')}
            </div>

            {status === 'success' ? (
              <div className="p-8 rounded-2xl bg-white border border-emerald-500/20 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
                  <Check className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-[18px] font-bold text-[#292828] mb-2">Message received</h3>
                <p className="text-[13px] leading-relaxed text-[#555] max-w-[420px] m-0 mb-6">
                  Thanks for reaching out! I&apos;ve received your message and will get back to you as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setErrorMessage(null);
                    setFieldErrors({});
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#eeeeed] text-[#292828] text-[12px] font-semibold hover:bg-[#e4e4e3] transition-colors border border-black/[0.04] cursor-pointer"
                >
                  <span>Send Another Note</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {/* Honeypot field (hidden from legitimate visitors and assistive tech) */}
                <div
                  aria-hidden="true"
                  style={{
                    opacity: 0,
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    height: 0,
                    width: 0,
                    zIndex: -1,
                    overflow: 'hidden',
                    pointerEvents: 'none',
                  }}
                >
                  <label htmlFor="company_website">Do not fill this field</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#666] block mb-1.5"
                    >
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      disabled={status === 'submitting'}
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-[13px] text-[#292828] focus:outline-none transition-colors ${
                        fieldErrors.name ? 'border-red-400 focus:border-red-500' : 'border-black/[0.08] focus:border-[#292828]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <span id="contact-name-error" className="text-[11px] text-red-600 mt-1 block">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#666] block mb-1.5"
                    >
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      disabled={status === 'submitting'}
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-[13px] text-[#292828] focus:outline-none transition-colors ${
                        fieldErrors.email ? 'border-red-400 focus:border-red-500' : 'border-black/[0.08] focus:border-[#292828]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <span id="contact-email-error" className="text-[11px] text-red-600 mt-1 block">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="text-[11px] font-bold uppercase tracking-wider text-[#666] block mb-1.5"
                  >
                    Subject / Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={150}
                    disabled={status === 'submitting'}
                    placeholder="Engineering Role / AI Project / Collaboration"
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (fieldErrors.subject) setFieldErrors({ ...fieldErrors, subject: '' });
                    }}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-[13px] text-[#292828] focus:outline-none transition-colors ${
                      fieldErrors.subject ? 'border-red-400 focus:border-red-500' : 'border-black/[0.08] focus:border-[#292828]'
                    }`}
                  />
                  {fieldErrors.subject && (
                    <span id="contact-subject-error" className="text-[11px] text-red-600 mt-1 block">
                      {fieldErrors.subject}
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-bold uppercase tracking-wider text-[#666] block mb-1.5"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={5000}
                    disabled={status === 'submitting'}
                    placeholder="Tell me about what you are building or the position you are looking to fill..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: '' });
                    }}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-[13px] text-[#292828] focus:outline-none transition-colors resize-none ${
                      fieldErrors.message ? 'border-red-400 focus:border-red-500' : 'border-black/[0.08] focus:border-[#292828]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <span id="contact-message-error" className="text-[11px] text-red-600 mt-1 block">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-busy={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-colors cursor-pointer mt-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-xs"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </article>
    </>
  );
};
