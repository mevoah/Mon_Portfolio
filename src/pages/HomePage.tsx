import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Send, Coffee, CheckSquare } from 'lucide-react'; // <-- Ajout de CheckSquare
import Testimonials from '../components/Testimonials';

export default function HomePage() {
  // Vos données structurées (SEO Google)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "NKOA MEVOAH Eric",
    "jobTitle": "Développeur Full-Stack & CMS",
    "url": window.location.origin,
    "sameAs": [
      "https://github.com/votre-profil",
      "https://www.linkedin.com/in/eric-nkoa-mevoah-b492383a6?utm_source=share_via&utm_content=profile"
    ]
  };

  return (
    <div className="bg-white text-slate-950 min-h-screen">
      {/* Injection sécurisée des données structurées pour les moteurs de recherche */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SECTION HERO PRINCIPALE */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 bg-white"
      >
        {/* Cercles décoratifs discrets en arrière-plan */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-600/10 blur-3xl rounded-full" />

        {/* CONTENEUR EN GRILLE : TEXTE À GAUCHE / IMAGE À DROITE */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* COLONNE GAUCHE : TEXTE ET ACTIONS */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Badge de disponibilité */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-1.5 shadow-md shadow-slate-200/80">
              <Coffee size={14} className="text-amber-500" />
              <span className="text-xs text-slate-800 font-medium">Disponible pour de nouveaux projets</span>
            </div>

            {/* Titre principal */}
            <h1 className="font-sans text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
              DELER <br />
              <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </h1>

            {/* Accroche */}
            <p className="text-lg text-slate-800 leading-relaxed">
              Développeur <span className="text-slate-950 font-medium">full-stack</span> passionné par la création d'expériences web géantes et intuitives. Mon portfolio vivant.
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start gap-3 pt-2">
              <Link
                to="/projects"
                className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 whitespace-nowrap px-5 py-3.5 text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.02] shadow-md shadow-slate-200/80"
              >
                Voir mes projets
                <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
              </Link>
              
              {/* BOUTON RECCOURCI : Accès direct au TaskBoard */}
              <Link
                to="/taskboard"
                className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 whitespace-nowrap px-5 py-3.5 text-sm font-medium text-slate-950 transition-all hover:bg-slate-100"
              >
                <CheckSquare size={14} className="text-blue-600" />
                Mon TaskBoard
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 whitespace-nowrap px-5 py-3.5 text-sm font-medium text-slate-950 transition-all hover:bg-slate-100"
              >
                <Send size={14} />
                Me contacter
              </Link>
            </div>
          </div>

          {/* COLONNE DROITE : L'IMAGE */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="relative group max-w-xl w-full">
              {/* Effet lumineux de dégradé derrière l'image */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-700 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
              
              {/* Conteneur de l'image */}
              <div className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl shadow-slate-200/70">
                <img 
                  src="/images/eric.png" 
                  alt="Développeur Eric au travail" 
                  className="w-full h-auto object-cover max-h-[700px] block transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* COMPOSANT DE TÉMOIGNAGES */}
      <div className="bg-white py-12 relative z-10">
        <Testimonials />
      </div>
    </div>
  );
}