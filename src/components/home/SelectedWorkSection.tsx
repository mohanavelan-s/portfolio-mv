import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../../router';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

export const SelectedWorkSection: React.FC = () => {
  return (
    <section id="work" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            Featured Systems &amp; Case Studies
          </span>
          <h2 className="text-[clamp(44px,7.5vw,116px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] m-0">
            Selected<br />
            Work
          </h2>
        </div>

        <div className="max-w-[480px]">
          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#555453] m-0 mb-4">
            A curated showcase of production applications, real-time event platforms, offline-first systems, and deep learning experiments.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#292828] hover:opacity-70 transition-opacity"
          >
            <span>Browse complete projects archive ({PROJECTS.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Project Cards Cascade */}
      <div className="flex flex-col gap-20 sm:gap-28">
        {PROJECTS.map((project: ProjectItem, index: number) => {
          const isEven = index % 2 === 1;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center"
            >
              {/* Text Information Column */}
              <div className={`lg:col-span-5 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                {/* Meta Bar */}
                <div className="flex items-center gap-3 mb-4 text-[12px]">
                  <span className="font-mono text-[#888] font-medium">0{index + 1}</span>
                  <span className="text-[#bbb]">/</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eeeeed] text-[#444] text-[11px] font-semibold uppercase tracking-wider">
                    {project.categoryLabel}
                  </span>
                  <span className="text-[#888] text-[11px]">{project.period}</span>
                </div>

                {/* Title */}
                <h3 className="text-[36px] sm:text-[46px] lg:text-[54px] font-semibold leading-[0.95] tracking-[-0.035em] text-[#292828] mb-4">
                  <Link to={project.slug} className="hover:opacity-80 transition-opacity text-[#292828] no-underline">
                    {project.title}
                  </Link>
                </h3>

                {/* Subtitle / Tagline */}
                <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#333231] font-normal mb-5">
                  {project.tagline}
                </p>

                {/* Key Metrics row */}
                <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-[#f2f2f1] border border-black/[0.04]">
                  {project.metrics.slice(0, 2).map((m, mi) => (
                    <div key={mi}>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#777] block">
                        {m.label}
                      </span>
                      <span className="text-[17px] font-bold text-[#292828] tracking-tight">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {(project.cardSkills || project.techStack.flatMap((ts) => ts.skills)).slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#eeeeed] text-[#444] text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={project.slug}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292828] text-white text-[13px] font-medium hover:bg-black transition-all hover:gap-3"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e2e2e1] transition-colors"
                    >
                      <span>{project.liveUrlLabel || 'Launch App'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e2e2e1] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Visual Showcase Card Column */}
              <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <Link to={project.slug} className="block group">
                  <div
                    className="image-card w-full rounded-[28px] overflow-hidden relative shadow-xl bg-[#141414]"
                    style={{ aspectRatio: project.aspectRatio === '16/9' ? '16/9' : '1768/889' }}
                  >
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
                    />

                    {/* Subtle Overlay Badge */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium">
                        {project.status}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#292828] text-[11px] font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Explore Architecture</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
