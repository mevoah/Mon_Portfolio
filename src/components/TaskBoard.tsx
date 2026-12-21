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
  // ---------- Terminé ----------
  {
    id: '1',
    title: 'Site Fellowship AO Alliance',
    description: 'Création du site Fellowship AO Alliance sur Joomla',
    status: 'done',
    priority: 'high',
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'Site Online AO Alliance',
    description: 'Création du site Online AO Alliance sur Joomla',
    status: 'done',
    priority: 'high',
    createdAt: new Date()
  },
  {
    id: '3',
    title: 'Vidéosurveillance tri-objectif',
    description: 'Installation de caméras de vidéosurveillance tri-objectif',
    status: 'done',
    priority: 'medium',
    createdAt: new Date()
  },
  {
    id: '4',
    title: 'Analyse de données avec GA4',
    description: 'Analyse de données avec Google Analytics 4 (GA4)',
    status: 'done',
    priority: 'medium',
    createdAt: new Date()
  },
  // ---------- En cours ----------
  {
    id: '5',
    title: 'Site AO Cameroun',
    description: 'Site en cours de réalisation pour AO Cameroun',
    status: 'in-progress',
    priority: 'high',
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
    high: 'bg-red-500/15 text-red-700 border-red-500/30',
    medium: 'bg-amber-500/20 text-amber-700 border-amber-500/40',
    low: 'bg-cyan-500/15 text-cyan-700 border-cyan-500/30'
  };

  const priorityLabels = {
    high: 'Haute',
    medium: 'Moyenne',
    low: 'Basse'
  };

  return (
    <div className="flex flex-col rounded-xl bg-slate-50">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-200 hover:text-cyan-700"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-2 p-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="group rounded-lg border border-slate-200 bg-white p-3 transition-all hover:border-slate-300 hover:shadow-md hover:shadow-slate-300/50"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <GripVertical size={14} className="mt-1 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <h4 className="text-sm font-medium text-slate-950">{task.title}</h4>
              </div>
              <button
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-600 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>

            {task.description && (
              <p className="mb-2 text-xs text-slate-600">{task.description}</p>
            )}

            <div className="flex items-center justify-between">
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${priorityColors[task.priority]}`}>
                {priorityLabels[task.priority]}
              </span>

              <div className="flex items-center gap-1">
                {task.status !== 'todo' && (
                  <button
                    onClick={() => onStatusChange(task.id, task.status === 'done' ? 'in-progress' : 'todo')}
                    className="rounded p-1 text-slate-600 hover:text-blue-600 transition-colors"
                    title="Déplacer en arrière"
                  >
                    ←
                  </button>
                )}
                {task.status !== 'done' && (
                  <button
                    onClick={() => onStatusChange(task.id, task.status === 'todo' ? 'in-progress' : 'done')}
                    className="rounded p-1 text-slate-600 hover:text-cyan-700 transition-colors"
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
          <div className="rounded-lg border border-slate-300 bg-white p-3 animate-fade-in">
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
              className="w-full rounded bg-slate-200 px-3 py-2 text-sm text-slate-950 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/50"
              autoFocus
            />
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => { if (newTaskTitle.trim()) { onAdd('todo'); setNewTaskTitle(''); setIsAdding(false); } }}
                className="rounded bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-cyan-700"
              >
                Ajouter
              </button>
              <button
                onClick={() => { setIsAdding(false); setNewTaskTitle(''); }}
                className="rounded bg-slate-200 px-3 py-1.5 text-xs text-slate-950 transition-colors hover:bg-slate-300"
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
    <div className="flex min-h-screen flex-col bg-white pt-16 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Tableau des Tâches</h2>
          <p className="text-sm text-slate-600">{doneTasks}/{totalTasks} terminées • {progressPercent}% complété</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-2 w-32 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-medium text-cyan-700">{progressPercent}%</span>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-3">
          <TaskColumn
            title="À faire"
            icon={<Circle size={16} className="text-blue-600" />}
            tasks={tasks.filter(t => t.status === 'todo')}
            status="todo"
            color="bg-blue-500/15 text-blue-700"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
          <TaskColumn
            title="En cours"
            icon={<Clock size={16} className="text-amber-600" />}
            tasks={tasks.filter(t => t.status === 'in-progress')}
            status="in-progress"
            color="bg-amber-500/20 text-amber-700"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
          <TaskColumn
            title="Terminé"
            icon={<CheckCircle2 size={16} className="text-cyan-700" />}
            tasks={tasks.filter(t => t.status === 'done')}
            status="done"
            color="bg-cyan-500/15 text-cyan-700"
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onAdd={handleAddTask}
          />
        </div>
      </div>
    </div>
  );
}