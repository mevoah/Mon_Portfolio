import { useState } from 'react';
import { Code2, Clock, Trophy, Target, Zap, TrendingUp, Calendar, Award, Star } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: string;
  color?: string;
  bgColor: string;
}

function StatCard({ icon, label, value, change, color, bgColor }: StatCardProps) {
  return (
    <div className="group rounded-xl border border-[#313244] bg-[#181825]/50 p-5 backdrop-blur transition-all hover:border-[#45475a] hover:shadow-xl hover:shadow-black/10 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div className={`rounded-lg ${bgColor} p-2.5`}>
          {icon}
        </div>
        {change && (
          <span className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${color || ''}`}>
            <TrendingUp size={12} />
            {change}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-[#cdd6f4]">{value}</p>
        <p className="text-sm text-[#6c7086]">{label}</p>
      </div>
    </div>
  );
}

function WeeklyChart() {
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const hours = [3.5, 5, 2.5, 6, 4.5, 1, 2];
  const maxHours = Math.max(...hours);

  return (
    <div className="rounded-xl border border-[#313244] bg-[#181825]/50 p-5 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#cdd6f4]">Heures de code cette semaine</h3>
        <Calendar size={16} className="text-[#6c7086]" />
      </div>
      <div className="flex items-end justify-between gap-2 h-40">
        {days.map((day, i) => (
          <div key={day} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-full w-full items-end justify-center">
              <div
                className="w-full max-w-[32px] rounded-t-md bg-gradient-to-t from-[#89b4fa]/80 to-[#cba6f7]/80 transition-all duration-700 hover:from-[#89b4fa] hover:to-[#cba6f7]"
                style={{ height: `${(hours[i] / maxHours) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-[#6c7086]">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-[#6c7086]">
        <span>Total: {hours.reduce((a, b) => a + b, 0).toFixed(1)}h</span>
        <span>Moy: {(hours.reduce((a, b) => a + b, 0) / 7).toFixed(1)}h/jour</span>
      </div>
    </div>
  );
}

function Achievements() {
  const achievements = [
    { icon: <Zap size={20} />, title: 'Premier commit', desc: 'Premier fichier créé', unlocked: true, color: 'text-[#f9e2af]' },
    { icon: <Clock size={20} />, title: 'Codeur nocturne', desc: 'Coder après minuit', unlocked: true, color: 'text-[#cba6f7]' },
    { icon: <Target size={20} />, title: '10 tâches terminées', desc: 'Productivité maximale', unlocked: false, color: 'text-[#a6e3a1]' },
    { icon: <Award size={20} />, title: 'Pomodoro Master', desc: '10 sessions focus', unlocked: false, color: 'text-[#89b4fa]' },
    { icon: <Star size={20} />, title: 'Full Stack', desc: '5 langages utilisés', unlocked: false, color: 'text-[#fab387]' },
    { icon: <Trophy size={20} />, title: 'Legendaire', desc: '100h de code', unlocked: false, color: 'text-[#f38ba8]' },
  ];

  return (
    <div className="rounded-xl border border-[#313244] bg-[#181825]/50 p-5 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#cdd6f4]">Succès</h3>
        <span className="text-xs text-[#6c7086]">2/6 débloqués</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((a, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 rounded-lg p-3 transition-all ${
              a.unlocked
                ? 'bg-[#1e1e2e] border border-[#313244]'
                : 'bg-[#181825] border border-[#313244]/30 opacity-50'
            }`}
          >
            <div className={`${a.color} ${a.unlocked ? 'animate-float' : 'grayscale'}`}>
              {a.icon}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#cdd6f4] truncate">{a.title}</p>
              <p className="text-[10px] text-[#6c7086] truncate">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LanguageBreakdown() {
  const languages = [
    { name: 'TypeScript', percentage: 45, color: 'bg-[#89b4fa]' },
    { name: 'CSS / Tailwind', percentage: 25, color: 'bg-[#94e2d5]' },
    { name: 'HTML', percentage: 15, color: 'bg-[#f9e2af]' },
    { name: 'JavaScript', percentage: 10, color: 'bg-[#fab387]' },
    { name: 'Autres', percentage: 5, color: 'bg-[#cba6f7]' },
  ];

  return (
    <div className="rounded-xl border border-[#313244] bg-[#181825]/50 p-5 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#cdd6f4]">Langages utilisés</h3>
        <Code2 size={16} className="text-[#6c7086]" />
      </div>
      <div className="space-y-3">
        {languages.map(lang => (
          <div key={lang.name}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-[#a6adc8]">{lang.name}</span>
              <span className="font-medium text-[#6c7086]">{lang.percentage}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#313244]">
              <div
                className={`h-full rounded-full ${lang.color} transition-all duration-1000`}
                style={{ width: `${lang.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [streak] = useState(7);

  return (
    <div className="flex h-full flex-col bg-[#1e1e2e] animate-slide-in">
      {/* Header */}
      <div className="border-b border-[#313244] bg-[#181825] px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#cdd6f4]">Tableau de Bord</h2>
            <p className="text-sm text-[#6c7086]">Vue d'ensemble de votre productivité</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[#313244] px-4 py-2">
            <span className="text-lg">🔥</span>
            <div>
              <p className="text-sm font-bold text-[#fab387]">{streak} jours</p>
              <p className="text-[10px] text-[#6c7086]">Streak actuel</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 lg:p-6">
        {/* Stat cards */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            icon={<Code2 size={18} className="text-[#89b4fa]" />}
            label="Lignes de code"
            value="2,847"
            change="+12%"
            color="text-[#a6e3a1] bg-[#a6e3a1]/10"
            bgColor="bg-[#89b4fa]/10"
          />
          <StatCard
            icon={<Clock size={18} className="text-[#a6e3a1]" />}
            label="Heures de focus"
            value="24.5h"
            change="+8%"
            color="text-[#a6e3a1] bg-[#a6e3a1]/10"
            bgColor="bg-[#a6e3a1]/10"
          />
          <StatCard
            icon={<Target size={18} className="text-[#f9e2af]" />}
            label="Tâches terminées"
            value="42"
            change="+18%"
            color="text-[#a6e3a1] bg-[#a6e3a1]/10"
            bgColor="bg-[#f9e2af]/10"
          />
          <StatCard
            icon={<Trophy size={18} className="text-[#cba6f7]" />}
            label="Succès débloqués"
            value="2/6"
            bgColor="bg-[#cba6f7]/10"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <WeeklyChart />
          <LanguageBreakdown />
        </div>

        {/* Achievements */}
        <div className="mt-4">
          <Achievements />
        </div>
      </div>
    </div>
  );
}
