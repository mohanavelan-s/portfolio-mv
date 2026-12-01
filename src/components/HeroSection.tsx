import React from 'react';
import { motion } from 'motion/react';
import { SlideFooter } from './SlideFooter';

export const HeroSection: React.FC = () => {
  return (
    <motion.section
      id="home"
      className="slide-section relative justify-between pb-14"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top Bar: MV and 2025 */}
      <div className="w-full flex items-center justify-between pt-2">
        <span className="kicker-tag font-semibold tracking-wider text-[13px]">MV</span>
        <span className="kicker-tag font-medium text-[13px]">2025</span>
      </div>

      {/* Main Grid: Content on Left, Robot on Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 py-6">
        {/* Left column (span 8) */}
        <div className="lg:col-span-8 flex flex-col justify-center pr-2 lg:pr-6">
          {/* Main Name Heading */}
          <h1 className="text-[clamp(52px,8.6vw,146px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] mb-10 lg:mb-14">
            Mohanavelan S
          </h1>

          {/* Subtext Dual Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[680px]">
            <div>
              <p className="text-[clamp(15px,1.4vw,20px)] leading-[1.38] font-bold text-[#292828] m-0">
                Building intelligent products,<br className="hidden sm:inline" />
                scalable systems, and<br className="hidden sm:inline" />
                automation that create<br className="hidden sm:inline" />
                measurable impact
              </p>
            </div>
            <div>
              <p className="text-[clamp(15px,1.4vw,20px)] leading-[1.38] font-normal text-[#444342] m-0">
                AI &amp; Data Science<br />
                Engineer / Builder
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Robot Workspace Image */}
        <div className="lg:col-span-4 flex justify-end">
          <div className="image-card w-full max-w-[420px] aspect-[1326/1186] lg:h-[68vh] rounded-[28px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/hero-robot.png"
              alt="Robot sitting at workstation"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Slide Bottom Bar */}
      <SlideFooter
        items={[
          { text: 'github.com/mohanavelan-s', href: 'https://github.com/mohanavelan-s' },
          'B.Tech AI & Data Science',
          { text: 'linkedin.com/in/mohanavelan-s', href: 'https://linkedin.com/in/mohanavelan-s' },
          { text: 'zero._mv._', href: 'https://instagram.com/zero._mv._' },
        ]}
      />
    </motion.section>
  );
};
