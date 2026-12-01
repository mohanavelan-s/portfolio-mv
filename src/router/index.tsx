import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface RouterContextType {
  path: string;
  navigate: (to: string, options?: { replace?: boolean; scrollToTop?: boolean }) => void;
}

const RouterContext = createContext<RouterContextType>({
  path: '/',
  navigate: () => {},
});

export const normalizePath = (p: string): string => {
  if (!p) return '/';
  const clean = p.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    // Canonical hostname enforcement (www.mvdev.in -> mvdev.in)
    if (typeof window !== 'undefined' && window.location.hostname === 'www.mvdev.in') {
      window.location.replace(`https://mvdev.in${window.location.pathname}${window.location.search}${window.location.hash}`);
      return;
    }

    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean; scrollToTop?: boolean }) => {
      const { replace = false, scrollToTop = true } = options || {};

      // If it's an external link or mailto
      if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
        window.open(to, '_blank', 'noopener,noreferrer');
        return;
      }

      // Check if it's an anchor on the current page
      if (to.startsWith('#')) {
        const el = document.querySelector(to);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      // Handle path with optional hash (e.g. /#contact)
      const [targetPath, hash] = to.split('#');
      const normalized = normalizePath(targetPath);

      if (replace) {
        window.history.replaceState(null, '', to);
      } else {
        window.history.pushState(null, '', to);
      }

      setPath(normalized);

      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else if (scrollToTop) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    },
    []
  );

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  className?: string;
  activeClassName?: string;
  exact?: boolean;
  replace?: boolean;
  scrollToTop?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  to,
  children,
  className = '',
  activeClassName = '',
  exact = false,
  replace = false,
  scrollToTop = true,
  onClick,
  ...rest
}) => {
  const { path, navigate } = useRouter();

  const isExternal = to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:');
  const targetPath = normalizePath(to.split('#')[0]);
  const isActive = !isExternal && (exact ? path === targetPath : path === targetPath || (targetPath !== '/' && path.startsWith(targetPath)));

  const combinedClassName = `${className} ${isActive ? activeClassName : ''}`.trim();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }

    if (isExternal) return;

    // Allow user to Cmd+Click or Ctrl+Click to open in new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    navigate(to, { replace, scrollToTop });
  };

  return (
    <a
      href={to}
      className={combinedClassName}
      onClick={handleClick}
      target={isExternal ? '_blank' : rest.target}
      rel={isExternal ? 'noopener noreferrer' : rest.rel}
      {...rest}
    >
      {children}
    </a>
  );
};

export interface MetaProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: Record<string, any> | Array<Record<string, any>>;
}

export const RouteMeta: React.FC<MetaProps> = ({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = 'https://mvdev.in/assets/hero-robot.png',
  ogImageAlt = 'Mohanavelan S — Portfolio Preview',
  jsonLd,
}) => {
  useEffect(() => {
    // 1. Title formatting
    let fullTitle = title || 'Mohanavelan S — AI & Data Science Engineer | Software Builder';
    if (title && !title.includes('Mohanavelan S')) {
      fullTitle = `${title} | Mohanavelan S`;
    }
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string, createAttr: [string, string]) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(createAttr[0], createAttr[1]);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    // 2. Meta description
    if (description) {
      setMeta('meta[name="description"]', 'content', description, ['name', 'description']);
      setMeta('meta[property="og:description"]', 'content', description, ['property', 'og:description']);
      setMeta('meta[name="twitter:description"]', 'content', description, ['name', 'twitter:description']);
    }

    // 3. Open Graph & Twitter titles
    setMeta('meta[property="og:title"]', 'content', fullTitle, ['property', 'og:title']);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle, ['name', 'twitter:title']);

    // 4. Canonical link and OG URL
    const canonicalUrl =
      canonical ||
      (typeof window !== 'undefined'
        ? `https://mvdev.in${normalizePath(window.location.pathname)}`
        : 'https://mvdev.in/');
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl, ['property', 'og:url']);

    // 5. Types & Site Name
    setMeta('meta[property="og:type"]', 'content', ogType, ['property', 'og:type']);
    setMeta('meta[property="og:site_name"]', 'content', 'Mohanavelan S — Portfolio', ['property', 'og:site_name']);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', ['name', 'twitter:card']);

    // 6. Preview Images
    const resolvedImage = ogImage.startsWith('http')
      ? ogImage
      : `https://mvdev.in${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
    setMeta('meta[property="og:image"]', 'content', resolvedImage, ['property', 'og:image']);
    setMeta('meta[name="twitter:image"]', 'content', resolvedImage, ['name', 'twitter:image']);
    if (ogImageAlt) {
      setMeta('meta[property="og:image:alt"]', 'content', ogImageAlt, ['property', 'og:image:alt']);
    }

    // 7. Dynamic JSON-LD structured data
    if (jsonLd) {
      let jsonLdScript = document.getElementById('route-jsonld') as HTMLScriptElement | null;
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = 'route-jsonld';
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(jsonLd);
    }
  }, [title, description, canonical, ogType, ogImage, ogImageAlt, jsonLd]);

  return null;
};
