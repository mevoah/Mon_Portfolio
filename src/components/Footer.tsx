/*COMPOSANT FOOTER — Footer*/

import { Heart, Coffee, ChevronRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Crédits à gauche */}
        <div className="flex items-center gap-2">
          <Logo variant="icon" className="h-6 w-6" />
          <span className="text-sm text-slate-600">
            © 2026 Eric Mevoah — Fait avec{' '}
            <Heart size={12} className="inline text-cyan-700" /> et beaucoup de{' '}
            <Coffee size={12} className="inline text-amber-500" />
          </span>
        </div>

        {/* Technologies à droite */}
        <div className="flex items-center gap-1 text-sm text-slate-600">
          <span>Conçu & développé avec soin</span>
          <ChevronRight size={12} />
          <span className="text-cyan-700">React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
