/*COMPOSANT FOOTER — Footer*/

import { Heart, Coffee, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-sand/50 bg-cream-dark/30 py-8 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Crédits à gauche */}
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-lavender to-blush" />
          <span className="text-sm text-text-light">
            © 2026 Eric Mevoah — Fait avec{' '}
            <Heart size={12} className="inline text-blush-dark" /> et beaucoup de{' '}
            <Coffee size={12} className="inline text-peach-dark" />
          </span>
        </div>

        {/* Technologies à droite */}
        <div className="flex items-center gap-1 text-sm text-text-lighter">
          <span>Conçu & développé avec soin</span>
          <ChevronRight size={12} />
          <span className="text-lavender-dark">React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
