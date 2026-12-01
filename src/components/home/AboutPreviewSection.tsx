import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../../router';
import { ArrowRight, Check } from 'lucide-react';

export const AboutPreviewSection: React.FC = () => {
  return (
    <section id="about-preview" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Column: Portrait Workspace Image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="image-card w-full max-w-[440px] aspect-[1089/1444] rounded-[32px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/about.png"
              alt="Mohanavelan S - AI and Data Science workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Tag Badge */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-[#292828] border border-black/5">
              Engineering Identity
            </div>
          </div>
        </div>

        {/* Right Column: Narrative Content */}
        <div className="lg:col-span-7 flex flex-col justify-center pl-0 lg:pl-6">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            Academic &amp; Engineering Foundation
          </span>

          <h2 className="text-[clamp(38px,6vw,96px)] font-semibold leading-[0.88] tracking-[-0.04em] text-[#292828] mb-6">
            Final Year<br />
            AI &amp; Data<br />
            Science
          </h2>

          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#333231] max-w-[600px] mb-6">
            Undergraduate in Artificial Intelligence &amp; Data Science (2023–2027) with a focus on building real-world software products, full-stack systems, and automation platforms.
          </p>

          <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#555453] max-w-[600px] mb-8">
            My work spans applied deep learning, Transformer fine-tuning with LoRA, full-stack web platforms on modern cloud infrastructure, and zero-maintenance automation pipelines. I take pride in owning solutions from initial architecture to live production deployment.
          </p>

          {/* Core Areas Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-[600px] pt-4 border-t border-black/[0.06]">
            <div className="flex items-center gap-2 text-[13px] text-[#333231]">
              <span className="w-5 h-5 rounded-full bg-[#eeeeed] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-[#292828]" />
              </span>
              <span>B.Tech AI &amp; Data Science (2023–2027)</span>
            </div>

            <div className="flex items-center gap-2 text-[13px] text-[#333231]">
              <span className="w-5 h-5 rounded-full bg-[#eeeeed] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-[#292828]" />
              </span>
              <span>Applied Machine Learning &amp; NLP</span>
            </div>

            <div className="flex items-center gap-2 text-[13px] text-[#333231]">
              <span className="w-5 h-5 rounded-full bg-[#eeeeed] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-[#292828]" />
              </span>
              <span>Full-Stack System Engineering</span>
            </div>

            <div className="flex items-center gap-2 text-[13px] text-[#333231]">
              <span className="w-5 h-5 rounded-full bg-[#eeeeed] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-[#292828]" />
              </span>
              <span>Automation &amp; Cloud Runtimes</span>
            </div>
          </div>

          <div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3"
            >
              <span>Read Full Story &amp; Philosophy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
