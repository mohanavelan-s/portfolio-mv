import React from 'react';
import { motion } from 'motion/react';

export const ZeroHourSection: React.FC = () => {
  return (
    <motion.section
      id="zero-hour"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Main Grid: Left side (Preview + Title + 2 Paragraphs), Right side (Student Portrait) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto z-10 py-2">
        {/* Left Area (8 of 12) */}
        <div className="lg:col-span-8 flex flex-col justify-center relative">
          {/* Top Images Area: Small Preview Card with Background Faded Card */}
          <div className="relative w-full mb-6">
            {/* Background Faded UI Preview */}
            <div className="absolute left-1/4 -top-8 w-[65%] aspect-[1768/889] rounded-[24px] overflow-hidden opacity-35 filter blur-[0.3px] pointer-events-none hidden md:block bg-[#e8e8e7] border border-black/5">
              <img
                src="/assets/zero-hour-wide.png"
                alt=""
                className="w-full h-full object-cover filter contrast-125 brightness-125"
              />
            </div>

            {/* Small Foreground Preview Image with exact 1768x889 aspect ratio */}
            <div className="image-card w-full max-w-[380px] aspect-[1768/889] rounded-[20px] overflow-hidden relative shadow-lg z-10 bg-[#121212]">
              <img
                src="/assets/zero-hour-wide.png"
                alt="Zero Hour Console operations preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-[clamp(44px,6.2vw,98px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-6 relative z-20">
            Zero Hour Console
          </h2>

          {/* Two Paragraphs side-by-side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[700px] relative z-20">
            <p className="text-[13px] lg:text-[14px] leading-[1.5] text-[#444342] m-0">
              An event and AI build-sprint management system engineered for AIROX &apos;26. Handles participant management, dynamic team formation, and theme assignment with a live countdown timer at its core.
            </p>
            <p className="text-[13px] lg:text-[14px] leading-[1.5] text-[#444342] m-0">
              Features role-based access control (RBAC), offline registration support, and a real-time operations dashboard — built to manage high-pressure sprint events at scale without failure.
            </p>
          </div>
        </div>

        {/* Right Area (4 of 12): Student Portrait Photo with exact 1050x1498 aspect ratio */}
        <div className="lg:col-span-4 flex justify-end z-20">
          <div className="image-card w-full max-w-[380px] aspect-[1050/1498] rounded-[24px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/zero-hour.png"
              alt="Developer at Zero Hour Console"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
