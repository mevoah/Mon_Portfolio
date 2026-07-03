import { useInView } from '../hooks/useInView';

export default function AboutPage() {
  const { ref, inView } = useInView();

  const stats = [
    { value: '5+', label: 'Années d\'expérience' },
    { value: '50+', label: 'Projets réalisés' },
    { value: '30+', label: 'Clients satisfaits' },
    { value: '∞', label: 'Cafés consommés' },
  ];

  return (
    <section id="about" className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-slate-950 text-white min-h-screen relative overflow-hidden">
      {/* Cercles décoratifs discrets en arrière-plan */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-600/10 blur-3xl rounded-full" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-pink-600/10 blur-3xl rounded-full" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-6xl transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* En-tête de page */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs text-slate-300 font-medium shadow-lg mb-4">
            À propos
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight">
            Mon <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">histoire</span>
          </h2>
        </div>

        {/* Grille photo + texte */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Colonne de gauche : photo de profil */}
          <div className="flex justify-center w-full">
            <div className="relative group max-w-sm w-full">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt="Photo de profil"
                  className="w-full h-auto object-cover max-h-[400px] block transition-transform duration-500 group-hover:scale-[1.01]"
                  onError={(event) => {
                    event.currentTarget.src = '/profile-placeholder.svg';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Colonne de droite : texte et statistiques */}
          <div className="space-y-6">
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              Passionné par le développement web depuis plus de 5 ans, je crée des 
              applications et sites web qui allient <strong className="text-white font-semibold">performance</strong>, 
              <strong className="text-white font-semibold">esthétique</strong> et{' '}
              <strong className="text-white font-semibold">expérience utilisateur</strong>.
            </p>
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              Mon approche ? Un mélange de rigueur technique et de sensibilité créative. 
              Chaque projet est une opportunité de repousser les limites du possible tout en 
              gardant une interface simple et <span className="text-white font-medium">intuitive</span>.
            </p>
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              Quand je ne code pas, vous me trouverez probablement en train de découvrir de nouveaux 
              outils, de lire sur le design, ou de boire un bon café ☕.
            </p>

            {/* Grille de statistiques */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-lg transition-all hover:border-slate-700 hover:scale-[1.02]"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <p className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}