import { useState, useRef, useEffect } from 'react';
import { useOSStore } from '@/store/osStore';
import { Plus, X } from 'lucide-react';

interface TerminalProps {
  windowId: string;
}

const COMMANDS: Record<string, (args: string[]) => string> = {
  help: () => `Available commands:
  help        Show this help message
  clear       Clear the terminal
  echo        Print text to the terminal
  date        Show current date and time
  whoami      Show current user
  ls          List files in current directory
  pwd         Print working directory
  cat         Display file contents
  mkdir       Create a new directory
  touch       Create a new file
  rm          Remove a file or directory
  cd          Change directory
  neofetch    Display system info
  uname       Show system information
  reboot      Restart the terminal`,

  clear: () => '__CLEAR__',

  echo: (args) => args.join(' ') || '',

  date: () => new Date().toString(),

  whoami: () => useOSStore.getState().user?.displayName || 'guest',

  ls: () => {
    const state = useOSStore.getState();
    const items = state.fileSystem.filter(item => item.parentId === state.currentFolderId);
    return items.map(item => `${item.type === 'folder' ? 'd' : '-'}rwxr-xr-x  ${item.name}`).join('\n') || 'total 0';
  },

  pwd: () => {
    const state = useOSStore.getState();
    const folder = state.fileSystem.find(f => f.id === state.currentFolderId);
    return folder ? `/home/${folder.name.toLowerCase()}` : '/';
  },

  cat: (args) => {
    if (!args[0]) return 'Usage: cat <filename>';
    const state = useOSStore.getState();
    const file = state.fileSystem.find(f => f.name === args[0] && f.parentId === state.currentFolderId);
    return file?.content || `cat: ${args[0]}: No such file`;
  },

  mkdir: (args) => {
    if (!args[0]) return 'Usage: mkdir <dirname>';
    useOSStore.getState().createFolder(args[0]);
    return `Created directory: ${args[0]}`;
  },

  touch: (args) => {
    if (!args[0]) return 'Usage: touch <filename>';
    useOSStore.getState().createFile(args[0], '');
    return `Created file: ${args[0]}`;
  },

  rm: (args) => {
    if (!args[0]) return 'Usage: rm <filename>';
    const state = useOSStore.getState();
    const item = state.fileSystem.find(f => f.name === args[0] && f.parentId === state.currentFolderId);
    if (item) {
      state.deleteItem(item.id);
      return `Removed: ${args[0]}`;
    }
    return `rm: ${args[0]}: No such file`;
  },

  neofetch: () => {
    const user = useOSStore.getState().user;
    return `
    ___    __    _  _    __      
   / _ \\  /__\\  ( \\/ )  / /\\  /\\ 
  / /_\\ \\/ \\//   \\  /  / /\\ \\/ / 
 / /_\\\\ / _  \\   /  \\ / /__\\  /  
 \\____/ \\/ \\_/  /_/\\_\\____/ /___ 
                                    
  OS: ALFA OS v1.0
  Host: Web Browser
  Kernel: React 19 + Vite
  Uptime: ${Math.floor(performance.now() / 1000)}s
  Shell: alfa-bash
  Resolution: ${window.innerWidth}x${window.innerHeight}
  DE: ALFA Desktop
  WM: ALFA Window Manager
  Theme: Dark
  User: ${user?.displayName || 'guest'}
  Terminal: ALFA Terminal
  CPU: Virtual Web CPU
  Memory: Browser allocated`;
  },

  uname: () => 'ALFA OS v1.0 - Web-Based Operating System',

  reboot: () => {
    setTimeout(() => window.location.reload(), 500);
    return 'Rebooting system...';
  },

  cd: (args) => {
    if (!args[0] || args[0] === '~') {
      useOSStore.getState().navigateToFolder('root');
      return '';
    }
    if (args[0] === '..') {
      const state = useOSStore.getState();
      const current = state.fileSystem.find(f => f.id === state.currentFolderId);
      state.navigateToFolder(current?.parentId || 'root');
      return '';
    }
    const state = useOSStore.getState();
    const folder = state.fileSystem.find(f => f.name === args[0] && f.type === 'folder');
    if (folder) {
      state.navigateToFolder(folder.id);
      return '';
    }
    return `cd: ${args[0]}: No such directory`;
  },
};

export default function Terminal({}: TerminalProps) {
  const { terminalSessions, activeTerminalSession, createTerminalSession, closeTerminalSession, setActiveTerminalSession, addTerminalOutput } = useOSStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeSession = terminalSessions.find(s => s.id === activeTerminalSession);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeSession?.history]);

  const executeCommand = (cmdLine: string) => {
    const sessionId = activeTerminalSession || 'term-1';
    addTerminalOutput(sessionId, `$ ${cmdLine}`);

    const parts = cmdLine.trim().split(' ');
    const cmd = parts[0];
    const args = parts.slice(1);

    if (!cmd) {
      addTerminalOutput(sessionId, '');
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      const result = handler(args);
      if (result === '__CLEAR__') {
        useOSStore.setState(state => ({
          terminalSessions: state.terminalSessions.map(s =>
            s.id === sessionId ? { ...s, history: [''] } : s
          ),
        }));
      } else if (result) {
        result.split('\n').forEach(line => addTerminalOutput(sessionId, line));
      }
    } else {
      addTerminalOutput(sessionId, `Command not found: ${cmd}. Type "help" for available commands.`);
    }
    addTerminalOutput(sessionId, '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col bg-[#0c0c0c] text-[#cccccc] font-mono text-sm">
      {/* Tab Bar */}
      <div className="flex items-center bg-[#1a1a1a] border-b border-white/5">
        {terminalSessions.map((session) => (
          <div
            key={session.id}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer border-r border-white/5 transition-colors ${
              session.id === activeTerminalSession ? 'bg-[#0c0c0c] text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
            onClick={() => setActiveTerminalSession(session.id)}
          >
            <span>{session.title}</span>
            {terminalSessions.length > 1 && (
              <button
                className="hover:bg-white/10 rounded p-0.5"
                onClick={(e) => { e.stopPropagation(); closeTerminalSession(session.id); }}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
        <button
          className="p-1.5 text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
          onClick={createTerminalSession}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-auto custom-scrollbar p-3"
        onClick={() => inputRef.current?.focus()}
      >
        {activeSession?.history.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap break-all leading-relaxed">
            {line.startsWith('$') ? (
              <span>
                <span className="text-green-400">➜</span>{' '}
                <span className="text-blue-400">~</span>{' '}
                <span className="text-white">{line.slice(2)}</span>
              </span>
            ) : (
              <span className="text-gray-300">{line}</span>
            )}
          </div>
        ))}
      </div>

      {/* Input Line */}
      <form onSubmit={handleSubmit} className="flex items-center px-3 py-2 border-t border-white/5">
        <span className="text-green-400 mr-2">➜</span>
        <span className="text-blue-400 mr-2">~</span>
        <input
          ref={inputRef}
          type="text"
          className="flex-1 bg-transparent outline-none text-white font-mono text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
