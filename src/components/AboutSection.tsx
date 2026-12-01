import React from 'react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  return (
    <motion.section
      id="about"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Content Grid: Left Image, Right Text */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto z-10 py-6">
        {/* Left Column: Robot Workspace Image with exact portrait aspect ratio */}
        <div className="lg:col-span-6 flex justify-start">
          <div className="image-card w-full max-w-[500px] aspect-[1089/1444] rounded-[24px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/about.png"
              alt="AI and Data Science workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Column: Title + Paragraph */}
        <div className="lg:col-span-6 flex flex-col justify-center pl-0 lg:pl-4">
          <h2 className="text-[clamp(46px,6.8vw,112px)] font-semibold leading-[0.84] tracking-[-0.04em] text-[#292828] mb-8 lg:mb-12">
            Final Year<br />
            AI &amp; Data<br />
            Science
          </h2>
          <p className="text-[14px] lg:text-[15px] leading-[1.6] text-[#444342] max-w-[560px] m-0">
            B.Tech student in Artificial Intelligence &amp; Data Science with a strong focus on building real-world AI products, full-stack systems, and automation platforms. Passionate about ML experimentation, data-driven engineering, and delivering practical solutions end-to-end.
          </p>
        </div>
      </div>

      <div className="h-2" />
    </motion.section>
  );
};
