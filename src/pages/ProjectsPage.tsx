import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { ExternalLink } from 'lucide-react';

export default function ProjectsPage() {
  const { ref, inView } = useInView();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const projects = [
    { id: '1', title: 'E-Commerce Élégant', description: 'Plateforme de vente en ligne avec design minimaliste, panier intelligent et paiement sécurisé.', tags: ['React', 'Node.js', 'Stripe'], emoji: '🛍️', link: '#' },
    { id: '2', title: 'Dashboard Analytics', description: 'Tableau de bord interactif avec visualisation de données en temps réel et rapports automatisés.', tags: ['Next.js', 'D3.js', 'PostgreSQL'], emoji: '📊', link: '#' },
    { id: '3', title: 'App Mobile Fitness', description: 'Application de suivi d\'entraînement avec programmes personnalisés et statistiques détaillées.', tags: ['React Native', 'Firebase', 'AI'], emoji: '🏋️', link: '#' },
    { id: '4', title: 'Portfolio Photographe', description: 'Site vitrine pour photographe avec galerie immersive et animations fluides.', tags: ['Vue.js', 'GSAP', 'Sanity CMS'], emoji: '📸', link: '#' },
    { id: '5', title: 'SaaS de Gestion', description: 'Outil de gestion de projet collaboratif avec timeline, kanban et rapports d\'avancement.', tags: ['TypeScript', 'Prisma', 'WebSocket'], emoji: '🗂️', link: '#' },
    { id: '6', title: 'Blog Tech', description: 'Plateforme de blog avec système de commentaires, newsletter et optimisation SEO.', tags: ['Astro', 'MDX', 'Tailwind'], emoji: '✍️', link: '#' },
  ];

  return (
    <section id="projects" className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-white text-slate-950 min-h-screen relative overflow-hidden">
      <div className="absolute top-40 left-10 w-72 h-72 bg-blue-600/10 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-600/10 blur-3xl rounded-full" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-6xl transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* En-tête de page */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-1.5 text-xs text-slate-800 font-medium shadow-md shadow-slate-200/80 mb-4">
            Projets
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight">
            Mes <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">réalisations</span>
          </h2>
          <p className="mt-4 text-slate-800 max-w-xl mx-auto">
            Une sélection de projets qui reflètent ma passion pour le développement web et le design.
          </p>
        </div>

        {/* Grille des cartes projet */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/70 transition-all hover:border-slate-300 hover:scale-[1.02]"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Visuel du projet */}
              <div className="relative h-48 bg-slate-50 border-b border-slate-200 flex items-center justify-center overflow-hidden">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 blur opacity-50" />
                <span className={`relative z-10 text-6xl transition-transform duration-300 ${hoveredId === project.id ? 'scale-110 rotate-6' : ''}`}>
                  {project.emoji}
                </span>
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 flex items-center gap-2 text-sm font-medium text-white shadow-md shadow-slate-200/80">
                    Voir le projet <ExternalLink size={14} />
                  </div>
                </div>
              </div>

              {/* Informations du projet */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-600 transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                {/* Tags des technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-xs font-medium text-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}