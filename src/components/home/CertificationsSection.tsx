import React from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../../data/certifications';
import { Award } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="w-full py-16 sm:py-20 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Portrait Robot Image */}
        <div className="lg:col-span-4 flex justify-center lg:justify-start">
          <div className="image-card w-full max-w-[340px] aspect-[838/1877] rounded-[28px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/certifications-portrait.png"
              alt="Continuous learning and technical credentials"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Column: Compact Editorial Certification Showcase */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
            Continuous Education &amp; Foundations
          </span>

          <h2 className="text-[clamp(38px,5.5vw,84px)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#292828] mb-4">
            Certifications<br />
            &amp; Learning
          </h2>

          <p className="text-[14px] leading-relaxed text-[#555453] max-w-[620px] mb-8">
            Continuous education and hands-on preparation across cloud platforms, AI systems, and computer science programs. Each track represents ongoing study directly informing the distributed architectures and ML pipelines I engineer.
          </p>

          {/* 3 Compact Certification Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-black/[0.06]">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="p-5 rounded-2xl bg-[#f2f2f1] border border-black/[0.04] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#292828] border border-black/[0.04]">
                      {cert.badge}
                    </span>
                    <Award className="w-3.5 h-3.5 text-[#666]" />
                  </div>

                  <h3 className="text-[14px] font-bold text-[#292828] mb-1 leading-snug">
                    {cert.title}
                  </h3>

                  <span className="text-[11px] text-[#777] font-medium block mb-2">
                    {cert.issuer}
                  </span>

                  <p className="text-[11px] leading-relaxed text-[#555453] m-0 mb-3">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[10px] text-[#666]">
                  <span className="font-medium text-[#444]">{cert.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
