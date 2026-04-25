import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Home, Search, Globe, Star, Bookmark } from 'lucide-react';

interface BrowserProps {
  windowId: string;
}

const PRESET_PAGES: Record<string, { title: string; content: React.ReactNode }> = {
  'home': {
    title: 'ALFA Start',
    content: (
      <div className="h-full flex flex-col items-center justify-center p-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-xl">
          <Globe className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          ALFA Browser
        </h1>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Your gateway to the web. Browse securely within ALFA OS.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
          <QuickLink title="Google" url="https://google.com" icon="🔍" />
          <QuickLink title="GitHub" url="https://github.com" icon="💻" />
          <QuickLink title="Stack Overflow" url="https://stackoverflow.com" icon="📚" />
          <QuickLink title="MDN Web Docs" url="https://developer.mozilla.org" icon="📖" />
        </div>
      </div>
    ),
  },
  'google': {
    title: 'Google',
    content: (
      <div className="h-full flex flex-col items-center justify-center p-8">
        <h1 className="text-5xl font-bold mb-8">
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-amber-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </h1>
        <div className="w-full max-w-xl relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            className="w-full bg-white/10 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Search Google or type a URL"
            readOnly
          />
        </div>
        <div className="flex gap-3 mt-6">
          <button className="px-4 py-2 bg-white/5 rounded hover:bg-white/10 transition-colors text-sm">Google Search</button>
          <button className="px-4 py-2 bg-white/5 rounded hover:bg-white/10 transition-colors text-sm">I'm Feeling Lucky</button>
        </div>
      </div>
    ),
  },
};

function QuickLink({ title, url, icon }: { title: string; url: string; icon: string }) {
  return (
    <button
      className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
      onClick={() => window.open(url, '_blank')}
    >
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-gray-500 truncate">{url}</p>
      </div>
    </button>
  );
}

export default function Browser({}: BrowserProps) {
  const [url, setUrl] = useState('home');
  const [history, setHistory] = useState<string[]>(['home']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const currentPage = PRESET_PAGES[url] || PRESET_PAGES['home'];

  const navigateTo = (newUrl: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newUrl);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setUrl(newUrl);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setUrl(history[historyIndex - 1]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setUrl(history[historyIndex + 1]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.includes('.') || url.startsWith('http')) {
      window.open(url.startsWith('http') ? url : `https://${url}`, '_blank');
    } else {
      navigateTo(url.toLowerCase());
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Navigation Bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-[#1e1e1e]/50">
        <div className="flex items-center gap-1">
          <button
            className="p-1.5 rounded hover:bg-white/10 transition-colors disabled:opacity-30"
            onClick={goBack}
            disabled={historyIndex <= 0}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-white/10 transition-colors disabled:opacity-30"
            onClick={goForward}
            disabled={historyIndex >= history.length - 1}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            onClick={() => navigateTo(url)}
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Address Bar */}
        <form onSubmit={handleUrlSubmit} className="flex-1 relative">
          <div className="flex items-center bg-white/5 rounded-lg px-3 py-1.5">
            {url === 'home' ? (
              <Home className="w-3.5 h-3.5 text-gray-500 mr-2" />
            ) : (
              <Globe className="w-3.5 h-3.5 text-gray-500 mr-2" />
            )}
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-xs text-white"
              value={url === 'home' ? 'alfa://start' : url}
              onChange={(e) => setUrl(e.target.value)}
              onFocus={(e) => e.target.select()}
            />
            <button type="button" className="text-gray-500 hover:text-white transition-colors">
              <Star className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        <button className="p-1.5 rounded hover:bg-white/10 transition-colors">
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      {/* Page Content */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        {currentPage.content}
      </div>
    </div>
  );
}
