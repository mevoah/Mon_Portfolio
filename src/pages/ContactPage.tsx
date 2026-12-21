import { useState } from 'react';
import { useInView } from '../hooks/useInView';
// Ajout de l'icône Phone pour la section téléphone
import { Mail, MapPin, ExternalLink, Send, Heart, Phone } from 'lucide-react';

export default function ContactPage() {
  const { ref, inView } = useInView();
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
  };

  // Tableau propre avec votre véritable lien LinkedIn
  const socialLinks = [
    { icon: <ExternalLink size={18} />, label: 'GitHub', href: '#' },
    { icon: <ExternalLink size={18} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-nkoa-mevoah-b492383a6' },
    { icon: <ExternalLink size={18} />, label: 'Site web', href: '#' },
  ];

  return (
    <section id="contact" className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-white text-slate-950 min-h-screen relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 blur-3xl rounded-full" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-cyan-600/10 blur-3xl rounded-full" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-4xl transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* En-tête de page */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-white border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-800 shadow-md shadow-slate-200/80 mb-4">
            Contact
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight">
            Travaillons <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">ensemble</span>
          </h2>
          <p className="mt-4 text-slate-800 max-w-xl mx-auto">
            Vous avez un projet en tête ? N'hésitez pas à me contacter. Je serai ravi d'en discuter avec vous.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {/* Colonne de gauche : informations de contact */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Carte email */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xl shadow-slate-200/70 transition-all hover:border-slate-300">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-blue-600">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-600">Email</p>
                  <p className="text-sm font-medium text-slate-950">nkoa_mevoah@outlook.com</p>
                </div>
              </div>
            </div>

            {/* Carte : Téléphones */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xl shadow-slate-200/70 transition-all hover:border-slate-300">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-cyan-600 mt-0.5">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Téléphone</p>
                  <div className="space-y-1 text-sm font-medium text-slate-950">
                    <p className="hover:text-blue-600 transition-colors">698 55 37 50</p>
                    <p className="hover:text-blue-600 transition-colors">651 14 91 08</p>
                    <p className="hover:text-blue-600 transition-colors">622 54 86 59</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte localisation */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xl shadow-slate-200/70 transition-all hover:border-slate-300">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-cyan-600">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-600">Localisation</p>
                  <p className="text-sm font-medium text-slate-950">Yaoundé, Cameroun</p>
                </div>
              </div>
            </div>

            {/* Liens sociaux corrigés */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white border border-slate-200 p-3 text-slate-800 hover:text-slate-950 hover:border-slate-300 transition-all hover:-translate-y-1 shadow-md shadow-slate-200/80"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Colonne de droite : formulaire de contact */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5 ml-1">Nom</label>
                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5 ml-1">Email</label>
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="w-full rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5 ml-1">Sujet</label>
              <input
                type="text"
                placeholder="De quoi souhaitez-vous parler ?"
                className="w-full rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 outline-none transition-all focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5 ml-1">Message</label>
              <textarea
                rows={5}
                placeholder="Décrivez votre projet ou votre idée..."
                className="w-full rounded-2xl bg-white border border-slate-200 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 outline-none resize-none transition-all focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner"
                required
              />
            </div>

            <button
              type="submit"
              disabled={formSent}
              className={`w-full rounded-2xl px-8 py-3.5 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                formSent
                  ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-600'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-slate-200/80 hover:opacity-90 hover:scale-[1.02]'
              }`}
            >
              {formSent ? (
                <>
                  <Heart size={16} className="fill-emerald-500 text-emerald-600" />
                  Message envoyé !
                </>
              ) : (
                <>
                  <Send size={16} />
                  Envoyer le message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}