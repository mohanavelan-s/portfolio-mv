import React from 'react';
import { Link } from '../../router';

interface FooterProps {
  minimal?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ minimal = false }) => {
  return (
    <footer className="w-full bg-[#eeeeed] border-t border-[#e2e2e1] transition-colors mt-auto">
      {!minimal && (
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-black/10">
            {/* Column 1: Identity */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#292828] mb-2">
                  Mohanavelan S
                </h3>
                <p className="text-[14px] leading-relaxed text-[#555453] max-w-[380px] m-0">
                  AI &amp; Data Science Engineer / Builder. Designing and shipping intelligent products, full-stack systems, and automation.
                </p>
              </div>
            </div>

            {/* Column 2: Navigation Hub */}
            <div className="md:col-span-3">
              <h4 className="text-[12px] font-bold tracking-wider uppercase text-[#777] mb-4">
                Architecture &amp; Pages
              </h4>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[13px]">
                <li>
                  <Link to="/" className="text-[#444] hover:text-[#292828] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="text-[#444] hover:text-[#292828] transition-colors">
                    All Projects
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[#444] hover:text-[#292828] transition-colors">
                    About Me
                  </Link>
                </li>
                <li>
                  <Link to="/engineering" className="text-[#444] hover:text-[#292828] transition-colors">
                    Engineering Stack
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#444] hover:text-[#292828] transition-colors">
                    Contact &amp; Connect
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Case Studies */}
            <div className="md:col-span-2">
              <h4 className="text-[12px] font-bold tracking-wider uppercase text-[#777] mb-4">
                Case Studies
              </h4>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[13px]">
                <li>
                  <Link to="/projects/placeprep" className="text-[#444] hover:text-[#292828] transition-colors">
                    PlacePrep
                  </Link>
                </li>
                <li>
                  <Link to="/projects/lexguard-ai" className="text-[#444] hover:text-[#292828] transition-colors">
                    LexGuard AI
                  </Link>
                </li>
                <li>
                  <Link to="/projects/spot-registration" className="text-[#444] hover:text-[#292828] transition-colors">
                    Spot Registration
                  </Link>
                </li>
                <li>
                  <Link to="/projects/callremind" className="text-[#444] hover:text-[#292828] transition-colors">
                    CallRemind
                  </Link>
                </li>
                <li>
                  <Link to="/projects/new-digital-studio" className="text-[#444] hover:text-[#292828] transition-colors">
                    New Digital Studio
                  </Link>
                </li>
                <li>
                  <Link to="/projects/airox" className="text-[#444] hover:text-[#292828] transition-colors">
                    AIROX &apos;26
                  </Link>
                </li>
                <li>
                  <Link to="/projects/zero-hour" className="text-[#444] hover:text-[#292828] transition-colors">
                    Zero Hour Console
                  </Link>
                </li>
                <li>
                  <Link to="/projects/streak" className="text-[#444] hover:text-[#292828] transition-colors">
                    Streak
                  </Link>
                </li>
                <li>
                  <Link to="/projects/ai-ml" className="text-[#444] hover:text-[#292828] transition-colors">
                    AI / ML Work
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Channels */}
            <div className="md:col-span-2">
              <h4 className="text-[12px] font-bold tracking-wider uppercase text-[#777] mb-4">
                Channels
              </h4>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[13px]">
                <li>
                  <a
                    href="https://github.com/mohanavelan-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#444] hover:text-[#292828] transition-colors"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/mohanavelan-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#444] hover:text-[#292828] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:mohanavelandev@gmail.com"
                    className="text-[#444] hover:text-[#292828] transition-colors"
                  >
                    Email ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/zero._mv._"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#444] hover:text-[#292828] transition-colors"
                  >
                    Instagram (zero._mv._) ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Strip */}
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#555453] gap-2">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#292828]">MV</span>
          <span>·</span>
          <span>B.Tech AI &amp; Data Science</span>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1">
          <a
            href="https://github.com/mohanavelan-s"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors"
          >
            github.com/mohanavelan-s
          </a>
          <span>·</span>
          <a
            href="https://linkedin.com/in/mohanavelan-s"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors"
          >
            linkedin.com/in/mohanavelan-s
          </a>
          <span>·</span>
          <a
            href="https://instagram.com/zero._mv._"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#292828] transition-colors"
          >
            zero._mv._
          </a>
        </div>
      </div>
    </footer>
  );
};
