import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, RouteMeta } from '../router';
import { CORE_PAGES_SEO } from '../data/seo';
import { PROJECTS, ProjectItem, SECONDARY_PROJECTS } from '../data/projects';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

const FILTER_CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Automation', 'Systems', 'Mobile'] as const;

export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const seo = CORE_PAGES_SEO['/projects'];

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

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
            Archive &amp; Production Deployments
          </span>
          <span className="font-mono text-[12px] text-[#292828] font-bold">Projects Archive</span>
        </div>

        {/* Hero Area */}
        <header className="mb-14 max-w-[840px]">
          <h1 className="text-[clamp(38px,7.5vw,110px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] m-0 mb-6">
            Selected Work<br />
            &amp; Systems
          </h1>
          <p className="text-[17px] sm:text-[20px] leading-relaxed text-[#444342] m-0">
            A central index of software platforms, event-driven operating consoles, local-first applications, and deep learning experiments. Every project includes an in-depth architectural case study and an independent production deployment.
          </p>
        </header>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-black/[0.06]">
          {FILTER_CATEGORIES.map((cat) => {
            const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
            const isActive = activeFilter === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-[12px] font-semibold transition-all focus:outline-none cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#292828] text-white shadow-xs'
                    : 'bg-[#eeeeed] text-[#555] hover:bg-[#e4e4e3] hover:text-[#292828]'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] font-mono ${isActive ? 'text-white/70' : 'text-[#888]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project: ProjectItem, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-[32px] bg-[#f4f4f3] border border-black/[0.04] hover:border-black/[0.1] transition-all hover:bg-[#efefee] group"
            >
              <div>
                {/* Visual Image Preview */}
                <Link to={project.slug} className="block mb-6">
                  <div
                    className="image-card w-full rounded-[24px] overflow-hidden relative shadow-md bg-[#141414]"
                    style={{ aspectRatio: project.aspectRatio === '16/9' ? '16/9' : '1768/889' }}
                  >
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium">
                      {project.status}
                    </div>
                  </div>
                </Link>

                {/* Meta Header */}
                <div className="flex items-center gap-2 mb-2 text-[11px]">
                  <span className="font-mono text-[#888]">0{index + 1}</span>
                  <span className="text-[#ccc]">·</span>
                  <span className="uppercase font-bold tracking-wider text-[#666]">
                    {project.categoryLabel}
                  </span>
                  <span className="text-[#ccc]">·</span>
                  <span className="text-[#777]">{project.period}</span>
                </div>

                {/* Title */}
                <h3 className="text-[28px] sm:text-[34px] font-semibold leading-[0.98] tracking-tight text-[#292828] mb-3">
                  <Link to={project.slug} className="hover:opacity-80 transition-opacity text-[#292828] no-underline">
                    {project.title}
                  </Link>
                </h3>

                {/* Tagline */}
                <p className="text-[14px] leading-relaxed text-[#555453] m-0 mb-6">
                  {project.tagline}
                </p>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 gap-2 mb-6 p-3.5 rounded-xl bg-white/80 border border-black/[0.04]">
                  {project.metrics.slice(0, 2).map((m, mi) => (
                    <div key={mi}>
                      <span className="text-[9px] uppercase font-bold tracking-wider text-[#888] block">
                        {m.label}
                      </span>
                      <span className="text-[15px] font-bold text-[#292828]">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Skills */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {(project.cardSkills || project.techStack.flatMap((ts) => ts.skills)).slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-[#eeeeed] text-[#444] text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-black/[0.06]">
                <Link
                  to={project.slug}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#292828] hover:gap-2.5 transition-all"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#666] hover:text-[#292828] transition-colors"
                    title="View Source on GitHub"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#292828] hover:opacity-75 transition-opacity"
                    >
                      <span>{project.liveUrlLabel || 'Launch'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Repositories & Experiments */}
        <section className="mt-24 pt-16 border-t border-black/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                Additional Open-Source Work
              </span>
              <h2 className="text-[32px] sm:text-[44px] font-semibold text-[#292828] tracking-tight m-0">
                More Repositories &amp; Experiments
              </h2>
            </div>
            <p className="text-[14px] text-[#555] max-w-[460px] m-0">
              Additional predictive models, embedded simulations, interview preparation repositories, and digital interfaces from my GitHub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECONDARY_PROJECTS.map((sp) => (
              <div
                key={sp.id}
                className="p-6 rounded-2xl bg-[#f4f4f3] border border-black/[0.04] hover:border-black/[0.12] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#292828] border border-black/[0.04]">
                      {sp.category}
                    </span>
                    <a
                      href={sp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#777] hover:text-[#292828] transition-colors"
                      title="View repository on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  <h3 className="text-[17px] font-bold text-[#292828] mb-2 font-mono tracking-tight group-hover:text-black">
                    <a
                      href={sp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[#292828]"
                    >
                      {sp.name}
                    </a>
                  </h3>

                  <p className="text-[13px] leading-relaxed text-[#555453] m-0 mb-5">
                    {sp.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/[0.05] mb-4">
                    {sp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-white text-[10px] font-medium text-[#444] border border-black/[0.03]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={sp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#292828] group-hover:gap-2 transition-all"
                  >
                    <span>View Repository</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </>
  );
};
