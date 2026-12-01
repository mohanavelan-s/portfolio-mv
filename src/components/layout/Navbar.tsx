import React, { useState, useEffect } from 'react';
import { Link, useRouter } from '../../router';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [path]);

  const navLinks = [
    { label: 'WORK', to: '/projects' },
    { label: 'ABOUT', to: '/about' },
    { label: 'STACK', to: '/engineering' },
    { label: 'CONTACT', to: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#f8f8f7]/90 backdrop-blur-md border-b border-black/[0.06] py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between">
          {/* Logo / Domain Identity */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 text-[#292828] no-underline focus:outline-none"
            aria-label="Mohanavelan S - Portfolio Home"
          >
            <span className="text-[15px] sm:text-[16px] font-bold tracking-tight text-[#292828] group-hover:opacity-75 transition-opacity">
              MV
            </span>
            <span className="h-3 w-[1px] bg-black/15 hidden sm:inline-block" />
            <span className="text-[12px] font-medium tracking-wide text-[#666564] group-hover:text-[#292828] transition-colors hidden sm:inline-block">
              Mohanavelan S
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const isItemActive =
                item.to === '/'
                  ? path === '/'
                  : path === item.to || path.startsWith(`${item.to}/`);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-[12px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 relative py-1 focus:outline-none ${
                    isItemActive
                      ? 'text-[#292828] font-bold'
                      : 'text-[#666564] hover:text-[#292828]'
                  }`}
                >
                  {item.label}
                  {isItemActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#292828] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#292828] hover:opacity-70 transition-opacity"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#292828] focus:outline-none rounded-lg hover:bg-black/5 transition-colors"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#f8f8f7] pt-24 px-6 sm:px-8 pb-10 flex flex-col justify-between md:hidden animate-in fade-in duration-200"
          style={{ minHeight: '100dvh' }}
        >
          <div className="flex flex-col gap-6">
            <span className="kicker-tag text-[#888] font-semibold text-[11px] tracking-widest uppercase">
              Navigation
            </span>

            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                className={`text-[32px] font-semibold tracking-tight transition-colors ${
                  path === '/' ? 'text-[#292828]' : 'text-[#777] hover:text-[#292828]'
                }`}
              >
                HOME
              </Link>
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-[32px] font-semibold tracking-tight transition-colors ${
                    path === item.to || path.startsWith(`${item.to}/`)
                      ? 'text-[#292828]'
                      : 'text-[#777] hover:text-[#292828]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-black/10">
              <span className="kicker-tag text-[#888] font-semibold text-[11px] tracking-widest uppercase mb-3 block">
                Selected Case Studies
              </span>
              <div className="flex flex-col gap-2.5">
                <Link to="/projects/placeprep" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  PlacePrep — Placement Platform
                </Link>
                <Link to="/projects/lexguard-ai" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  LexGuard AI — Legal Intelligence
                </Link>
                <Link to="/projects/spot-registration" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  Spot Registration — Event Operations
                </Link>
                <Link to="/projects/callremind" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  CallRemind — Offline Voice Reminders
                </Link>
                <Link to="/projects/new-digital-studio" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  New Digital Studio — Business Storefront
                </Link>
                <Link to="/projects/airox" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  AIROX &apos;26 — Digital Experience
                </Link>
                <Link to="/projects/zero-hour" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  Zero Hour Console — Hackathon Ops
                </Link>
                <Link to="/projects/streak" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  Streak — Offline-First Productivity
                </Link>
                <Link to="/projects/ai-ml" className="text-[15px] font-medium text-[#444] hover:text-[#292828]">
                  AI / ML Work — NLP &amp; LoRA
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-black/10 flex items-center justify-between text-[12px] text-[#666]">
            <span>Mohanavelan S</span>
            <a
              href="mailto:mohanavelandev@gmail.com"
              className="text-[#292828] font-medium underline underline-offset-4"
            >
              mohanavelandev@gmail.com
            </a>
          </div>
        </div>
      )}
    </>
  );
};
