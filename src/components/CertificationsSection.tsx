import React from 'react';
import { motion } from 'motion/react';

export const CertificationsSection: React.FC = () => {
  return (
    <motion.section
      id="certifications"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Main Content Grid: Left Image, Right Title + Intro + Certs */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto z-10 py-2">
        {/* Left Column: Robot Workspace Portrait with exact 838x1877 aspect ratio */}
        <div className="lg:col-span-4 flex justify-start">
          <div className="image-card w-full max-w-[340px] aspect-[838/1877] rounded-[24px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/certifications-portrait.png"
              alt="Continuous learning workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Column: Title + Intro + Certifications with subtle backdrop image container */}
        <div className="lg:col-span-8 flex flex-col justify-center relative p-6 lg:p-10 rounded-[32px] bg-[#f4f4f3]/90 border border-[#e8e8e7]/60 overflow-hidden shadow-sm">
          {/* Background transparency process photo */}
          <div className="absolute inset-0 opacity-[0.09] filter grayscale pointer-events-none">
            <img
              src="/assets/placerep-process.png"
              alt=""
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Title */}
          <h2 className="text-[clamp(46px,6.2vw,98px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-6 relative z-10">
            Certifications<br />
            &amp; Learning
          </h2>

          {/* Intro Two Paragraphs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 max-w-[760px] relative z-10">
            <p className="text-[13px] leading-[1.55] text-[#444342] m-0">
              Committed to continuous learning across cloud platforms, AI systems, and computer science fundamentals. These programs represent active coursework and hands-on preparation informing the architectures I engineer.
            </p>
            <p className="text-[13px] leading-[1.55] text-[#444342] m-0">
              Focusing on applied learning — from Azure AI services and OpenAI agents to foundational C memory management — directly strengthening production engineering skills.
            </p>
          </div>

          {/* 3 Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#e2e2e1] relative z-10">
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-[13px] font-bold text-[#292828]">Microsoft Azure</span>
                <span className="text-[11px] text-[#666]">( AI-103 )</span>
              </div>
              <p className="text-[11px] leading-[1.45] text-[#555453] m-0">
                Microsoft Certified: Azure AI Apps and Agents Developer Associate (Ongoing preparation). Focuses on Azure AI services, Azure OpenAI integration, generative AI apps, and AI agent workflows.
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-[13px] font-bold text-[#292828]">Google Cloud</span>
                <span className="text-[11px] text-[#666]">( GCP Essentials )</span>
              </div>
              <p className="text-[11px] leading-[1.45] text-[#555453] m-0">
                Google Cloud fundamentals coursework in progress covering compute, storage, and data services. Exposure to BigQuery, Vertex AI, and cloud-based ML pipelines.
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-[13px] font-bold text-[#292828]">CS50x + AI/Data</span>
                <span className="text-[11px] text-[#666]">( Harvard / edX )</span>
              </div>
              <p className="text-[11px] leading-[1.45] text-[#555453] m-0">
                Harvard&apos;s CS50x and supplementary AI/data courses in progress covering algorithms, C memory management, Python, SQL, and applied machine learning.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
