/**
 * ============================================================
 * NAVBAR — Barre de navigation principale
 * ============================================================
 * Affiche le logo à gauche et les liens des pages à droite.
 * Sur mobile, le menu devient un menu dépliant (hamburger).
 * Change d'apparence quand l'utilisateur fait défiler la page.
 * Utilise <Link> de react-router-dom pour naviguer sans rechargement.
 * ============================================================
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  // Indique si l'utilisateur a scrollé de plus de 50px
  const [scrolled, setScrolled] = useState(false);

  // Indique si le menu mobile est ouvert
  const [mobileOpen, setMobileOpen] = useState(false);

  // Récupère la page active pour mettre en surbrillance le lien
  const location = useLocation();

  /**
   * Écoute le défilement de la fenêtre.
   * Active le style "glass" de la navbar dès qu'on scroll.
   */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /**
   * Liste des liens du menu.
   * Chaque objet contient le label affiché et le chemin de la page.
   */
  const links = [
    { label: 'Accueil', path: '/' },
    { label: 'À propos', path: '/about' },
    { label: 'Compétences', path: '/skills' },
    { label: 'Projets', path: '/projects' },
    { label: 'Tableau des Tâches', path: '/taskboard' }, // <-- Ajout de la route ici !
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'nav-blur bg-white/90 shadow-sm shadow-slate-200 border-b border-slate-200'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo cliquable : retour à l'accueil */}
          <Link to="/" className="flex items-center gap-2 group">
            <Logo variant="compact" tone="light" className="h-10 w-auto transition-transform duration-500 group-hover:scale-105" />
          </Link>

          {/* Liens desktop */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm soft-transition ${
                  location.pathname === link.path
                    ? 'bg-slate-100 text-slate-950 font-medium'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2 text-sm font-medium text-white soft-transition hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105"
            >
              Me contacter
            </Link>
          </div>

          {/* Bouton hamburger pour mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden rounded-full p-2 text-slate-700 hover:bg-slate-100 soft-transition"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu mobile dépliant */}
      {mobileOpen && (
        <div className="md:hidden nav-blur bg-white/95 border-b border-slate-200 animate-fade-up">
          <div className="px-6 py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm soft-transition ${
                  location.pathname === link.path
                    ? 'bg-slate-100 text-slate-950 font-medium'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}