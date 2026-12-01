import React from 'react';
import { motion } from 'motion/react';

export const MLWorkSection: React.FC = () => {
  return (
    <motion.section
      id="ml-work"
      className="slide-section relative justify-between"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="h-2" />

      {/* Main Content Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto z-10 py-4">
        {/* Left Column (span 8): Title + 2 Sub-columns */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <h2 className="text-[clamp(52px,8.2vw,132px)] font-semibold leading-[0.82] tracking-[-0.05em] text-[#292828] mb-10 lg:mb-14">
            AI / ML Work
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[760px]">
            <div>
              <h3 className="text-[13px] font-bold text-[#292828] mb-2">NLP &amp; Emotion Classification</h3>
              <p className="text-[12px] lg:text-[13px] leading-[1.5] text-[#555453] m-0">
                Built and fine-tuned Transformer-based models for sentiment and emotion detection in text. Applied LoRA (Low-Rank Adaptation) for efficient fine-tuning of large language models, reducing compute overhead while maintaining accuracy. Explored Tamil language model work — adapting multilingual models for low-resource Dravidian language tasks including tokenization and classification.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-bold text-[#292828] mb-2">Data Visualization &amp; Experimentation</h3>
              <p className="text-[12px] lg:text-[13px] leading-[1.5] text-[#555453] m-0">
                Designed end-to-end ML pipelines covering data preprocessing, feature engineering, model training, and evaluation. Created interactive data visualizations to surface patterns in classification outputs and model performance metrics. Continuously experimenting with model architectures, hyperparameter tuning, and benchmark comparisons across NLP and tabular ML tasks.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (span 4): ML Work Portrait Image with exact 1024x1536 aspect ratio */}
        <div className="lg:col-span-4 flex justify-end">
          <div className="image-card w-full max-w-[380px] aspect-[1024/1536] rounded-[24px] overflow-hidden relative shadow-xl">
            <img
              src="/assets/ml-work-portrait.png"
              alt="AI and machine learning experimentation workspace"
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
