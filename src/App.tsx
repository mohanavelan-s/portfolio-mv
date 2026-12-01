import React from 'react';
import { RouterProvider, useRouter } from './router';
import { ProgressBar } from './components/ProgressBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { EngineeringPage } from './pages/EngineeringPage';
import { ContactPage } from './pages/ContactPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getProjectBySlug } from './data/projects';

const RouteRenderer: React.FC = () => {
  const { path } = useRouter();

  // Root Homepage
  if (path === '/') {
    return <HomePage />;
  }

  // Dedicated Pages
  if (path === '/about') {
    return <AboutPage />;
  }

  if (path === '/projects') {
    return <ProjectsPage />;
  }

  if (path === '/engineering') {
    return <EngineeringPage />;
  }

  if (path === '/contact') {
    return <ContactPage />;
  }

  // Project Case Studies (canonical /projects/:slug with legacy fallback)
  const project = getProjectBySlug(path);
  if (project) {
    if (path !== project.slug && typeof window !== 'undefined' && !path.startsWith('/projects/')) {
      window.history.replaceState(null, '', project.slug);
    }
    return <CaseStudyPage project={project} />;
  }

  // 404 Fallback
  return <NotFoundPage />;
};

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen bg-[#f8f8f7] text-[#292828] selection:bg-[#252525] selection:text-white flex flex-col justify-between">
        {/* Top Reading Progress Bar */}
        <ProgressBar />

        {/* Minimal Persistent Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <div className="w-full flex-grow">
          <RouteRenderer />
        </div>

        {/* Editorial Footer */}
        <Footer />
      </div>
    </RouterProvider>
  );
}
