import { useState } from 'react';
import { useOSStore } from '@/store/osStore';
import { Play, FilePlus, FolderOpen, Save, Code2, FileCode } from 'lucide-react';
import { motion } from 'framer-motion';

interface CodeEditorProps {
  windowId: string;
}

const SAMPLE_FILES = [
  { name: 'index.html', language: 'html', content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ALFA OS App</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <h1>Welcome to ALFA OS</h1>
        <p>Your workspace, anywhere.</p>
        <button id="start">Get Started</button>
    </div>
    <script src="app.js"><\/script>
</body>
</html>` },
  { name: 'styles.css', language: 'css', content: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: #050505;
    color: #ffffff;
    min-height: 100vh;
}

#app {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    gap: 1.5rem;
}

h1 {
    font-size: 3rem;
    font-weight: 700;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

button {
    padding: 0.75rem 2rem;
    border-radius: 0.5rem;
    background: #3b82f6;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.2s;
}

button:hover {
    background: #2563eb;
    transform: translateY(-2px);
}` },
  { name: 'app.js', language: 'javascript', content: `// ALFA OS Application
class AlfaApp {
    constructor() {
        this.version = '1.0.0';
        this.init();
    }

    init() {
        console.log('ALFA OS v' + this.version);
        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        const btn = document.getElementById('start');
        if (btn) {
            btn.addEventListener('click', () => {
                this.handleStart();
            });
        }
    }

    handleStart() {
        const messages = [
            'Loading modules...',
            'Connecting to cloud...',
            'Syncing preferences...',
            'Ready!'
        ];
        
        messages.forEach((msg, i) => {
            setTimeout(() => {
                console.log(msg);
            }, i * 500);
        });
    }

    render() {
        console.log('App rendered successfully');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new AlfaApp();
});` },
];

export default function CodeEditor({}: CodeEditorProps) {
  const [files] = useState(SAMPLE_FILES);
  const [activeFile, setActiveFile] = useState(0);
  const [content, setContent] = useState(SAMPLE_FILES[0].content);
  const [output, setOutput] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const { showNotification } = useOSStore();

  const currentFile = files[activeFile];

  const handleRun = () => {
    setShowOutput(true);
    if (currentFile.language === 'javascript') {
      try {
        const logs: string[] = [];
        const mockConsole = {
          log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
          error: (...args: unknown[]) => logs.push('ERROR: ' + args.map(String).join(' ')),
        };
        // eslint-disable-next-line no-new-func
        const fn = new Function('console', content);
        fn(mockConsole);
        setOutput(logs.join('\n') || 'Code executed successfully (no output)');
      } catch (err) {
        setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
      }
    } else {
      setOutput(`Preview: ${currentFile.language.toUpperCase()} file compiled successfully.\n${content.length} characters processed.`);
    }
  };

  const handleSave = () => {
    showNotification('Saved', `${currentFile.name} saved successfully`, 'success');
  };

  const handleFileSwitch = (index: number) => {
    setActiveFile(index);
    setContent(files[index].content);
  };

  const getLanguageColor = (lang: string) => {
    switch (lang) {
      case 'html': return 'text-orange-400';
      case 'css': return 'text-blue-400';
      case 'javascript': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col text-sm">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-[#1e1e1e]/50">
        <button className="p-1.5 rounded hover:bg-white/10 transition-colors" title="New File">
          <FilePlus className="w-4 h-4" />
        </button>
        <button className="p-1.5 rounded hover:bg-white/10 transition-colors" title="Open Folder">
          <FolderOpen className="w-4 h-4" />
        </button>
        <button
          className="p-1.5 rounded hover:bg-white/10 transition-colors"
          title="Save"
          onClick={handleSave}
        >
          <Save className="w-4 h-4" />
        </button>
        <div className="w-px h-5 bg-white/10 mx-1" />
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors text-xs"
          onClick={handleRun}
        >
          <Play className="w-3.5 h-3.5" /> Run
        </button>
        <div className="flex-1" />
        <span className="text-xs text-gray-500">{currentFile.language.toUpperCase()}</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Explorer Sidebar */}
        <div className="w-48 border-r border-white/5 bg-[#1a1a1a]/50 flex flex-col">
          <div className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            Explorer
          </div>
          <div className="flex-1 overflow-auto custom-scrollbar">
            {files.map((file, index) => (
              <button
                key={file.name}
                className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${
                  index === activeFile ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-300'
                }`}
                onClick={() => handleFileSwitch(index)}
              >
                <FileCode className={`w-3.5 h-3.5 ${getLanguageColor(file.language)}`} />
                {file.name}
              </button>
            ))}
          </div>
        </div>

        {/* Editor + Output */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex items-center bg-[#1e1e1e]/30 border-b border-white/5">
            {files.map((file, index) => (
              <button
                key={file.name}
                className={`flex items-center gap-2 px-3 py-2 text-xs border-r border-white/5 transition-colors ${
                  index === activeFile ? 'bg-[#1a1a1a]/80 text-white border-t-2 border-t-blue-500' : 'text-gray-500 hover:bg-white/5'
                }`}
                onClick={() => handleFileSwitch(index)}
              >
                <Code2 className={`w-3 h-3 ${getLanguageColor(file.language)}`} />
                {file.name}
              </button>
            ))}
          </div>

          {/* Code Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Line Numbers */}
            <div className="w-10 bg-[#1a1a1a]/30 text-right pr-2 py-3 text-xs text-gray-600 select-none overflow-hidden">
              {content.split('\n').map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            {/* Editor */}
            <div className="flex-1 relative">
              <textarea
                className="absolute inset-0 w-full h-full bg-transparent text-gray-300 font-mono text-xs p-3 resize-none outline-none custom-scrollbar leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                spellCheck={false}
              />
            </div>
          </div>

          {/* Output Panel */}
          {showOutput && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 150 }}
              className="border-t border-white/5 bg-[#0c0c0c] overflow-hidden"
            >
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5">
                <span className="text-xs text-gray-400">Output</span>
                <button
                  className="text-xs text-gray-500 hover:text-white"
                  onClick={() => setShowOutput(false)}
                >
                  Close
                </button>
              </div>
              <pre className="p-3 text-xs font-mono text-gray-300 overflow-auto custom-scrollbar h-[calc(100%-28px)]">
                {output}
              </pre>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
