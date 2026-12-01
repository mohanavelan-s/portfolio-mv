import React from 'react';
import { motion } from 'motion/react';

export const EngineeringStackSection: React.FC = () => {
  return (
    <motion.section
      id="engineering-stack"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Upper Area: Title on Left, Image on Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 pt-2 pb-6">
        <div className="lg:col-span-6 flex items-center">
          <h2 className="text-[clamp(54px,8.5vw,142px)] font-semibold leading-[0.8] tracking-[-0.05em] text-[#292828] m-0">
            Engineering<br />
            Stack
          </h2>
        </div>

        <div className="lg:col-span-6 flex justify-end">
          <div className="image-card w-full max-w-[540px] aspect-[1374/1145] rounded-[24px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/engineering.png"
              alt="Engineering stack workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Lower Area: 3 Structured Columns */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pt-4 pb-4 border-t border-[#e8e8e7]">
        {/* Core Languages */}
        <div className="lg:col-span-4">
          <p className="text-[13px] leading-[1.65] text-[#333231] m-0">
            Java · Python · C/C++ · JavaScript · HTML/CSS<br />
            SQL · PostgreSQL · Supabase<br />
            REST APIs · Tailwind CSS
          </p>
        </div>

        {/* Frameworks & Tooling */}
        <div className="lg:col-span-4">
          <h3 className="text-[13px] font-bold text-[#292828] mb-1.5">Languages &amp; Frameworks</h3>
          <p className="text-[12px] leading-[1.55] text-[#555453] m-0">
            Git · GitHub · Vercel · Railway<br />
            Docker · Cloud Platforms<br />
            CI/CD &amp; Deployment Pipelines
          </p>
        </div>

        {/* Data & Cloud Stack with card container */}
        <div className="lg:col-span-4 bg-[#f3f3f2] rounded-2xl p-4 border border-[#e8e8e7]/80">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold text-[#888] tracking-wider mb-2">
            <span>Core</span>
            <span>Data &amp; Cloud Tooling</span>
            <span>Infra</span>
          </div>
          <p className="text-[12px] leading-[1.55] text-[#444342] m-0">
            Transformers · HuggingFace · LoRA<br />
            Pandas · NumPy · Scikit-learn<br />
            Data Visualization · ML Experimentation
          </p>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
