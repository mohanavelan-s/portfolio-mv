/**
 * SEO & Structured Data Configuration for mvdev.in
 * Defines canonical URLs, page titles, descriptions, Open Graph, Twitter cards, and Schema.org JSON-LD.
 */

export interface SeoMetadata {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogType: 'website' | 'article' | 'profile';
  ogImage: string;
  ogImageAlt: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  jsonLd: Record<string, any>;
}

export const BASE_URL = 'https://mvdev.in';

export const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'Mohanavelan S',
  givenName: 'Mohanavelan',
  familyName: 'S',
  url: `${BASE_URL}/`,
  jobTitle: 'AI & Data Science Engineer / Software Builder',
  email: 'mailto:mohanavelandev@gmail.com',
  image: `${BASE_URL}/assets/about.png`,
  description: 'AI & Data Science engineering student building software products, full-stack systems, Android applications, and AI-powered tools.',
  sameAs: [
    'https://github.com/mohanavelan-s',
    'https://linkedin.com/in/mohanavelan-s',
    'https://instagram.com/zero._mv._'
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Data Science',
    'Machine Learning',
    'Full-Stack Systems',
    'Spring Boot',
    'Java',
    'TypeScript',
    'React',
    'Android Development',
    'Kotlin',
    'PostgreSQL',
    'Model Context Protocol (MCP)'
  ],
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'B.Tech in Artificial Intelligence & Data Science'
  }
};

export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: `${BASE_URL}/`,
  name: 'Mohanavelan S — Portfolio',
  description: 'Mohanavelan S is an AI & Data Science engineering student building software products, full-stack systems, Android applications, and AI-powered tools.',
  inLanguage: 'en-US',
  publisher: {
    '@id': `${BASE_URL}/#person`
  }
};

export const CORE_PAGES_SEO: Record<string, SeoMetadata> = {
  '/': {
    path: '/',
    canonicalUrl: `${BASE_URL}/`,
    title: 'Mohanavelan S — AI & Data Science Engineer | Software Builder',
    description: 'Mohanavelan S is an AI & Data Science engineering student building software products, full-stack systems, Android applications, and AI-powered tools.',
    ogType: 'website',
    ogImage: `${BASE_URL}/assets/hero-robot.png`,
    ogImageAlt: 'Mohanavelan S — Portfolio Hero',
    changefreq: 'weekly',
    priority: 1.0,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        WEBSITE_SCHEMA,
        PERSON_SCHEMA
      ]
    }
  },
  '/about': {
    path: '/about',
    canonicalUrl: `${BASE_URL}/about`,
    title: 'About Mohanavelan S — AI & Data Science Engineer Biography',
    description: 'Engineering biography, technical philosophy, and certifications of Mohanavelan S, an AI & Data Science engineering student and software builder.',
    ogType: 'profile',
    ogImage: `${BASE_URL}/assets/about.png`,
    ogImageAlt: 'About Mohanavelan S',
    changefreq: 'monthly',
    priority: 0.8,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON_SCHEMA,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${BASE_URL}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'About',
              item: `${BASE_URL}/about`
            }
          ]
        }
      ]
    }
  },
  '/projects': {
    path: '/projects',
    canonicalUrl: `${BASE_URL}/projects`,
    title: 'Engineering Projects & Software Systems — Mohanavelan S',
    description: 'Explore full-stack platforms, Android mobile apps, AI/ML models, and automation tools built by Mohanavelan S with architectural case studies.',
    ogType: 'website',
    ogImage: `${BASE_URL}/assets/what-i-build.png`,
    ogImageAlt: 'Engineering Projects Portfolio by Mohanavelan S',
    changefreq: 'weekly',
    priority: 0.9,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/projects/#webpage`,
          url: `${BASE_URL}/projects`,
          name: 'Engineering Projects & Software Systems — Mohanavelan S',
          description: 'Explore full-stack platforms, Android mobile apps, AI/ML models, and automation tools built by Mohanavelan S with architectural case studies.',
          publisher: {
            '@id': `${BASE_URL}/#person`
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${BASE_URL}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Projects',
              item: `${BASE_URL}/projects`
            }
          ]
        }
      ]
    }
  },
  '/engineering': {
    path: '/engineering',
    canonicalUrl: `${BASE_URL}/engineering`,
    title: 'Engineering Stack & Architecture — Mohanavelan S',
    description: 'Technical stack, backend runtimes, database architecture, and edge deployment infrastructure utilized across Mohanavelan S\'s projects.',
    ogType: 'website',
    ogImage: `${BASE_URL}/assets/engineering.png`,
    ogImageAlt: 'Engineering Stack & Systems Architecture',
    changefreq: 'monthly',
    priority: 0.8,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemPage',
          '@id': `${BASE_URL}/engineering/#webpage`,
          url: `${BASE_URL}/engineering`,
          name: 'Engineering Stack & Architecture — Mohanavelan S',
          description: 'Technical stack, backend runtimes, database architecture, and edge deployment infrastructure utilized across Mohanavelan S\'s projects.',
          publisher: {
            '@id': `${BASE_URL}/#person`
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${BASE_URL}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Engineering Stack',
              item: `${BASE_URL}/engineering`
            }
          ]
        }
      ]
    }
  },
  '/contact': {
    path: '/contact',
    canonicalUrl: `${BASE_URL}/contact`,
    title: 'Contact Mohanavelan S — Software Engineer & Builder',
    description: 'Get in touch with Mohanavelan S for software engineering collaborations, technical consultations, full-stack systems, and project inquiries.',
    ogType: 'website',
    ogImage: `${BASE_URL}/assets/cta.png`,
    ogImageAlt: 'Contact Mohanavelan S',
    changefreq: 'monthly',
    priority: 0.7,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': `${BASE_URL}/contact/#webpage`,
          url: `${BASE_URL}/contact`,
          name: 'Contact Mohanavelan S — Software Engineer & Builder',
          description: 'Get in touch with Mohanavelan S for software engineering collaborations, technical consultations, full-stack systems, and project inquiries.',
          publisher: {
            '@id': `${BASE_URL}/#person`
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${BASE_URL}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Contact',
              item: `${BASE_URL}/contact`
            }
          ]
        }
      ]
    }
  }
};

export const PROJECT_SEO_CONFIGS: Record<string, {
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  softwareApplication?: {
    name: string;
    applicationCategory: string;
    operatingSystem: string;
    applicationUrl?: string;
    downloadUrl?: string;
  };
}> = {
  'placeprep': {
    title: 'PlacePrep Case Study — Full-Stack Placement Readiness Platform | Mohanavelan S',
    description: 'Production placement prep platform built with Java 21 LTS, Spring Boot, React 19, JWT security, and AI-driven skill gap assessment core.',
    ogImage: `${BASE_URL}/assets/placeprep.png`,
    ogImageAlt: 'PlacePrep Platform Architecture and Case Study',
    softwareApplication: {
      name: 'PlacePrep',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android',
      applicationUrl: 'https://placeprep.mvdev.in/'
    }
  },
  'lexguard-ai': {
    title: 'LexGuard AI Case Study — Statutory Legal Intelligence Engine | Mohanavelan S',
    description: 'Indian legal AI platform with statutory grounding in BNS/BNSS, automated contract risk scanning, and emergency defense guidance.',
    ogImage: `${BASE_URL}/assets/lexguard-ai-wide.png`,
    ogImageAlt: 'LexGuard AI Legal Intelligence Case Study',
    softwareApplication: {
      name: 'LexGuard AI',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://github.com/mohanavelan-s/lexguard-ai'
    }
  },
  'spot-registration': {
    title: 'Spot Registration Case Study — Real-Time Check-In & Sync Architecture | Mohanavelan S',
    description: 'High-throughput symposium check-in console with sub-10s walk-in registrations and dual-store Supabase & Google Sheets real-time sync.',
    ogImage: `${BASE_URL}/assets/spot-registration-wide.png`,
    ogImageAlt: 'Spot Registration Desk Console Case Study',
    softwareApplication: {
      name: 'Spot Registration',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://spot-registration.vercel.app'
    }
  },
  'callremind': {
    title: 'CallRemind Case Study — Offline Voice Call Android Task Reminder | Mohanavelan S',
    description: 'Native offline Android app transforming scheduled tasks into incoming-call-style alerts with on-device Text-to-Speech synthesis.',
    ogImage: `${BASE_URL}/assets/callremind-hero-wide.jpg`,
    ogImageAlt: 'CallRemind Android Application Case Study',
    softwareApplication: {
      name: 'CallRemind',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Android 7.0+',
      downloadUrl: 'https://github.com/mohanavelan-s/callremind/releases/latest'
    }
  },
  'new-digital-studio': {
    title: 'New Digital Studio Case Study — Business Portfolio & Digital Presence | Mohanavelan S',
    description: 'Digital storefront and business portfolio built with React, TypeScript, Vite, and Tailwind CSS for New Digital Studio (Est. 2011) in Tiruchirappalli.',
    ogImage: `${BASE_URL}/assets/new-digital-studio-hero.jpg`,
    ogImageAlt: 'New Digital Studio Live Website Hero Showcase',
    softwareApplication: {
      name: 'New Digital Studio',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://www.newdigitalphotostudio.com/'
    }
  },
  'airox': {
    title: "AIROX '26 Case Study — National Symposium Experience & Automation | Mohanavelan S",
    description: 'National symposium platform with automated ticket generation, webhook email dispatch, and edge-cached real-time registration pipelines.',
    ogImage: `${BASE_URL}/assets/airox-wide.png`,
    ogImageAlt: "AIROX '26 Symposium Web Platform Case Study",
    softwareApplication: {
      name: "AIROX '26",
      applicationCategory: 'EventApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://airox.mvdev.in'
    }
  },
  'zero-hour': {
    title: 'Zero Hour Console Case Study — Hackathon Sprint Coordination System | Mohanavelan S',
    description: 'Live hackathon sprint control system with synchronized countdown timers, offline client queues, and native audio synthesis.',
    ogImage: `${BASE_URL}/assets/zero-hour-wide.png`,
    ogImageAlt: 'Zero Hour Console Hackathon Operations Case Study',
    softwareApplication: {
      name: 'Zero Hour Console',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://github.com/mohanavelan-s/spot-registration'
    }
  },
  'streak': {
    title: 'Streak Case Study — Local-First Habit & Task Productivity Platform | Mohanavelan S',
    description: 'Local-first productivity platform with offline-first client storage, outbox background synchronization, and MCP AI agent integration.',
    ogImage: `${BASE_URL}/assets/streak-wide.png`,
    ogImageAlt: 'Streak Productivity Platform Case Study',
    softwareApplication: {
      name: 'Streak',
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Web',
      applicationUrl: 'https://github.com/mohanavelan-s'
    }
  },
  'ai-ml': {
    title: 'AI & Machine Learning Research — LoRA Fine-Tuning & NLP Models | Mohanavelan S',
    description: 'Applied research in NLP parameter-efficient fine-tuning (LoRA), multilingual emotion classification, and predictive machine learning.',
    ogImage: `${BASE_URL}/assets/ml-work.png`,
    ogImageAlt: 'AI and Machine Learning Research Portfolio',
    softwareApplication: {
      name: 'AI / ML NLP Research Suite',
      applicationCategory: 'ResearchApplication',
      operatingSystem: 'Linux, Web',
      applicationUrl: 'https://github.com/mohanavelan-s/emotion-sentiment-analysis'
    }
  }
};

export function getProjectSeo(projectId: string, projectTitle: string, fallbackSummary: string, fallbackHeroImage: string): SeoMetadata {
  const canonicalUrl = `${BASE_URL}/projects/${projectId}`;
  const custom = PROJECT_SEO_CONFIGS[projectId];

  const title = custom?.title || `${projectTitle} Case Study — Engineering & Architecture | Mohanavelan S`;
  const description = custom?.description || fallbackSummary.slice(0, 160);
  const ogImage = custom?.ogImage || (fallbackHeroImage.startsWith('http') ? fallbackHeroImage : `${BASE_URL}${fallbackHeroImage}`);
  const ogImageAlt = custom?.ogImageAlt || `${projectTitle} Case Study Preview`;

  const graphItems: any[] = [
    PERSON_SCHEMA,
    {
      '@type': 'TechArticle',
      '@id': `${canonicalUrl}#article`,
      url: canonicalUrl,
      headline: title,
      description: description,
      image: ogImage,
      inLanguage: 'en-US',
      author: {
        '@id': `${BASE_URL}/#person`
      },
      publisher: {
        '@id': `${BASE_URL}/#person`
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BASE_URL}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: `${BASE_URL}/projects`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: projectTitle,
          item: canonicalUrl
        }
      ]
    }
  ];

  if (custom?.softwareApplication) {
    graphItems.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: custom.softwareApplication.name,
      applicationCategory: custom.softwareApplication.applicationCategory,
      operatingSystem: custom.softwareApplication.operatingSystem,
      url: custom.softwareApplication.applicationUrl || canonicalUrl,
      downloadUrl: custom.softwareApplication.downloadUrl,
      description: description,
      author: {
        '@id': `${BASE_URL}/#person`
      }
    });
  }

  return {
    path: `/projects/${projectId}`,
    canonicalUrl,
    title,
    description,
    ogType: 'article',
    ogImage,
    ogImageAlt,
    changefreq: 'monthly',
    priority: 0.8,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graphItems
    }
  };
}

export function getAllCanonicalRoutes(): SeoMetadata[] {
  const coreRoutes = Object.values(CORE_PAGES_SEO);
  return coreRoutes;
}
