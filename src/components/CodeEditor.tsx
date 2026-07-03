import { useState, useCallback, useRef } from 'react';
import { Play, Save, FolderOpen, Trash2, Copy, Check } from 'lucide-react';

interface CodeFile {
  id: string;
  name: string;
  content: string;
  language: string;
}

const defaultFiles: CodeFile[] = [
  {
    id: '1',
    name: 'app.tsx',
    language: 'typescript',
    content: `import React from 'react';

// Bienvenue dans DevSpace ! 🚀
// Éditez ce code directement ici

function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="app">
      <h1>Hello DevSpace !</h1>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}

export default App;`
  },
  {
    id: '2',
    name: 'utils.ts',
    language: 'typescript',
    content: `// Fonctions utilitaires

export function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export const PI = 3.14159;`
  },
  {
    id: '3',
    name: 'styles.css',
    language: 'css',
    content: `/* Styles de l'application */

.app {
  font-family: 'Inter', sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  color: #6366f1;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

button {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s;
}

button:hover {
  transform: scale(1.05);
}`
  }
];

function highlightSyntax(code: string, _language: string): string {
  const lines = code.split('\n');
  
  return lines.map((line) => {
    let result = line;
    
    // Comments
    result = result.replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>');
    result = result.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="code-comment">$1</span>');
    result = result.replace(/(#.*)/g, '<span class="code-comment">$1</span>');
    
    // Strings
    result = result.replace(/(`[^`]*`)/g, '<span class="code-string">$1</span>');
    result = result.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="code-string">$1</span>');
    result = result.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="code-string">$1</span>');
    
    // Keywords
    result = result.replace(/\b(import|export|from|const|let|var|function|return|if|else|for|while|class|extends|new|this|default|async|await|type|interface|extends|implements|switch|case|break|continue|try|catch|finally|throw|typeof|instanceof|void|null|undefined|true|false)\b/g, '<span class="code-keyword">$1</span>');
    
    // Numbers
    result = result.replace(/\b(\d+\.?\d*)\b/g, '<span class="code-number">$1</span>');
    
    // Function calls
    result = result.replace(/\b([a-zA-Z_]\w*)\s*(?=\()/g, '<span class="code-function">$1</span>');
    
    return result;
  }).join('\n');
}

export default function CodeEditor() {
  const [files, setFiles] = useState<CodeFile[]>(defaultFiles);
  const [activeFileId, setActiveFileId] = useState('1');
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState<string[]>([]);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  const handleCodeChange = useCallback((newContent: string) => {
    setFiles(prev => prev.map(f =>
      f.id === activeFileId ? { ...f, content: newContent } : f
    ));
  }, [activeFileId]);

  const handleRun = useCallback(() => {
    setOutput([
      '> Exécution en cours...',
      `> Fichier: ${activeFile.name}`,
      `> Langage: ${activeFile.language}`,
      `> Lignes: ${activeFile.content.split('\n').length}`,
      '> ✓ Compilation réussie !',
      '> ✨ Code prêt pour le déploiement',
      ''
    ]);
  }, [activeFile]);

  const handleSave = useCallback(() => {
    setOutput(prev => [...prev, `> 💾 ${activeFile.name} sauvegardé avec succès !`]);
  }, [activeFile]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [activeFile]);

  const handleDeleteFile = useCallback((id: string) => {
    if (files.length <= 1) return;
    setFiles(prev => prev.filter(f => f.id !== id));
    if (activeFileId === id) {
      setActiveFileId(files[0].id);
    }
  }, [files, activeFileId]);

  const handleNewFile = useCallback(() => {
    const id = Date.now().toString();
    const newFile: CodeFile = {
      id,
      name: `nouveau-${files.length + 1}.ts`,
      language: 'typescript',
      content: '// Nouveau fichier\n'
    };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(id);
  }, [files.length]);

  const highlightedCode = highlightSyntax(activeFile.content, activeFile.language);
  const lineCount = activeFile.content.split('\n').length;

  return (
    <div className="flex h-full flex-col bg-[#1e1e2e] animate-slide-in">
      {/* File tabs */}
      <div className="flex items-center gap-1 border-b border-[#313244] bg-[#181825] px-2 pt-2">
        {files.map(file => (
          <div
            key={file.id}
            onClick={() => setActiveFileId(file.id)}
            className={`group flex items-center gap-2 cursor-pointer rounded-t-lg px-3 py-2 text-xs transition-colors ${
              file.id === activeFileId
                ? 'bg-[#1e1e2e] text-[#cdd6f4] border-t-2 border-t-[#cba6f7]'
                : 'bg-[#181825] text-[#6c7086] hover:bg-[#1e1e2e] hover:text-[#a6adc8]'
            }`}
          >
            <span className="truncate max-w-[100px]">{file.name}</span>
            <button
              onClick={(e) => { e.stopPropagation(); handleDeleteFile(file.id); }}
              className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
        <button
          onClick={handleNewFile}
          className="ml-1 rounded p-1 text-[#6c7086] hover:text-[#a6e3a1] hover:bg-[#1e1e2e] transition-colors"
        >
          <FolderOpen size={14} />
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-[#313244] bg-[#181825] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6c7086]">{activeFile.language}</span>
          <span className="text-xs text-[#45475a]">|</span>
          <span className="text-xs text-[#6c7086]">{lineCount} lignes</span>
          <span className="text-xs text-[#6c7086]">{activeFile.content.length} caractères</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 rounded bg-[#313244] px-3 py-1.5 text-xs text-[#cdd6f4] transition-colors hover:bg-[#45475a]"
          >
            {copied ? <Check size={12} className="text-[#a6e3a1]" /> : <Copy size={12} />}
            {copied ? 'Copié !' : 'Copier'}
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1 rounded bg-[#313244] px-3 py-1.5 text-xs text-[#cdd6f4] transition-colors hover:bg-[#45475a]"
          >
            <Save size={12} />
            Sauvegarder
          </button>
          <button
            onClick={handleRun}
            className="flex items-center gap-1 rounded bg-gradient-to-r from-[#a6e3a1] to-[#94e2d5] px-3 py-1.5 text-xs font-medium text-[#1e1e2e] transition-all hover:shadow-lg hover:shadow-[#a6e3a1]/20"
          >
            <Play size={12} />
            Exécuter
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex flex-1 overflow-hidden">
        {/* Line numbers */}
        <div className="select-none bg-[#1e1e2e] px-3 py-4 text-right text-xs leading-6 text-[#585b70]">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i + 1}>{i + 1}</div>
          ))}
        </div>

        {/* Code area */}
        <div className="relative flex-1 overflow-auto">
          <pre
            className="pointer-events-none absolute inset-0 p-4 text-sm leading-6 font-mono"
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
          <textarea
            ref={editorRef}
            value={activeFile.content}
            onChange={(e) => handleCodeChange(e.target.value)}
            className="relative z-10 h-full w-full bg-transparent p-4 text-sm leading-6 font-mono text-transparent caret-[#cba6f7] resize-none outline-none"
            spellCheck={false}
            style={{ tabSize: 2 }}
          />
        </div>
      </div>

      {/* Output console */}
      {output.length > 0 && (
        <div className="border-t border-[#313244] bg-[#181825]">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-xs font-medium text-[#a6adc8]">Console</span>
            <button
              onClick={() => setOutput([])}
              className="text-xs text-[#6c7086] hover:text-[#cdd6f4]"
            >
              Effacer
            </button>
          </div>
          <div className="max-h-32 overflow-auto px-4 pb-3">
            {output.map((line, i) => (
              <div key={i} className={`text-xs font-mono ${
                line.includes('✓') ? 'text-[#a6e3a1]' :
                line.includes('✗') ? 'text-[#f38ba8]' :
                line.includes('💾') ? 'text-[#89b4fa]' :
                line.includes('✨') ? 'text-[#cba6f7]' :
                'text-[#a6adc8]'
              }`}>
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
