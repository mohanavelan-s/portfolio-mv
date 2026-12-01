import React from 'react';
import { motion } from 'motion/react';
import { SlideFooter } from './SlideFooter';

export const ContactSection: React.FC = () => {
  return (
    <motion.section
      id="contact"
      className="slide-section relative justify-between pb-14"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Main Content Grid: Title & Roles on Left, Holographic Robot on Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 py-4">
        {/* Left Area (8 of 12) */}
        <div className="lg:col-span-8 flex flex-col justify-center pr-0 lg:pr-6 z-20">
          <h2 className="text-[clamp(48px,7.8vw,132px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-10 lg:mb-14">
            Let&apos;s Build Something.
          </h2>

          <div className="max-w-[540px]">
            <p className="text-[16px] lg:text-[18px] leading-[1.4] text-[#333231] m-0 mb-2">
              Mohanavelan S
            </p>
            <p className="text-[16px] lg:text-[18px] leading-[1.4] font-bold text-[#292828] m-0">
              Open to Internships &amp; Full-Time<br />
              Roles in AI, Data &amp; Software<br />
              Engineering
            </p>
          </div>
        </div>

        {/* Right Area (4 of 12): Futuristic Holographic Display Robot with exact 1:1 aspect ratio */}
        <div className="lg:col-span-4 flex justify-end">
          <div className="image-card w-full max-w-[440px] aspect-square rounded-[32px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/cta.png"
              alt="Mohanavelan S - AI & Engineering Workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Slide Bottom Bar - ONLY IN THIS SECTION */}
      <SlideFooter
        items={[
          { text: 'linkedin.com/in/mohanavelan', href: 'https://www.linkedin.com/in/mohanavelan-s' },
          'mohanavelan.dev',
          { text: 'github.com/mohanavelan', href: 'https://github.com/mohanavelan-s' },
          { text: 'mohanavelan.s@email.com', href: 'mailto:mohanavelandev@gmail.com' },
        ]}
      />
    </motion.section>
  );
};
