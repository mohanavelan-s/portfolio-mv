import React from 'react';
import { motion } from 'motion/react';

export const WhatIBuildSection: React.FC = () => {
  return (
    <motion.section
      id="what-i-build"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Upper Area: Title on Left, Image on Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 pt-2 pb-6">
        {/* Title */}
        <div className="lg:col-span-6 flex items-center">
          <h2 className="text-[clamp(54px,8.6vw,144px)] font-semibold leading-[0.78] tracking-[-0.05em] text-[#292828] m-0">
            What I<br />
            Build
          </h2>
        </div>

        {/* Workspace Image with exact aspect ratio */}
        <div className="lg:col-span-6 flex justify-end">
          <div className="image-card w-full max-w-[520px] aspect-[1298/1212] rounded-[24px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/what-i-build.png"
              alt="Portfolio projects workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom Area: 4 Columns (Intro + 3 Categories) */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pt-4 pb-4 border-t border-[#e8e8e7]">
        {/* Intro */}
        <div className="lg:col-span-4 pr-0 lg:pr-4">
          <p className="text-[13px] lg:text-[14px] leading-[1.5] text-[#333231] m-0">
            I design and ship end-to-end products — from intelligent AI systems and full-stack web platforms to automation pipelines and data-driven solutions. Every build is purposeful, production-grade, and impact-focused.
          </p>
        </div>

        {/* AI & ML */}
        <div className="lg:col-span-3">
          <h3 className="text-[13px] font-bold text-[#292828] mb-2">AI &amp; ML Products</h3>
          <p className="text-[12px] leading-[1.45] text-[#555453] m-0">
            NLP models, emotion classifiers, Transformer fine-tuning with LoRA, Tamil language models, and ML experimentation pipelines built for real-world inference.
          </p>
        </div>

        {/* Automation & Data */}
        <div className="lg:col-span-2">
          <h3 className="text-[13px] font-bold text-[#292828] mb-2">Automation &amp; Data</h3>
        </div>

        {/* Full-Stack Systems */}
        <div className="lg:col-span-3">
          <h3 className="text-[13px] font-bold text-[#292828] mb-2">Full-Stack Systems</h3>
          <p className="text-[12px] leading-[1.45] text-[#555453] m-0">
            React frontends, REST APIs, PostgreSQL &amp; Supabase backends, auth systems, payment integrations, and cloud-deployed platforms on Vercel and Railway.
          </p>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
