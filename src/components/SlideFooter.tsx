import React from 'react';

export interface SlideFooterItem {
  text: string;
  href?: string;
}

interface SlideFooterProps {
  items: (SlideFooterItem | string)[];
  className?: string;
}

export const SlideFooter: React.FC<SlideFooterProps> = ({ items, className = '' }) => {
  const renderItem = (item: SlideFooterItem | string, isLast = false) => {
    if (typeof item === 'string') {
      return <span>{item}</span>;
    }
    if (item.href) {
      return (
        <a
          href={item.href}
          target={item.href.startsWith('http') ? '_blank' : undefined}
          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="hover:opacity-70 transition-opacity"
        >
          {item.text}
        </a>
      );
    }
    return <span>{item.text}</span>;
  };

  return (
    <footer className={`footer-strip ${className}`}>
      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 items-center">
        <div className="text-left truncate">{items[0] ? renderItem(items[0]) : null}</div>
        <div className="text-left md:text-left truncate">{items[1] ? renderItem(items[1]) : null}</div>
        <div className="text-left md:text-left truncate">{items[2] ? renderItem(items[2]) : null}</div>
        <div className="text-right truncate">{items[3] ? renderItem(items[3], true) : null}</div>
      </div>
    </footer>
  );
};
