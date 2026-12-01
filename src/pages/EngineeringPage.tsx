import React from 'react';
import { motion } from 'motion/react';
import { Link, RouteMeta } from '../router';
import { CORE_PAGES_SEO } from '../data/seo';
import { ENGINEERING_STACK, StackCategory } from '../data/stack';
import { ArrowRight, Terminal, Layers, Database, Cpu, Cloud, Code, Sparkles } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code className="w-5 h-5" />,
  backend: <Layers className="w-5 h-5" />,
  frontend: <Sparkles className="w-5 h-5" />,
  databases: <Database className="w-5 h-5" />,
  'ai-ml': <Cpu className="w-5 h-5" />,
  'cloud-devops': <Cloud className="w-5 h-5" />
};

export const EngineeringPage: React.FC = () => {
  const seo = CORE_PAGES_SEO['/engineering'];

  return (
    <>
      <RouteMeta
        title={seo.title}
        description={seo.description}
        canonical={seo.canonicalUrl}
        ogType={seo.ogType}
        ogImage={seo.ogImage}
        ogImageAlt={seo.ogImageAlt}
        jsonLd={seo.jsonLd}
      />

      <article className="w-full pt-28 pb-20 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto">
        {/* Top Header */}
        <div className="pb-6 border-b border-black/[0.06] mb-12 flex items-center justify-between">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777]">
            Technical Stack &amp; Systems Architecture
          </span>
          <span className="font-mono text-[12px] text-[#292828] font-bold">Stack &amp; Architecture</span>
        </div>

        {/* Hero Section */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-7">
            <span className="kicker-tag font-semibold text-[12px] tracking-widest uppercase text-[#777] mb-3 block">
              Applied Technologies
            </span>
            <h1 className="text-[clamp(38px,7.5vw,110px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] m-0 mb-6">
              Engineering<br />
              Stack
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-relaxed text-[#333231] font-medium mb-6">
              Languages, frameworks, databases, and deployment runtimes selected for performance, reliability, and developer velocity.
            </p>
            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#555453] m-0">
              I prioritize tools that solve real problems in production without unnecessary complexity. From building enterprise services in Spring Boot and relational schemas in PostgreSQL to modern interfaces in React and fine-tuning deep learning models with LoRA.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-end">
            <div className="image-card w-full max-w-[500px] aspect-[1374/1145] rounded-[32px] overflow-hidden relative shadow-xl">
              <img
                src="/assets/engineering.png"
                alt="Engineering stack and development environment"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Architectural Principles Ribbon */}
        <section className="mb-20 p-8 sm:p-10 rounded-[32px] bg-[#eeeeed] border border-black/[0.06]">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            System Design Convictions
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-semibold text-[#292828] tracking-tight mb-8">
            How I Think About Systems
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white/80 border border-black/[0.04]">
              <span className="font-mono text-[11px] text-[#888] font-bold block mb-1">01</span>
              <h3 className="text-[16px] font-bold text-[#292828] mb-2">Decoupled Resilience</h3>
              <p className="text-[12px] leading-relaxed text-[#555] m-0">
                Separating static edge client delivery from API business logic prevents cascading regional outages and keeps UI instantaneous.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/80 border border-black/[0.04]">
              <span className="font-mono text-[11px] text-[#888] font-bold block mb-1">02</span>
              <h3 className="text-[16px] font-bold text-[#292828] mb-2">Local-First Priority</h3>
              <p className="text-[12px] leading-relaxed text-[#555] m-0">
                Optimistic mutations and client-side IndexedDB caching make software immune to intermittent connectivity, as proven in Streak.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/80 border border-black/[0.04]">
              <span className="font-mono text-[11px] text-[#888] font-bold block mb-1">03</span>
              <h3 className="text-[16px] font-bold text-[#292828] mb-2">Parameter Efficiency</h3>
              <p className="text-[12px] leading-relaxed text-[#555] m-0">
                In AI, bigger is not always better. LoRA adapters enable high-accuracy domain adaptation on constrained compute budgets.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/80 border border-black/[0.04]">
              <span className="font-mono text-[11px] text-[#888] font-bold block mb-1">04</span>
              <h3 className="text-[16px] font-bold text-[#292828] mb-2">Zero-Overhead Infra</h3>
              <p className="text-[12px] leading-relaxed text-[#555] m-0">
                Using serverless webhooks, managed edge networks, and free-tier runtimes strategically to host high-volume apps at $0 monthly cost.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Categorized Stack Sections */}
        <section className="flex flex-col gap-14">
          {ENGINEERING_STACK.map((group: StackCategory, index: number) => (
            <div
              key={group.id}
              className="p-8 sm:p-12 rounded-[32px] bg-[#f4f4f3] border border-black/[0.04]"
            >
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-black/[0.06]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#292828] border border-black/[0.05] shrink-0">
                    {CATEGORY_ICONS[group.id] || <Terminal className="w-5 h-5" />}
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-[#888] block">0{index + 1}</span>
                    <h2 className="text-[26px] sm:text-[34px] font-semibold text-[#292828] tracking-tight m-0">
                      {group.category}
                    </h2>
                    <span className="text-[13px] font-medium text-[#666] block mt-1">
                      {group.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-[13px] sm:text-[14px] text-[#555] max-w-[440px] m-0">
                  {group.lead}
                </p>
              </div>

              {/* Items List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-5 rounded-2xl bg-white border border-black/[0.04] shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[15px] font-bold text-[#292828] m-0">{item.name}</h3>
                          {item.featured && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#292828]" />
                          )}
                        </div>
                        {item.level && (
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            item.level === 'Core'
                              ? 'bg-[#292828] text-white'
                              : 'bg-[#eeeeed] text-[#555]'
                          }`}>
                            {item.level}
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] leading-relaxed text-[#555453] m-0">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Bottom Banner */}
        <section className="mt-20 p-8 sm:p-12 rounded-[32px] bg-[#292828] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-[24px] sm:text-[30px] font-semibold tracking-tight m-0 mb-2">
              Explore how this stack powers live projects.
            </h3>
            <p className="text-[14px] text-white/70 max-w-[480px] m-0">
              Read real-world architecture breakdowns for PlacePrep, AIROX, Zero Hour, Streak, and AI/ML experiments.
            </p>
          </div>

          <Link
            to="/projects"
            className="px-6 py-3 rounded-full bg-white text-[#292828] text-[13px] font-semibold hover:bg-[#f0f0ef] transition-colors shrink-0"
          >
            View Project Case Studies
          </Link>
        </section>
      </article>
    </>
  );
};
