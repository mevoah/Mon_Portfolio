import { useState } from 'react';
import { Plus, Trash2, GripVertical, CheckCircle2, Circle, Clock } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Configurer le projet React',
    description: 'Initialiser Vite + Tailwind CSS',
    status: 'done',
    priority: 'high',
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'Créer le composant éditeur',
    description: 'Éditeur de code avec coloration syntaxique',
    status: 'done',
    priority: 'high',
    createdAt: new Date()
  },
  {
    id: '3',
    title: 'Implémenter le timer Pomodoro',
    description: 'Timer 25/5 min avec notifications',
    status: 'in-progress',
    priority: 'medium',
    createdAt: new Date()
  },
  {
    id: '4',
    title: 'Ajouter les statistiques',
    description: 'Dashboard avec métriques de productivité',
    status: 'todo',
    priority: 'medium',
    createdAt: new Date()
  },
  {
    id: '5',
    title: 'Tests unitaires',
    description: 'Écrire des tests pour les composants',
    status: 'todo',
    priority: 'low',
    createdAt: new Date()
  },
  {
    id: '6',
    title: 'Déploiement',
    description: 'Configurer le pipeline CI/CD',
    status: 'todo',
    priority: 'low',
    createdAt: new Date()
  }
];

interface TaskColumnProps {
  title: string;
  icon: React.ReactNode;
  tasks: Task[];
  status: Task['status'];
  color: string;
  onStatusChange: (id: string, status: Task['status']) => void;
  onDelete: (id: string) => void;
  onAdd: (status: Task['status']) => void;
}

function TaskColumn({ title, icon, tasks, color, onStatusChange, onDelete, onAdd }: TaskColumnProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const priorityColors = {
    high: 'bg-[#f38ba8]/20 text-[#f38ba8] border-[#f38ba8]/30',
    medium: 'bg-[#fab387]/20 text-[#fab387] border-[#fab387]/30',
    low: 'bg-[#94e2d5]/20 text-[#94e2d5] border-[#94e2d5]/30'
  };

  const priorityLabels = {
    high: 'Haute',
    medium: 'Moyenne',
    low: 'Basse'
  };

  return (
    <div className="flex flex-col rounded-xl bg-[#181825]/50 backdrop-blur">
      <div className="flex items-center justify-between border-b border-[#313244] px-4 py-3">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-sm font-semibold text-[#cdd6f4]">{title}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="rounded-lg p-1.5 text-[#6c7086] transition-colors hover:bg-[#313244] hover:text-[#a6e3a1]"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-2 p-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="group rounded-lg border border-[#313244] bg-[#1e1e2e] p-3 transition-all hover:border-[#45475a] hover:shadow-lg hover:shadow-black/10"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <GripVertical size={14} className="mt-1 text-[#45475a] opacity-0 group-hover:opacity-100 transition-opacity" />
                <h4 className="text-sm font-medium text-[#cdd6f4]">{task.title}</h4>
              </div>
              <button
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-100 text-[#6c7086] hover:text-[#f38ba8] transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>

            {task.description && (
              <p className="mb-2 text-xs text-[#6c7086]">{task.description}</p>
            )}

            <div className="flex items-center justify-between">
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${priorityColors[task.priority]}`}>
                {priorityLabels[task.priority]}
              </span>

              <div className="flex items-center gap-1">
                {task.status !== 'todo' && (
                  <button
                    onClick={() => onStatusChange(task.id, task.status === 'done' ? 'in-progress' : 'todo')}
                    className="rounded p-1 text-[#6c7086] hover:text-[#89b4fa] transition-colors"
                    title="Déplacer en arrière"
                  >
                    ←
                  </button>
                )}
                {task.status !== 'done' && (
                  <button
                    onClick={() => onStatusChange(task.id, task.status === 'todo' ? 'in-progress' : 'done')}
                    className="rounded p-1 text-[#6c7086] hover:text-[#a6e3a1] transition-colors"
                    title="Déplacer en avant"
                  >
                    →
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {isAdding && (
          // CORRECTION : Remise en place d'un conteneur simple et léger (au lieu de min-h-screen)
          <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-3 animate-fade-in">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newTaskTitle.trim()) {
                  onAdd('todo');
                  setNewTaskTitle('');
                  setIsAdding(false);
                }
                if (e.key === 'Escape') {
                  setIsAdding(false);
                  setNewTaskTitle('');
                }
              }}
              placeholder="Titre de la tâche..."
              className="w-full rounded bg-[#313244] px-3 py-2 text-sm text-[#cdd6f4] placeholder-[#6c7086] outline-none focus:ring-2 focus:ring-[#89b4fa]/50"
              autoFocus
            />
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => { if (newTaskTitle.trim()) { onAdd('todo'); setNewTaskTitle(''); setIsAdding(false); } }}
                className="rounded bg-[#a6e3a1] px-3 py-1.5 text-xs font-medium text-[#1e1e2e] transition-colors hover:bg-[#94e2d5]"
              >
                Ajouter
              </button>
              <button
                onClick={() => { setIsAdding(false); setNewTaskTitle(''); }}
                className="rounded bg-[#313244] px-3 py-1.5 text-xs text-[#cdd6f4] transition-colors hover:bg-[#45475a]"
              >
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleStatusChange = (id: string, status: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleAddTask = (status: Task['status']) => {
    const title = prompt("Titre de la tâche ?");
    if (!title) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title,
      description: '',
      status: status,
      priority: 'medium',
      createdAt: new Date()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    // CORRECTION : C'est ICI qu'on applique le min-h-screen et l'animation valide (animate-fade-in)
    <div className="flex min-h-screen flex-col bg-[#1e1e2e] animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#313244] bg-[#181825] px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-[#cdd6f4]">Tableau des Tâches</h2>
          <p className="text-sm text-[#6c7086]">{doneTasks}/{totalTasks} terminées • {progressPercent}% complété</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-2 w-32 overflow-hidden rounded-full bg-[#313244]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#a6e3a1] to-[#94e2d5] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-medium text-[#a6e3a1]">{progressPercent}%</span>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-3">
          <TaskColumn
            title="À faire"
            icon={<Circle size={16} className="text-[#89b4fa]" />}
            tasks={tasks.filter(t => t.status === 'todo')}
            status="todo"
            color="bg-[#89b4fa]/20 text-[#89b4fa]"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
          <TaskColumn
            title="En cours"
            icon={<Clock size={16} className="text-[#fab387]" />}
            tasks={tasks.filter(t => t.status === 'in-progress')}
            status="in-progress"
            color="bg-[#fab387]/20 text-[#fab387]"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
          <TaskColumn
            title="Terminé"
            icon={<CheckCircle2 size={16} className="text-[#a6e3a1]" />}
            tasks={tasks.filter(t => t.status === 'done')}
            status="done"
            color="bg-[#a6e3a1]/20 text-[#a6e3a1]"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
        </div>
      </div>
    </div>
  );
}