import React from 'react';
import { Link, RouteMeta } from '../router';
import { ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <RouteMeta
        title="404 — Page Not Found"
        description="The requested page could not be located."
      />

      <article className="w-full min-h-[70vh] flex flex-col justify-center items-center text-center px-5 sm:px-8 lg:px-10 max-w-[1240px] mx-auto pt-28 pb-20">
        <span className="font-mono text-[14px] font-bold text-[#888] tracking-widest uppercase mb-4">
          Error 404 · Page Not Found
        </span>

        <h1 className="text-[clamp(48px,8vw,110px)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#292828] mb-6">
          Lost in Space.
        </h1>

        <p className="text-[15px] sm:text-[17px] text-[#555] max-w-[480px] mb-8 leading-relaxed">
          The page or case study you were looking for doesn&apos;t exist at this URL.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#292828] text-white text-[13px] font-semibold hover:bg-black transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio Home</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#eeeeed] text-[#292828] text-[13px] font-medium hover:bg-[#e4e4e3] transition-colors border border-black/[0.04]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse All Projects</span>
          </Link>
        </div>
      </article>
    </>
  );
};
