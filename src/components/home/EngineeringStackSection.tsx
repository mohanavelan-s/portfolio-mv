import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../../router';
import { ArrowRight, Terminal } from 'lucide-react';

const STACK_PREVIEWS = [
  {
    category: 'Core Languages',
    skills: 'Java · Python · SQL',
    note: 'Enterprise backend development, data processing, and relational query design (with C, C++, JavaScript familiar).'
  },
  {
    category: 'Backend',
    skills: 'Spring Boot · REST APIs · Spring Security · JDBC',
    note: 'Enterprise services, stateless JWT authentication, role-based access control, and HikariCP connection pooling.'
  },
  {
    category: 'Frontend',
    skills: 'React · HTML · CSS · Tailwind',
    note: 'Responsive interfaces, component hierarchies, clean layouts, and utility-first styling.'
  },
  {
    category: 'Databases',
    skills: 'PostgreSQL · Supabase · MySQL · MongoDB',
    note: 'Relational data modeling, ACID transactions, and managed cloud datastores.'
  },
  {
    category: 'AI / ML',
    skills: 'Transformers · LoRA / PEFT · NLP · Scikit-learn',
    note: 'Parameter-efficient fine-tuning with LoRA, text classification, and diagnostic evaluation.'
  },
  {
    category: 'Cloud & Tools',
    skills: 'Git · Docker · Vercel · Railway · GCP · Cloudinary',
    note: 'Version control, containerized deployments, edge distribution, and cloud infrastructure.'
  }
];

export const EngineeringStackSection: React.FC = () => {
  return (
    <section id="stack" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      {/* Upper Area: Title on Left, Workspace Photo on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
        <div className="lg:col-span-6">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            Tools, Runtimes &amp; Infrastructure
          </span>
          <h2 className="text-[clamp(44px,7vw,112px)] font-semibold leading-[0.82] tracking-[-0.05em] text-[#292828] m-0">
            Engineering<br />
            Stack
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#555453] max-w-[540px] mt-6 mb-0">
            A battle-tested repertoire spanning typed systems languages, cloud infrastructure, modern React clients, and deep learning pipelines.
          </p>
        </div>

        <div className="lg:col-span-6 flex justify-end">
          <div className="image-card w-full max-w-[540px] aspect-[1374/1145] rounded-[28px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/engineering.png"
              alt="Engineering stack and development environment"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Editorial Stack Matrix (NOT a generic grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 pt-6 border-t border-[#e8e8e7]">
        {STACK_PREVIEWS.map((item, index) => (
          <div
            key={item.category}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#f4f4f3] border border-black/[0.04] hover:border-black/[0.1] transition-all hover:bg-[#efefee]"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-bold tracking-wider uppercase text-[#777]">
                  0{index + 1} · {item.category}
                </span>
                <Terminal className="w-3.5 h-3.5 text-[#888]" />
              </div>

              <h3 className="text-[17px] sm:text-[18px] font-bold text-[#292828] tracking-tight mb-2.5">
                {item.skills}
              </h3>

              <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#555453] m-0">
                {item.note}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Deep Dive Link */}
      <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#eeeeed] border border-black/[0.05]">
        <div>
          <h4 className="text-[15px] font-bold text-[#292828] m-0 mb-1">
            Want to see how these tools come together in production?
          </h4>
          <p className="text-[13px] text-[#555453] m-0">
            Read the full architectural breakdown of languages, microservices, databases, and deployment topologies.
          </p>
        </div>

        <Link
          to="/engineering"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292828] text-white text-[12px] font-semibold hover:bg-black transition-all shrink-0"
        >
          <span>Explore Complete Stack</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
