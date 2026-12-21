/**
 * ============================================================
 * COMPOSANT TÉMOIGNAGES — Testimonials
 * ============================================================
 * Affiche une grille de témoignages clients.
 * Utilisé sur la page d'accueil pour donner confiance.
 * ============================================================
 */

import { useInView } from '../hooks/useInView';

export default function Testimonials() {
  const { ref, inView } = useInView();

  // Liste des témoignages (à personnaliser)
  const testimonials = [
    {
      text: "Eric Mevoah a su transformer notre vision en une réalité digitale magnifique. Son attention aux détails est remarquable.",
      author: "Marc Nganomo",
      role: "AOA, Administratuer Reseau",
      emoji: "👩‍💼",
    },
    {
      text: "Un développeur exceptionnel qui comprend vraiment les enjeux métier. Le résultat a dépassé nos attentes.",
      author: "Nkoa Dominique",
      role: "Chef de la cellule informatique AO Cameroun",
      emoji: "👨‍💻",
    },
    {
      text: "Collaboration fluide et résultat impeccable. Je recommande vivement pour tout projet web exigeant.",
      author: "Valère Atangana",
      role: "Analyste Programmeur",
      emoji: "👩‍🎨",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-slate-50">
      <div ref={ref} className={`mx-auto max-w-6xl transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* En-tête */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-cyan-500/10 border border-cyan-500/30 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-cyan-700 mb-4">
            Témoignages
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950">
            Ils m'ont fait <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">confiance</span>
          </h2>
        </div>

        {/* Grille des témoignages */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="rounded-3xl bg-white border border-slate-200 p-6 lg:p-8 shadow-md shadow-slate-200/70 card-hover soft-transition relative"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Gros guillemet décoratif */}
              <div className="absolute top-6 right-8 text-5xl text-cyan-500/30 font-serif leading-none">"</div>
              
              <div className="relative">
                <p className="text-slate-800 leading-relaxed text-sm mb-6 italic">
                  {t.text}
                </p>
                {/* Auteur du témoignage */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600/40 to-cyan-500/40 flex items-center justify-center text-lg">
                    {t.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-950">{t.author}</p>
                    <p className="text-xs text-slate-600">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
