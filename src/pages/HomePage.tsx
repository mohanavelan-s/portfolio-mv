import React from 'react';
import { RouteMeta } from '../router';
import { CORE_PAGES_SEO } from '../data/seo';
import { HeroSection } from '../components/home/HeroSection';
import { WhatIBuildInteractive } from '../components/home/WhatIBuildInteractive';
import { SelectedWorkSection } from '../components/home/SelectedWorkSection';
import { EngineeringStackSection } from '../components/home/EngineeringStackSection';
import { AboutPreviewSection } from '../components/home/AboutPreviewSection';
import { CertificationsSection } from '../components/home/CertificationsSection';
import { ContactSection } from '../components/home/ContactSection';

export const HomePage: React.FC = () => {
  const homeSeo = CORE_PAGES_SEO['/'];

  return (
    <>
      <RouteMeta
        title={homeSeo.title}
        description={homeSeo.description}
        canonical={homeSeo.canonicalUrl}
        ogType={homeSeo.ogType}
        ogImage={homeSeo.ogImage}
        ogImageAlt={homeSeo.ogImageAlt}
        jsonLd={homeSeo.jsonLd}
      />

      <main className="w-full flex flex-col">
        {/* Hero Section */}
        <HeroSection />

        {/* Interactive 'What I Build' Section */}
        <WhatIBuildInteractive />

        {/* Selected Work (Projects Showcase) */}
        <SelectedWorkSection />

        {/* Engineering Stack Summary */}
        <EngineeringStackSection />

        {/* About Summary */}
        <AboutPreviewSection />

        {/* Certifications & Learning */}
        <CertificationsSection />

        {/* Let's Build Something (Contact CTA) */}
        <ContactSection />
      </main>
    </>
  );
};
