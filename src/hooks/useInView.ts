/**
 * ============================================================
 * HOOK PERSONNALISÉ — useInView
 * ============================================================
 * Utilise l'Intersection Observer pour détecter quand un élément
 * entre dans la zone visible du navigateur.
 * Retourne une référence à attacher à l'élément et un booléen
 * indiquant s'il est visible.
 *
 * Utilisé pour déclencher les animations au scroll.
 * ============================================================
 */

import { useState, useEffect, useRef } from 'react';

export function useInView(threshold = 0.15) {
  // Référence DOM de l'élément à observer
  const ref = useRef<HTMLDivElement>(null);

  // État : l'élément est-il visible ?
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Création de l'observateur
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );

    // On commence à observer l'élément
    observer.observe(el);

    // Nettoyage à la destruction du composant
    return () => observer.unobserve(el);
  }, [threshold]);

  return { ref, inView };
}
