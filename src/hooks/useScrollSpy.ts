import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/portfolio.types';

/**
 * Tracks which portfolio section is currently prominent in the viewport
 * using IntersectionObserver so the navbar highlights the active section.
 */
export function useScrollSpy(
  sectionIds: NavSectionId[],
  defaultActive: NavSectionId = 'about',
): NavSectionId {
  const [activeId, setActiveId] = useState<NavSectionId>(defaultActive);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size > 0) {
          let topSection = sectionIds[0];
          let highestScore = -1;

          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > highestScore) {
              highestScore = ratio;
              topSection = id;
            }
          }
          setActiveId(topSection);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
