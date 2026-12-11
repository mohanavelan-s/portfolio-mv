import React from 'react';
import { motion } from 'motion/react';

export const PlacePrepSection: React.FC = () => {
  return (
    <motion.section
      id="placeprep"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Main Container */}
      <div className="w-full my-auto z-10 py-2">
        {/* Title */}
        <h2 className="text-[clamp(52px,7.8vw,138px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-8 lg:mb-12 relative z-20">
          PlacePrep
        </h2>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 of 12) */}
          <div className="lg:col-span-5 flex flex-col gap-6 z-20">
            <p className="text-[14px] lg:text-[15px] leading-[1.55] text-[#333231] font-normal m-0">
              A full-stack placement preparation platform built for students. PlacePrep delivers curated aptitude content, practice assessments, and progress tracking — deployed across web and an Android APK build, backed by Spring Boot on Railway, Supabase persistence, OAuth authentication, and MCP client integration.
            </p>

            <div className="flex flex-col gap-4 pt-2">
              <div>
                <h3 className="text-[13px] font-bold text-[#292828] mb-1.5">Product &amp; Architecture</h3>
                <p className="text-[12px] leading-[1.45] text-[#555453] m-0">
                  Built with React on Vercel and a Java 21 / Spring Boot 3.3.4 REST API on Railway. Configured with Spring Security supporting OAuth sign-in and stateless JWT authentication, HikariCP connection pooling, PostgreSQL / Supabase persistence, and Model Context Protocol (MCP) client integration for AI workflows.
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-bold text-[#292828] mb-1.5">Impact &amp; Features</h3>
                <p className="text-[12px] leading-[1.45] text-[#555453] m-0">
                  Features include topic-wise practice modules, performance analytics, resume tools, an Android APK application build, MCP client integration, and Razorpay payment verification for assessment series.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Showcase with Exact 1768x889 Aspect Ratio (No Unequal Cropping) */}
          <div className="lg:col-span-7 flex flex-col items-end relative">
            {/* Top background translucent / lightened card */}
            <div className="w-full max-w-[760px] aspect-[1768/889] rounded-[24px] overflow-hidden opacity-40 filter contrast-125 brightness-150 -mb-28 mr-4 hidden sm:block border border-black/5 bg-[#e8e8e7]">
              <img
                src="/assets/placeprep.jpg"
                alt=""
                className="w-full h-full object-contain object-center filter invert"
              />
            </div>

            {/* Foreground main card with full uncropped PlacePrep image */}
            <div className="image-card w-full max-w-[760px] aspect-[1768/889] rounded-[24px] overflow-hidden relative shadow-2xl z-10 bg-[#121212]">
              <img
                src="/assets/placeprep.jpg"
                alt="PlacePrep placement preparation platform"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
