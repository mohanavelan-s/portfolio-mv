import React from 'react';
import { ArrowRight, Mail, Linkedin, Github, Instagram, MapPin, Copy, Check } from 'lucide-react';
import { Link } from '../../router';

export const ContactSection: React.FC = () => {
  const [copyStatus, setCopyStatus] = React.useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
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

  return (
    <section id="contact" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Area (span 7 on lg, 8 on xl) */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            Initiate Collaboration
          </span>

          <h2 className="text-[clamp(44px,7.2vw,124px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-8">
            Let&apos;s Build<br />
            Something.
          </h2>

          <div className="max-w-[620px] mb-8">
            <p className="text-[18px] sm:text-[20px] font-semibold text-[#292828] m-0 mb-2">
              Mohanavelan S
            </p>
            <p className="text-[16px] sm:text-[18px] leading-[1.4] font-bold text-[#292828] m-0 mb-4">
              Open to internships and full-time roles in AI, Data &amp; Software Engineering.
            </p>
            <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#666564] m-0">
              Whether you are scaling an engineering team, designing an autonomous system, or looking for a passionate builder who owns the vertical stack — let&apos;s connect.
            </p>
          </div>

          {/* Contact Direct Action Strip */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3"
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

            {/* Screen reader live announcement for copy action */}
            <span className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Email address mohanavelandev@gmail.com copied to clipboard.'
                : copyStatus === 'error'
                ? 'Failed to copy email address to clipboard.'
                : ''}
            </span>
          </div>

          {/* Social and Location Badges */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#555] pt-4 border-t border-black/[0.06]">
            <a
              href="https://github.com/mohanavelan-s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#333] hover:text-black transition-colors font-medium"
            >
              <Github className="w-4 h-4" />
              <span>github.com/mohanavelan-s ↗</span>
            </a>

            <span className="text-[#ccc] hidden sm:inline">·</span>

            <a
              href="https://linkedin.com/in/mohanavelan-s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#333] hover:text-black transition-colors font-medium"
            >
              <Linkedin className="w-4 h-4" />
              <span>linkedin.com/in/mohanavelan-s ↗</span>
            </a>

            <span className="text-[#ccc] hidden sm:inline">·</span>

            <a
              href="https://instagram.com/zero._mv._"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#333] hover:text-black transition-colors font-medium"
            >
              <Instagram className="w-4 h-4" />
              <span>zero._mv._ ↗</span>
            </a>

            <span className="text-[#ccc] hidden sm:inline">·</span>

            <span className="inline-flex items-center gap-1 text-[#666]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Tamil Nadu, India</span>
            </span>
          </div>
        </div>

        {/* Right Area: Futuristic Display Robot (span 5 on lg, 4 on xl) */}
        <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
          <div className="image-card w-full max-w-[420px] aspect-square rounded-[32px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/cta.png"
              alt="Mohanavelan S - AI & Engineering Workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
