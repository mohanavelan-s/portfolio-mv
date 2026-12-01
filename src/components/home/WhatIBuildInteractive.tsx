import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from '../../router';
import { Sparkles, Cpu, Server, Cloud, ArrowRight, CheckCircle2 } from 'lucide-react';

interface BuildCategory {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  technologies: string[];
  description: string;
  highlights: string[];
  relatedProjects: {
    title: string;
    slug: string;
    role: string;
  }[];
}

const CATEGORIES: BuildCategory[] = [
  {
    id: 'ai-ml',
    name: 'AI / ML',
    tagline: 'NLP · Transformers · LoRA · ML Experimentation',
    icon: <Sparkles className="w-4 h-4" />,
    technologies: ['Transformers', 'PyTorch', 'LoRA', 'PEFT', 'Hugging Face', 'NLP Tokenization', 'Scikit-learn'],
    description: 'Applied machine learning engineering focused on parameter-efficient adaptation, multi-class emotion classification, Tamil low-resource NLP, and reproducible experimentation loops.',
    highlights: [
      'Parameter-efficient fine-tuning using LoRA adapter layers',
      'Tamil script BPE tokenization auditing and linguistic evaluation',
      'Diagnostic calibration suites with confusion matrices and F1 metrics'
    ],
    relatedProjects: [
      { title: 'LexGuard AI Legal Intelligence', slug: '/projects/lexguard-ai', role: 'Statutory LLM Grounding' },
      { title: 'AI / ML Work & NLP Research', slug: '/projects/ai-ml', role: 'Fine-Tuning & NLP Models' },
      { title: 'PlacePrep AI Assessment Core', slug: '/projects/placeprep', role: 'Skill Gap Diagnostics' }
    ]
  },
  {
    id: 'automation',
    name: 'Automation',
    tagline: 'Workflows · APIs · Google Apps Script · Systems',
    icon: <Cpu className="w-4 h-4" />,
    technologies: ['Google Apps Script', 'Google Sheets API', 'Webhooks', 'REST APIs', 'Email Automation', 'Concurrency Locks'],
    description: 'Zero-overhead serverless pipelines and event automation that eliminate manual coordination, handle event registrations, and trigger reliable transactional operations.',
    highlights: [
      'Automated end-to-end symposium registration workflow with zero manual data entry',
      'Dynamic collision-free participant ID generation and HTML ticketing',
      'Synchronized real-time organizer spreadsheets with atomic concurrency locks'
    ],
    relatedProjects: [
      { title: 'CallRemind Alarm Engine', slug: '/projects/callremind', role: 'Hardware Alarm & Voice TTS' },
      { title: 'Spot Registration Desk', slug: '/projects/spot-registration', role: 'Dual-Store Mirrored Sync' },
      { title: "AIROX '26 Digital Experience", slug: '/projects/airox', role: 'Automated Registration Pipeline' },
      { title: 'Zero Hour Console Operations', slug: '/projects/zero-hour', role: 'Offline Sync Queue' }
    ]
  },
  {
    id: 'full-stack',
    name: 'Full-Stack',
    tagline: 'React · Java · Spring Boot · PostgreSQL · Supabase',
    icon: <Server className="w-4 h-4" />,
    technologies: ['React 19', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Razorpay'],
    description: 'Production-ready full-stack applications with strictly modeled relational databases, decoupled client-server architectures, stateless JWT auth, and payment flows.',
    highlights: [
      'Comprehensive placement preparation hub with practice modules and performance analytics',
      'Stateless JWT authentication and role-based access control with PostgreSQL / Supabase',
      'Automated Razorpay payment verification for subscription tier access'
    ],
    relatedProjects: [
      { title: 'PlacePrep Platform', slug: '/projects/placeprep', role: 'Full-Stack Prep Hub' },
      { title: 'Spot Registration Platform', slug: '/projects/spot-registration', role: 'Live Operations Console' },
      { title: 'New Digital Studio', slug: '/projects/new-digital-studio', role: 'Business Portfolio & Storefront' },
      { title: 'Streak Productivity Platform', slug: '/projects/streak', role: 'Local-First Architecture' }
    ]
  },
  {
    id: 'cloud-infra',
    name: 'Cloud / Infra',
    tagline: 'Vercel · Railway · GCP · Docker · CI/CD',
    icon: <Cloud className="w-4 h-4" />,
    technologies: ['Vercel Edge', 'Railway', 'Google Cloud Platform', 'Docker', 'Git', 'GitHub Actions CI/CD'],
    description: 'Pragmatic, cost-effective infrastructure setups. Edge caching for instant worldwide delivery, containerized runtimes for backend microservices, and automated testing pipelines.',
    highlights: [
      'Multi-cloud deployment topology pairing edge frontend CDNs with persistent API containers',
      'Automated GitHub Actions CI/CD with preview branch verification',
      'Docker multi-stage containerization for deterministic production environments'
    ],
    relatedProjects: [
      { title: 'PlacePrep Infrastructure', slug: '/projects/placeprep', role: 'Edge & Container Deployment' },
      { title: 'AIROX Edge CDN', slug: '/projects/airox', role: 'Sub-Second Global Delivery' }
    ]
  }
];

export const WhatIBuildInteractive: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('ai-ml');
  const activeCategory = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];

  return (
    <section id="what-i-build" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto border-t border-[#e8e8e7]">
      {/* Upper Area: Title on Left, Workspace Photo on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
        <div className="lg:col-span-6">
          <span className="kicker-tag font-semibold text-[11px] tracking-widest uppercase text-[#777] mb-3 block">
            Capabilities &amp; Disciplines
          </span>
          <h2 className="text-[clamp(44px,7vw,110px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#292828] m-0">
            What I<br />
            Build
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.5] text-[#555453] max-w-[560px] mt-6 mb-0">
            I design and ship end-to-end systems — bridging intelligent machine learning models, resilient full-stack architectures, and zero-maintenance automation pipelines.
          </p>
        </div>

        <div className="lg:col-span-6 flex justify-end">
          <div className="image-card w-full max-w-[500px] aspect-[1298/1212] rounded-[28px] overflow-hidden relative shadow-lg">
            <img
              src="/assets/what-i-build.png"
              alt="Engineering and AI product workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Interactive Category Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4 mb-8">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === activeTab;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`p-4 sm:p-5 lg:p-6 rounded-2xl text-left transition-all duration-300 border focus:outline-none cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-[#292828] text-white border-[#292828] shadow-md scale-[1.01]'
                  : 'bg-[#eeeeed] text-[#292828] border-black/[0.04] hover:bg-[#e4e4e3]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`p-2 rounded-xl ${isActive ? 'bg-white/10 text-white' : 'bg-black/5 text-[#292828]'}`}>
                  {cat.icon}
                </span>
                <span className={`text-[11px] font-mono tracking-wider ${isActive ? 'text-white/60' : 'text-[#888]'}`}>
                  0{CATEGORIES.indexOf(cat) + 1}
                </span>
              </div>
              <div>
                <h3 className={`text-[16px] sm:text-[18px] font-bold tracking-tight mb-1 ${isActive ? 'text-white' : 'text-[#292828]'}`}>
                  {cat.name}
                </h3>
                <p className={`text-[11px] leading-tight line-clamp-1 m-0 ${isActive ? 'text-white/70' : 'text-[#666]'}`}>
                  {cat.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Category Interactive Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="p-6 sm:p-8 lg:p-10 rounded-[30px] bg-[#f2f2f1] border border-black/[0.06] shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Description & Highlights */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#777] mb-1.5 block">
                  Category Focus · {activeCategory.name}
                </span>
                <h4 className="text-[20px] sm:text-[24px] font-semibold text-[#292828] mb-3">
                  {activeCategory.tagline}
                </h4>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#444342] m-0">
                  {activeCategory.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="flex flex-col gap-2.5 pt-2 border-t border-black/[0.08]">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#666]">
                  Key Engineering Capabilities
                </span>
                {activeCategory.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-[13px] text-[#333231]">
                    <CheckCircle2 className="w-4 h-4 text-[#292828] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Technologies Chips */}
              <div className="pt-2">
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#666] block mb-2">
                  Tooling &amp; Frameworks
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeCategory.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white rounded-full text-[11px] font-medium text-[#292828] border border-black/[0.06] shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Connected Projects Quick Navigation */}
            <div className="lg:col-span-5 bg-white/70 backdrop-blur-xs p-6 rounded-2xl border border-black/[0.06] flex flex-col gap-4">
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#777] block mb-1">
                  Connected Case Studies
                </span>
                <p className="text-[12px] text-[#555] m-0">
                  Explore how these technologies are deployed in production systems:
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {activeCategory.relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    to={proj.slug}
                    className="group p-3.5 rounded-xl bg-[#f8f8f7] hover:bg-[#292828] transition-all duration-200 border border-black/[0.04] flex items-center justify-between"
                  >
                    <div>
                      <h5 className="text-[14px] font-semibold text-[#292828] group-hover:text-white transition-colors m-0">
                        {proj.title}
                      </h5>
                      <span className="text-[11px] text-[#666] group-hover:text-white/70 transition-colors">
                        {proj.role}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#666] group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-black/[0.06]">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#292828] hover:opacity-75 transition-opacity"
                >
                  <span>View all 5 projects directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
