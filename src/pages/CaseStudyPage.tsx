import React from 'react';
import { motion } from 'motion/react';
import { Link, RouteMeta } from '../router';
import { ProjectItem, PROJECTS } from '../data/projects';
import { getProjectSeo } from '../data/seo';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  CheckCircle2,
  Workflow,
  Sparkles,
  Server
} from 'lucide-react';

interface CaseStudyPageProps {
  project: ProjectItem;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ project }) => {
  // Find previous and next project for bottom navigation
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];

  const seo = getProjectSeo(project.id, project.title, project.summary, project.heroImage);

  return (
    <>
      <RouteMeta
        title={seo.title}
        description={seo.description}
        canonical={seo.canonicalUrl}
        ogType="article"
        ogImage={seo.ogImage}
        ogImageAlt={seo.ogImageAlt}
        jsonLd={seo.jsonLd}
      />

      <article className="w-full pt-28 pb-20 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto">
        {/* Top Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.06] mb-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#666] hover:text-[#292828] transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex items-center gap-3 text-[11px] font-mono text-[#777]">
            <span>CASE STUDY</span>
            <span>/</span>
            <span className="uppercase text-[#292828] font-bold">{project.categoryLabel}</span>
            <span>/</span>
            <span className="px-2 py-0.5 rounded-full bg-[#eeeeed] text-[#333] font-sans font-medium">
              {project.status}
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <header className="mb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
            <div className="max-w-[920px]">
              <span className="kicker-tag font-semibold text-[12px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.kicker}
              </span>
              <h1 className="text-[clamp(40px,7.5vw,112px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] m-0 mb-6">
                {project.title}
              </h1>
              <p className="text-[18px] sm:text-[22px] leading-[1.38] text-[#333231] font-medium m-0">
                {project.tagline}
              </p>
            </div>

            {/* Action Buttons: Launch App + GitHub */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveUrl ? (
                <>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3 shadow-sm"
                  >
                    <span>
                      {project.liveUrlLabel
                        ? project.liveUrlLabel === 'Download APK'
                          ? 'Download APK · Latest Release'
                          : project.liveUrlLabel
                        : `Launch ${project.title}`}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e4e4e3] transition-colors border border-black/[0.04]"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </>
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-all hover:gap-3 shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Metadata Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#eeeeed]/80 border border-black/[0.04] text-[12px]">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">
                Role / Ownership
              </span>
              <span className="font-semibold text-[#292828] block">{project.role}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">
                Timeline
              </span>
              <span className="font-semibold text-[#292828] block">{project.period}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">
                Primary Architecture
              </span>
              <span className="font-semibold text-[#292828] block">{project.deployment.frontend}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">
                Deployment Model
              </span>
              <span className="font-semibold text-[#292828] block">Independent Application</span>
            </div>
          </div>
        </header>

        {/* Hero Visual Showcase */}
        <section className="mb-20">
          <div
            className="image-card w-full rounded-[32px] overflow-hidden relative shadow-2xl bg-[#141414]"
            style={{ aspectRatio: project.aspectRatio === '16/9' ? '16/9' : '1768/889' }}
          >
            <img
              src={project.heroImage}
              alt={`${project.title} interface showcase`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {project.metrics.map((m, i) => (
            <div
              key={i}
              className="p-4 sm:p-6 rounded-2xl bg-[#f2f2f1] border border-black/[0.04] flex flex-col justify-between"
            >
              <span className="text-[11px] uppercase font-bold tracking-wider text-[#777] mb-2">
                {m.label}
              </span>
              <span className="text-[28px] sm:text-[36px] font-bold text-[#292828] tracking-tight">
                {m.value}
              </span>
            </div>
          ))}
        </section>

        {/* Business Overview & Context */}
        {project.overviewNotes && (
          <section className="mb-20 p-6 sm:p-10 rounded-[32px] bg-[#f8f8f7] border border-black/[0.08]">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Project Overview
            </span>
            <h2 className="text-[26px] sm:text-[34px] font-semibold text-[#292828] tracking-tight mb-4">
              {project.overviewHeading || 'Real-World Storefront Operations'}
            </h2>
            {project.clientMeta && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 p-4 sm:p-5 rounded-2xl bg-[#eeeeed]/80 border border-black/[0.04] text-[12px] mb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">Client</span>
                  <span className="font-semibold text-[#292828] block">{project.clientMeta.client}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">Industry</span>
                  <span className="font-semibold text-[#292828] block">{project.clientMeta.industry}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">Location</span>
                  <span className="font-semibold text-[#292828] block">{project.clientMeta.location}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">Established</span>
                  <span className="font-semibold text-[#292828] block">{project.clientMeta.established}</span>
                </div>
                <div className="col-span-2 sm:col-span-2 lg:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-[#777] tracking-wider block mb-1">Project Type</span>
                  <span className="font-semibold text-[#292828] block">{project.clientMeta.projectType}</span>
                </div>
              </div>
            )}
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-[#3a3938] m-0 max-w-[980px]">
              {project.overviewNotes}
            </p>
          </section>
        )}

        {/* Problem vs Solution Editorial */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-10 border-t border-black/[0.08]">
          <div className="lg:col-span-6 flex flex-col">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Context &amp; Challenge
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-semibold text-[#292828] tracking-tight mb-4">
              {project.problemTitle || 'The Problem'}
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#444342] m-0">
              {project.problem}
            </p>
            {project.problemPoints && project.problemPoints.length > 0 && (
              <ul className="mt-5 space-y-2.5 list-none p-0 m-0">
                {project.problemPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#444342]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#292828] mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Architectural Approach
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-semibold text-[#292828] tracking-tight mb-4">
              The Solution
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#444342] m-0">
              {project.solution}
            </p>
            {project.solutionHighlights && project.solutionHighlights.length > 0 && (
              <ul className="mt-5 space-y-2.5 list-none p-0 m-0">
                {project.solutionHighlights.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#444342]">
                    <CheckCircle2 className="w-4 h-4 text-[#292828] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* System Architecture Flow Diagram */}
        <section className="mb-20 p-6 sm:p-10 lg:p-12 rounded-[32px] bg-[#f2f2f1] border border-black/[0.06]">
          <div className="mb-8">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              System Topography
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
              Architecture &amp; Data Pipeline
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#555] max-w-[740px] m-0">
              {project.architecture.summary}
            </p>
          </div>

          {/* Visual Node Flow */}
          <div className="flex flex-col gap-4">
            {project.architecture.flow.map((node, idx) => (
              <React.Fragment key={node.title}>
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.05] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#eeeeed] text-[#292828] font-bold text-[12px] flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-[16px] font-bold text-[#292828] m-0">{node.title}</h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#f4f4f3] text-[#555]">
                          {node.tech}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#555] m-0 max-w-[700px] leading-relaxed">
                        {node.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888] shrink-0 sm:text-right">
                    {node.role}
                  </span>
                </div>

                {idx < project.architecture.flow.length - 1 && (
                  <div className="flex justify-center my-0">
                    <div className="flex flex-col items-center">
                      <div className="w-[1px] h-4 bg-black/20" />
                      <span className="text-[10px] font-mono text-[#888] py-0.5">↓</span>
                      <div className="w-[1px] h-4 bg-black/20" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Core Features Grid */}
        <section className="mb-20">
          <div className="mb-8">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Capabilities
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
              Key Features &amp; Deliverables
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {project.features.map((feat, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl bg-[#f4f4f3] border border-black/[0.05] flex flex-col justify-between ${
                  i === project.features.length - 1 && project.features.length % 2 === 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[16px] font-bold text-[#292828] m-0">{feat.title}</h3>
                    {feat.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#292828] border border-black/[0.04]">
                        {feat.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#555453] m-0">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Experience Deep Dive */}
        {project.customerExperience && (
          <section className="mb-20">
            <div className="mb-8">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.customerExperience.kicker}
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
                {project.customerExperience.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#555] max-w-[740px] m-0">
                {project.customerExperience.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.customerExperience.items.map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#f4f4f3] border border-black/[0.05] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-[16px] font-bold text-[#292828] m-0">{item.title}</h3>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#292828] border border-black/[0.04]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#555453] m-0">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Secondary Visual Showcase */}
        {project.secondaryImage && (
          <section className="mb-20">
            <div
              className="image-card w-full rounded-[32px] overflow-hidden relative shadow-xl bg-[#141414]"
              style={{ aspectRatio: '16/9' }}
            >
              <img
                src={project.secondaryImage}
                alt={`${project.title} operational process`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </section>
        )}

        {/* Design & Interface Showcase Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mb-20">
            <div className="mb-8">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.showcaseSection?.kicker || 'Visual Architecture & Interfaces'}
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
                {project.showcaseSection?.title || 'Interface Gallery & Interaction States'}
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#555] max-w-[760px] m-0">
                {project.showcaseSection?.description ||
                  `Direct captures of ${project.title}'s native interface in production, demonstrating the complete reminder lifecycle from task scheduling to full-screen incoming call execution and voice readout controls.`}
              </p>
            </div>

            {project.showcaseSection?.layout === 'wide' ? (
              <div className="flex flex-col gap-10">
                {project.screenshots.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-8 rounded-[32px] bg-[#f4f4f3] border border-black/[0.06] flex flex-col gap-6 group hover:border-black/[0.12] transition-all"
                  >
                    <div className="w-full rounded-[22px] overflow-hidden bg-[#141414] border border-black/10 shadow-xl relative">
                      <img
                        src={s.image}
                        alt={s.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover object-top"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-mono tracking-wider uppercase">
                        {s.tag}
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777] block mb-1">
                          {s.subtitle}
                        </span>
                        <h3 className="text-[20px] sm:text-[24px] font-bold text-[#292828] m-0">
                          {s.title}
                        </h3>
                      </div>
                      <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#555453] m-0 max-w-[620px]">
                        {s.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
                {project.screenshots.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-[28px] bg-[#f4f4f3] border border-black/[0.06] flex flex-col justify-between group hover:border-black/[0.12] transition-all"
                  >
                    {/* Portrait screenshot frame */}
                    <div className="w-full rounded-[22px] overflow-hidden bg-[#070b14] border border-black/10 shadow-lg mb-5 relative flex items-center justify-center p-1">
                      <img
                        src={s.image}
                        alt={s.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto max-h-[580px] object-contain rounded-[18px] group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-mono tracking-wider uppercase">
                        {s.tag}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-[16px] font-bold text-[#292828] mb-1.5">{s.title}</h3>
                      <p className="text-[12px] font-medium text-[#777] mb-2">{s.subtitle}</p>
                      <p className="text-[13px] leading-relaxed text-[#555453] m-0">
                        {s.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Studio Operations Deep Dive */}
        {project.operations && (
          <section className="mb-20">
            <div className="mb-8">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.operations.kicker}
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
                {project.operations.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#555] max-w-[740px] m-0">
                {project.operations.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.operations.items.map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#f4f4f3] border border-black/[0.05] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-[16px] font-bold text-[#292828] m-0">{item.title}</h3>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-semibold text-[#292828] border border-black/[0.04]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#555453] m-0">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Specialized Domain Subsystem (LIC CRM) */}
        {project.specializedSystem && (
          <section className="mb-20 p-6 sm:p-10 lg:p-12 rounded-[32px] bg-[#f4f4f3] border border-black/[0.06]">
            <div className="mb-8">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.specializedSystem.kicker}
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
                {project.specializedSystem.title}
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#555] max-w-[760px] m-0">
                {project.specializedSystem.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.specializedSystem.items.map((item, i) => (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.05] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-[15px] font-bold text-[#292828] m-0">{item.title}</h3>
                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#eeeeed] text-[10px] font-semibold text-[#444]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#555453] m-0">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Implementation & Decisions */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-10 border-t border-black/[0.08]">
          {/* Left Column: Implementation Points */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Under The Hood
            </span>
            <h2 className="text-[24px] sm:text-[32px] font-semibold text-[#292828] tracking-tight mb-4">
              {project.technicalImplementation.heading}
            </h2>
            <p className="text-[14px] leading-relaxed text-[#555] mb-6">
              {project.technicalImplementation.description}
            </p>

            <div className="flex flex-col gap-3">
              {project.technicalImplementation.points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f2f2f1] text-[13px] text-[#333]">
                  <CheckCircle2 className="w-4 h-4 text-[#292828] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key Architectural Trade-Offs */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              {project.decisionsKicker || 'Trade-Offs & Rationale'}
            </span>
            <h2 className="text-[24px] sm:text-[32px] font-semibold text-[#292828] tracking-tight mb-4">
              {project.decisionsTitle || 'Engineering Decisions'}
            </h2>
            <div className="flex flex-col gap-4">
              {project.engineeringDecisions.map((dec, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#eeeeed] border border-black/[0.04]">
                  <h3 className="text-[14px] font-bold text-[#292828] mb-1">{dec.title}</h3>
                  <div className="text-[11px] font-mono text-[#666] mb-2">
                    Choice: <strong className="text-[#292828]">{dec.choice}</strong>
                  </div>
                  <p className="text-[12px] leading-relaxed text-[#555453] m-0">
                    {dec.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Qualitative Outcomes & Operational Value (if available) */}
        {project.outcomes && (
          <section className="mb-20 p-6 sm:p-8 lg:p-10 rounded-[30px] bg-[#f2f2f1] border border-black/[0.05]">
            <div className="max-w-[840px]">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                {project.outcomes.kicker || 'Impact & Value'}
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold text-[#292828] tracking-tight mb-3">
                {project.outcomes.title || 'Operational Outcomes'}
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#555453] mb-6">
                {project.outcomes.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {project.outcomes.points.map((pt, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white border border-black/[0.05] text-[12px] sm:text-[13px] text-[#444] leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#292828] mt-2 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              {project.outcomes.conclusion && (
                <p className="text-[14px] sm:text-[15px] font-medium text-[#292828] leading-relaxed mt-6 m-0">
                  {project.outcomes.conclusion}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Full Tech Stack & Deployment Specs */}
        <section className="mb-20 p-6 sm:p-8 lg:p-10 rounded-[30px] bg-[#f2f2f1] border border-black/[0.05]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tech Stack by Category */}
            <div className="lg:col-span-7">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                Technology Matrix
              </span>
              <h2 className="text-[22px] sm:text-[28px] font-semibold text-[#292828] mb-6">
                Applied Technologies
              </h2>

              <div className="flex flex-col gap-4">
                {project.techStack.map((ts) => (
                  <div key={ts.category} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-3 border-b border-black/[0.04]">
                    <span className="text-[12px] font-bold text-[#777] sm:w-[130px] shrink-0">
                      {ts.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ts.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-[#292828] border border-black/[0.05]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deployment & Operations Card */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-black/[0.06] shadow-xs">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                Infrastructure Blueprint
              </span>
              <h3 className="text-[18px] font-bold text-[#292828] mb-4">
                Deployment Topology
              </h3>

              <div className="flex flex-col gap-3 text-[12px] mb-6">
                <div className="flex justify-between py-1.5 border-b border-black/[0.04]">
                  <span className="text-[#666]">Frontend Host:</span>
                  <span className="font-semibold text-[#292828]">{project.deployment.frontend}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-black/[0.04]">
                  <span className="text-[#666]">Backend Runtime:</span>
                  <span className="font-semibold text-[#292828]">{project.deployment.backend}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-black/[0.04]">
                  <span className="text-[#666]">Database Engine:</span>
                  <span className="font-semibold text-[#292828]">{project.deployment.database}</span>
                </div>
              </div>

              <p className="text-[11px] text-[#666] leading-relaxed mb-6">
                {project.deployment.details}
              </p>

              <div className="flex flex-col gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-[#292828] text-white text-[12px] font-semibold text-center hover:bg-black transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>
                      {project.liveUrlLabel
                        ? project.liveUrlLabel === 'Download APK'
                          ? 'Download APK / Latest Release'
                          : project.liveUrlLabel
                        : 'Launch Production Application'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-[#292828] text-white text-[12px] font-semibold text-center hover:bg-black transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Repository on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Pagination: Next Case Study */}
        <section className="pt-10 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            to={prevProject.slug}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-[#eeeeed] flex items-center justify-center group-hover:bg-[#292828] group-hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#888] tracking-wider block">
                Previous Project
              </span>
              <span className="text-[15px] font-bold text-[#292828] group-hover:opacity-75 transition-opacity">
                {prevProject.title}
              </span>
            </div>
          </Link>

          <Link
            to="/projects"
            className="text-[12px] font-semibold tracking-wider uppercase text-[#777] hover:text-[#292828] transition-colors"
          >
            All Projects Archive
          </Link>

          <Link
            to={nextProject.slug}
            className="flex items-center gap-3 text-right group"
          >
            <div>
              <span className="text-[10px] uppercase font-bold text-[#888] tracking-wider block">
                Next Project
              </span>
              <span className="text-[15px] font-bold text-[#292828] group-hover:opacity-75 transition-opacity">
                {nextProject.title}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#eeeeed] flex items-center justify-center group-hover:bg-[#292828] group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </section>
      </article>
    </>
  );
};
