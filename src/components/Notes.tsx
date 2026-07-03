import { useState } from 'react';
import { Plus, Trash2, Edit3, Save, X } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  createdAt: Date;
}

const noteColors = [
  { name: 'Bleu', value: 'from-[#89b4fa]/10 to-[#89b4fa]/5 border-[#89b4fa]/30' },
  { name: 'Vert', value: 'from-[#a6e3a1]/10 to-[#a6e3a1]/5 border-[#a6e3a1]/30' },
  { name: 'Rose', value: 'from-[#f38ba8]/10 to-[#f38ba8]/5 border-[#f38ba8]/30' },
  { name: 'Jaune', value: 'from-[#f9e2af]/10 to-[#f9e2af]/5 border-[#f9e2af]/30' },
  { name: 'Violet', value: 'from-[#cba6f7]/10 to-[#cba6f7]/5 border-[#cba6f7]/30' },
  { name: 'Orange', value: 'from-[#fab387]/10 to-[#fab387]/5 border-[#fab387]/30' },
];

const initialNotes: Note[] = [
  {
    id: '1',
    title: '💡 Idées de fonctionnalités',
    content: '- Ajouter un thème sombre/clair\n- Intégrer un terminal simulé\n- Exporter les notes en Markdown\n- Ajouter des raccourcis clavier',
    color: noteColors[0].value,
    createdAt: new Date()
  },
  {
    id: '2',
    title: '📝 Rappel',
    content: 'Penser à faire un commit avant de quitter !\n\nNe pas oublier de push sur main.',
    color: noteColors[3].value,
    createdAt: new Date()
  },
  {
    id: '3',
    title: '🔧 Snippets utiles',
    content: 'const debounce = (fn, ms) => {\n  let t;\n  return (...a) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...a), ms);\n  };\n};',
    color: noteColors[2].value,
    createdAt: new Date()
  }
];

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editColor, setEditColor] = useState(noteColors[0].value);

  const handleAddNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Nouvelle note',
      content: '',
      color: noteColors[Math.floor(Math.random() * noteColors.length)].value,
      createdAt: new Date()
    };
    setNotes(prev => [newNote, ...prev]);
    setEditingId(newNote.id);
    setEditTitle(newNote.title);
    setEditContent(newNote.content);
    setEditColor(newNote.color);
  };

  const handleSave = () => {
    if (!editingId) return;
    setNotes(prev => prev.map(n =>
      n.id === editingId
        ? { ...n, title: editTitle, content: editContent, color: editColor }
        : n
    ));
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const handleEdit = (note: Note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditColor(note.color);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="flex h-full flex-col bg-[#1e1e2e] animate-slide-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#313244] bg-[#181825] px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-[#cdd6f4]">Bloc-notes</h2>
          <p className="text-sm text-[#6c7086]">{notes.length} note{notes.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={handleAddNote}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#89b4fa] to-[#cba6f7] px-4 py-2 text-sm font-medium text-[#1e1e2e] transition-all hover:shadow-lg hover:shadow-[#89b4fa]/20"
        >
          <Plus size={16} />
          Nouvelle note
        </button>
      </div>

      {/* Notes grid */}
      <div className="flex-1 overflow-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map(note => (
            <div
              key={note.id}
              className={`group relative rounded-xl border bg-gradient-to-br p-5 transition-all hover:shadow-xl hover:-translate-y-1 ${note.color}`}
            >
              {editingId === note.id ? (
                <div className="space-y-3">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-lg bg-[#313244] px-3 py-2 text-sm font-medium text-[#cdd6f4] outline-none focus:ring-2 focus:ring-[#89b4fa]/50"
                    autoFocus
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="h-32 w-full resize-none rounded-lg bg-[#313244] px-3 py-2 text-xs text-[#a6adc8] outline-none focus:ring-2 focus:ring-[#89b4fa]/50"
                  />
                  {/* Color picker */}
                  <div className="flex gap-1.5">
                    {noteColors.map((c, i) => (
                      <button
                        key={i}
                        onClick={() => setEditColor(c.value)}
                        className={`h-5 w-5 rounded-full transition-all ${
                          editColor === c.value ? 'ring-2 ring-[#cdd6f4] scale-110' : 'opacity-50 hover:opacity-100'
                        } ${c.value.includes('89b4fa') ? 'bg-[#89b4fa]' : ''}
                          ${c.value.includes('a6e3a1') ? 'bg-[#a6e3a1]' : ''}
                          ${c.value.includes('f38ba8') ? 'bg-[#f38ba8]' : ''}
                          ${c.value.includes('f9e2af') ? 'bg-[#f9e2af]' : ''}
                          ${c.value.includes('cba6f7') ? 'bg-[#cba6f7]' : ''}
                          ${c.value.includes('fab387') ? 'bg-[#fab387]' : ''}
                        `}
                        title={c.name}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1 rounded-lg bg-[#a6e3a1] px-3 py-1.5 text-xs font-medium text-[#1e1e2e]"
                    >
                      <Save size={12} />
                      Sauvegarder
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-1 rounded-lg bg-[#313244] px-3 py-1.5 text-xs text-[#cdd6f4]"
                    >
                      <X size={12} />
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-3 flex items-start justify-between">
                    <h3 className="text-sm font-semibold text-[#cdd6f4]">{note.title}</h3>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(note)}
                        className="rounded p-1 text-[#6c7086] hover:text-[#89b4fa] transition-colors"
                      >
                        <Edit3 size={12} />
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="rounded p-1 text-[#6c7086] hover:text-[#f38ba8] transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap text-xs text-[#a6adc8] font-mono leading-relaxed">
                    {note.content}
                  </pre>
                  <div className="mt-4 pt-3 border-t border-[#45475a]/30">
                    <span className="text-[10px] text-[#585b70]">
                      {note.createdAt.toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {notes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-4xl mb-4">📝</span>
            <h3 className="text-lg font-medium text-[#cdd6f4]">Aucune note</h3>
            <p className="text-sm text-[#6c7086] mt-1">Créez votre première note pour commencer</p>
            <button
              onClick={handleAddNote}
              className="mt-4 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#89b4fa] to-[#cba6f7] px-4 py-2 text-sm font-medium text-[#1e1e2e]"
            >
              <Plus size={16} />
              Créer une note
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
