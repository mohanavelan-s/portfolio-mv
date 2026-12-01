import React from 'react';
import { motion } from 'motion/react';
import { Link, RouteMeta } from '../router';
import { CORE_PAGES_SEO } from '../data/seo';
import { ABOUT_DATA } from '../data/about';
import { CERTIFICATIONS } from '../data/certifications';
import { ArrowRight, CheckCircle2, Award, Terminal, Code2, BrainCircuit, Rocket } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const seo = CORE_PAGES_SEO['/about'];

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
        {/* Header Breadcrumb */}
        <div className="pb-6 border-b border-black/[0.06] mb-12 flex items-center justify-between">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777]">
            Engineering Biography &amp; Philosophy
          </span>
          <span className="font-mono text-[12px] text-[#292828] font-bold">Biography &amp; Overview</span>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="kicker-tag font-semibold text-[12px] tracking-widest uppercase text-[#777] mb-3 block">
              Mohanavelan S · Final Year Undergraduate
            </span>

            <h1 className="text-[clamp(38px,7vw,106px)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#292828] mb-8">
              B.Tech AI &amp;<br />
              Data Science.<br />
              Builder.
            </h1>

            <p className="text-[18px] sm:text-[20px] leading-[1.4] text-[#292828] font-medium mb-6">
              {ABOUT_DATA.positioning}
            </p>

            <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-[#444342]">
              {ABOUT_DATA.bio.map((para, i) => (
                <p key={i} className="m-0">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-end">
            <div className="image-card w-full max-w-[460px] aspect-[1089/1444] rounded-[32px] overflow-hidden relative shadow-xl">
              <img
                src="/assets/about.png"
                alt="Mohanavelan S in technical workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-black/70 backdrop-blur-md text-white text-[12px]">
                <span className="font-semibold block">B.Tech AI &amp; Data Science (2023–2027) · Final Year</span>
                <span className="text-white/70 text-[11px]">Systems, Full-Stack &amp; Applied Machine Learning</span>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Philosophy (4 Pillars) */}
        <section className="mb-20 pt-12 border-t border-black/[0.08]">
          <div className="mb-12">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Core Principles
            </span>
            <h2 className="text-[32px] sm:text-[44px] font-semibold text-[#292828] tracking-tight mb-3">
              Engineering Philosophy
            </h2>
            <p className="text-[15px] text-[#555] max-w-[620px] m-0">
              The foundational convictions that guide my technical choices, software design, and system architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="p-8 rounded-[28px] bg-[#f2f2f1] border border-black/[0.05] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[13px] font-bold text-[#888]">
                      {pillar.number}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#292828]" />
                  </div>
                  <h3 className="text-[20px] font-bold text-[#292828] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#555453] m-0">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Journey & Curriculum */}
        <section className="mb-20 p-8 sm:p-12 rounded-[32px] bg-[#eeeeed] border border-black/[0.06]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
                Academics
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-2">
                Degree Foundation
              </h2>
              <span className="text-[14px] font-semibold text-[#292828] block mb-1">
                {ABOUT_DATA.education.degree}
              </span>
              <span className="text-[12px] font-mono text-[#666] block mb-4">
                {ABOUT_DATA.education.period} · {ABOUT_DATA.education.institution}
              </span>
              <p className="text-[13px] text-[#555] leading-relaxed m-0">
                A rigorous four-year engineering program balancing pure computer science with applied statistical learning, machine learning pipelines, and software design patterns.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              {ABOUT_DATA.education.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-3.5 p-4 rounded-xl bg-white/80 border border-black/[0.04]">
                  <CheckCircle2 className="w-4 h-4 text-[#292828] shrink-0 mt-0.5" />
                  <span className="text-[13px] leading-relaxed text-[#333]">{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Certifications */}
        <section className="mb-20">
          <div className="mb-8">
            <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-2 block">
              Applied Learning
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-[#292828] tracking-tight mb-3">
              Certifications &amp; Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="p-6 rounded-2xl bg-[#f4f4f3] border border-black/[0.04] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-bold text-[#292828] border border-black/[0.04]">
                      {cert.badge}
                    </span>
                    <Award className="w-4 h-4 text-[#777]" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#292828] mb-1">{cert.title}</h3>
                  <span className="text-[12px] text-[#777] font-medium block mb-2">{cert.issuer}</span>
                  <p className="text-[12px] leading-relaxed text-[#555] m-0 mb-4">{cert.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/[0.05]">
                  {cert.focus.map((f) => (
                    <span key={f} className="text-[10px] px-2 py-0.5 rounded bg-white/70 text-[#444]">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Box */}
        <section className="p-8 sm:p-12 rounded-[32px] bg-[#292828] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/60 block mb-1">
              Looking for a Builder?
            </span>
            <h3 className="text-[24px] sm:text-[32px] font-semibold tracking-tight m-0 mb-2">
              Let&apos;s build intelligent products together.
            </h3>
            <p className="text-[14px] text-white/70 max-w-[500px] m-0">
              Open to engineering internships and full-time positions in AI, Data &amp; Software Engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-white text-[#292828] text-[13px] font-semibold hover:bg-[#f0f0ef] transition-colors"
            >
              Get In Touch
            </Link>
            <Link
              to="/projects"
              className="px-5 py-3 rounded-full bg-white/10 text-white text-[13px] font-medium hover:bg-white/15 transition-colors border border-white/10"
            >
              Explore Projects
            </Link>
          </div>
        </section>
      </article>
    </>
  );
};
