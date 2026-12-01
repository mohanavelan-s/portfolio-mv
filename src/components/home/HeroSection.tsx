import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../../router';
import { ArrowRight, Terminal } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <motion.section
      id="home"
      className="w-full min-h-[92vh] flex flex-col justify-between pt-28 pb-14 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Meta Bar */}
      <div className="w-full flex items-center justify-between pb-6 border-b border-black/[0.06]">
        <div className="flex items-center gap-2">
          <span className="kicker-tag font-bold text-[13px] tracking-wider text-[#292828]">MV</span>
          <span className="text-[#888] text-[12px]">·</span>
          <span className="kicker-tag font-medium text-[12px] text-[#555]">Mohanavelan S</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#666]">
            <Terminal className="w-3.5 h-3.5 text-[#292828]" />
            <span>AI &amp; Data Science</span>
          </span>
          <span className="text-[#888] text-[12px] hidden sm:inline">·</span>
          <span className="kicker-tag font-semibold text-[12px] text-[#292828] hidden sm:inline">2023–2027</span>
        </div>
      </div>

      {/* Main Grid: Content on Left, Workspace on Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center my-auto py-8 lg:py-12">
        {/* Left column (span 7) */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center pr-0 lg:pr-4">
          {/* Main Name Heading */}
          <h1 className="text-[clamp(38px,7.5vw,120px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] mb-8 lg:mb-10">
            Mohanavelan S
          </h1>

          {/* Subtext Dual Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 w-full max-w-[820px] mb-10">
            <div className="sm:col-span-7">
              <p className="text-[clamp(16px,1.5vw,22px)] leading-[1.35] font-bold text-[#292828] m-0">
                I design and ship intelligent products, full-stack systems, and automation — from idea to production.
              </p>
            </div>
            <div className="sm:col-span-5 flex flex-col justify-between">
              <p className="text-[clamp(15px,1.3vw,18px)] leading-[1.4] font-normal text-[#555453] m-0">
                AI &amp; Data Science<br />
                Engineer / Builder
              </p>
              <div className="pt-2">
                <span className="text-[12px] font-mono text-[#777]">
                  Tamil Nadu, India · Final Year B.Tech (2023–2027)
                </span>
              </div>
            </div>
          </div>

          {/* Direct Navigation Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/engineering"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e4e4e3] transition-colors border border-black/[0.04]"
            >
              <span>Engineering Stack</span>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-[13px] font-medium text-[#444] hover:text-[#292828] transition-colors"
            >
              <span>About Me</span>
            </Link>
          </div>
        </div>

        {/* Right column: Robot Workspace Image (span 5) */}
        <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
          <div className="image-card w-full max-w-[460px] aspect-[1326/1186] lg:h-[62vh] max-h-[540px] rounded-[32px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/hero-robot.png"
              alt="Robot in an AI engineering workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Hero Bottom Strip */}
      <div className="w-full pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between text-[12px] text-[#555453] gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href="https://github.com/mohanavelan-s"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors font-mono"
          >
            github.com/mohanavelan-s ↗
          </a>
          <span>·</span>
          <span className="font-medium text-[#292828]">B.Tech AI &amp; Data Science (2023–2027)</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href="https://linkedin.com/in/mohanavelan-s"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors font-mono"
          >
            linkedin.com/in/mohanavelan-s ↗
          </a>
          <span>·</span>
          <a
            href="https://instagram.com/zero._mv._"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors font-mono"
          >
            zero._mv._ ↗
          </a>
        </div>
      </div>
    </motion.section>
  );
};
