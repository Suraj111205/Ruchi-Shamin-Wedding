import { useEffect, useState } from 'react';
import { CHAPTER_NAV_ITEMS, COUPLE_DETAILS } from '../data/weddingData';

export function DesktopChapterNav() {
  const [activeId, setActiveId] = useState(CHAPTER_NAV_ITEMS[0].id);

  useEffect(() => {
    const sections = CHAPTER_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="निमंत्रण विभाग"
      className="hidden xl:flex fixed left-10 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
    >
      <p className="font-display text-headline-md text-light-on-surface mb-1">
        {COUPLE_DETAILS.bride.shortName} आणि {COUPLE_DETAILS.groom.shortName}
      </p>
      {CHAPTER_NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`font-label text-label-sm font-medium transition-colors whitespace-nowrap py-0.5 ${
              isActive
                ? 'text-light-primary underline underline-offset-4'
                : 'text-light-on-surface-variant/75 hover:text-light-on-surface'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
