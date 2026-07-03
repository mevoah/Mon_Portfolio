import { useInView } from '../hooks/useInView';
import { Palette, Code2, Rocket } from 'lucide-react';

export default function SkillsPage() {
  const { ref, inView } = useInView();

  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Palette size={20} className="text-purple-400" />,
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Vue.js', level: 75 },
      ]
    },
    {
      title: 'Backend',
      icon: <Code2 size={20} className="text-pink-400" />,
      skills: [
        { name: 'Node.js / Express', level: 88 },
        { name: 'Python / Django', level: 80 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'APIs REST & GraphQL', level: 90 },
      ]
    },
    {
      title: 'Outils & Méthodes',
      icon: <Rocket size={20} className="text-purple-400" />,
      skills: [
        { name: 'Git / GitHub', level: 92 },
        { name: 'Docker', level: 78 },
        { name: 'Figma / Design', level: 85 },
        { name: 'CI/CD & Testing', level: 80 },
      ]
    },
  ];

  return (
    <section id="skills" className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-slate-950 text-white min-h-screen relative overflow-hidden">
      <div className="absolute top-20 right-5 w-80 h-80 bg-purple-600/10 blur-3xl rounded-full" />
      <div className="absolute bottom-20 left-5 w-72 h-72 bg-pink-600/10 blur-3xl rounded-full" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-6xl transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* En-tête de page */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-medium text-slate-300 shadow-lg mb-4">
            Compétences
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight">
            Ce que je <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">maîtrise</span>
          </h2>
        </div>

        {/* Grille des catégories de compétences */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 lg:p-8 shadow-2xl transition-all hover:border-slate-700 hover:-translate-y-1"
              style={{ transitionDelay: `${catIndex * 100}ms` }}
            >
              {/* Icône + titre de la catégorie */}
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 shadow-lg">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              {/* Liste des compétences */}
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                      <span className="text-xs text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{
                          width: inView ? `${skill.level}%` : '0%',
                          transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
                          transitionDelay: `${(catIndex * 4 + skillIndex) * 100}ms`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}