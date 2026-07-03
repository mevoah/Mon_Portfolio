import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Trophy } from 'lucide-react';

type Mode = 'work' | 'shortBreak' | 'longBreak';

interface ModeConfig {
  label: string;
  duration: number;
  icon: React.ReactNode;
  color: string;
  bgGradient: string;
  ringColor: string;
}

const modeConfig: Record<Mode, ModeConfig> = {
  work: {
    label: 'Concentration',
    duration: 25 * 60,
    icon: <Brain size={20} />,
    color: 'text-[#89b4fa]',
    bgGradient: 'from-[#1e3a5f] to-[#1e1e2e]',
    ringColor: '#89b4fa'
  },
  shortBreak: {
    label: 'Pause courte',
    duration: 5 * 60,
    icon: <Coffee size={20} />,
    color: 'text-[#a6e3a1]',
    bgGradient: 'from-[#1a3a2a] to-[#1e1e2e]',
    ringColor: '#a6e3a1'
  },
  longBreak: {
    label: 'Pause longue',
    duration: 15 * 60,
    icon: <Trophy size={20} />,
    color: 'text-[#cba6f7]',
    bgGradient: 'from-[#2a1a3a] to-[#1e1e2e]',
    ringColor: '#cba6f7'
  }
};

export default function PomodoroTimer() {
  const [mode, setMode] = useState<Mode>('work');
  const [timeLeft, setTimeLeft] = useState(modeConfig.work.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [totalFocusTime, setTotalFocusTime] = useState(0);
  const [history, setHistory] = useState<{ mode: Mode; duration: number; time: Date }[]>([]);

  const currentConfig = modeConfig[mode];

  const reset = useCallback(() => {
    setTimeLeft(modeConfig[mode].duration);
    setIsRunning(false);
  }, [mode]);

  const switchMode = useCallback((newMode: Mode) => {
    setMode(newMode);
    setTimeLeft(modeConfig[newMode].duration);
    setIsRunning(false);
  }, []);

  const completeSession = useCallback(() => {
    if (mode === 'work') {
      setSessions(s => s + 1);
      setTotalFocusTime(t => t + modeConfig.work.duration);
      setHistory(h => [...h, { mode: 'work', duration: modeConfig.work.duration, time: new Date() }]);
      
      if ((sessions + 1) % 4 === 0) {
        switchMode('longBreak');
      } else {
        switchMode('shortBreak');
      }
    } else {
      switchMode('work');
    }
  }, [mode, sessions, switchMode]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          completeSession();
          return modeConfig[mode].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, completeSession, mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((modeConfig[mode].duration - timeLeft) / modeConfig[mode].duration) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const formatTotalTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}min`;
    return `${mins}min`;
  };

  return (
    <div className={`flex h-full flex-col bg-gradient-to-br ${currentConfig.bgGradient} animate-slide-in`}>
      {/* Header */}
      <div className="border-b border-[#313244] px-6 py-4">
        <h2 className="text-lg font-semibold text-[#cdd6f4]">Timer Pomodoro</h2>
        <p className="text-sm text-[#6c7086]">Restez concentré, prenez des pauses</p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
        {/* Mode selector */}
        <div className="flex gap-2 rounded-xl bg-[#181825]/80 p-1.5 backdrop-blur">
          {(Object.keys(modeConfig) as Mode[]).map(m => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                mode === m
                  ? 'bg-[#313244] text-[#cdd6f4] shadow-lg'
                  : 'text-[#6c7086] hover:text-[#a6adc8] hover:bg-[#1e1e2e]'
              }`}
            >
              {modeConfig[m].icon}
              <span className="hidden sm:inline">{modeConfig[m].label}</span>
            </button>
          ))}
        </div>

        {/* Timer circle */}
        <div className="relative">
          <svg width="280" height="280" className="-rotate-90">
            <circle
              cx="140"
              cy="140"
              r={radius}
              fill="none"
              stroke="#313244"
              strokeWidth="6"
            />
            <circle
              cx="140"
              cy="140"
              r={radius}
              fill="none"
              stroke={currentConfig.ringColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-6xl font-bold tracking-tight ${currentConfig.color} tabular-nums`}>
              {formatTime(timeLeft)}
            </span>
            <span className="mt-2 text-sm font-medium text-[#6c7086]">
              {currentConfig.label}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={reset}
            className="rounded-xl bg-[#313244] p-3 text-[#a6adc8] transition-all hover:bg-[#45475a] hover:text-[#cdd6f4]"
          >
            <RotateCcw size={20} />
          </button>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex items-center gap-2 rounded-xl px-8 py-3 text-lg font-semibold text-[#1e1e2e] shadow-lg transition-all ${
              isRunning
                ? 'bg-[#f38ba8] hover:bg-[#eba0a7] shadow-[#f38ba8]/20'
                : 'bg-gradient-to-r from-[#a6e3a1] to-[#94e2d5] hover:shadow-xl hover:shadow-[#a6e3a1]/30'
            }`}
          >
            {isRunning ? <Pause size={22} /> : <Play size={22} />}
            {isRunning ? 'Pause' : 'Démarrer'}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#181825]/80 px-4 py-3 text-center backdrop-blur">
            <p className="text-2xl font-bold text-[#a6e3a1]">{sessions}</p>
            <p className="text-xs text-[#6c7086]">Sessions</p>
          </div>
          <div className="rounded-xl bg-[#181825]/80 px-4 py-3 text-center backdrop-blur">
            <p className="text-2xl font-bold text-[#89b4fa]">{formatTotalTime(totalFocusTime)}</p>
            <p className="text-xs text-[#6c7086]">Focus total</p>
          </div>
          <div className="rounded-xl bg-[#181825]/80 px-4 py-3 text-center backdrop-blur">
            <p className="text-2xl font-bold text-[#cba6f7]">{history.length}</p>
            <p className="text-xs text-[#6c7086]">Terminées</p>
          </div>
        </div>
      </div>
    </div>
  );
}
