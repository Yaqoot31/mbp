import { useState } from 'react';
import { Search, Plus, Trash2, FileText, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
}

interface NotesProps {
  windowId: string;
}

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Welcome to ALFA Notes',
    content: 'ALFA Notes is your personal note-taking app.\n\nFeatures:\n- Create unlimited notes\n- Auto-save\n- Search through all notes\n- Beautiful, distraction-free interface\n\nGet started by creating a new note!',
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Project Ideas',
    content: '1. Build a weather dashboard\n2. Create a task manager app\n3. Design a portfolio website\n4. Make a chat application\n5. Build an AI assistant',
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: '3',
    title: 'Learning Resources',
    content: 'React documentation: react.dev\nTypeScript handbook: typescriptlang.org\nTailwind CSS: tailwindcss.com\nNode.js: nodejs.org',
    updatedAt: new Date(Date.now() - 172800000),
  },
];

export default function Notes({}: NotesProps) {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [activeNoteId, setActiveNoteId] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState('');

  const activeNote = notes.find(n => n.id === activeNoteId);

  const filteredNotes = searchQuery
    ? notes.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.content.toLowerCase().includes(searchQuery.toLowerCase()))
    : notes;

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date() } : n));
  };

  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'New Note',
      content: '',
      updatedAt: new Date(),
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const deleteNote = (id: string) => {
    const filtered = notes.filter(n => n.id !== id);
    setNotes(filtered);
    if (activeNoteId === id && filtered.length > 0) {
      setActiveNoteId(filtered[0].id);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/5 bg-[#1a1a1a]/30 flex flex-col">
        <div className="p-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full bg-white/5 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="px-3 pb-2">
          <button
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 transition-colors text-xs font-medium"
            onClick={createNote}
          >
            <Plus className="w-3.5 h-3.5" /> New Note
          </button>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <AnimatePresence>
            {filteredNotes.map((note) => (
              <motion.button
                key={note.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`w-full text-left p-3 transition-colors border-b border-white/5 ${
                  activeNoteId === note.id ? 'bg-yellow-500/10' : 'hover:bg-white/5'
                }`}
                onClick={() => setActiveNoteId(note.id)}
              >
                <div className="flex items-start justify-between">
                  <h3 className={`text-sm font-medium truncate flex-1 ${activeNoteId === note.id ? 'text-yellow-400' : ''}`}>
                    {note.title || 'Untitled'}
                  </h3>
                  <button
                    className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all p-0.5"
                    onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                  >
                    <Trash2 className="w-3 h-3 text-gray-600 hover:text-red-400" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{note.content || 'No additional text'}</p>
                <div className="flex items-center gap-1 mt-2 text-[10px] text-gray-600">
                  <Clock className="w-3 h-3" />
                  {formatDate(note.updatedAt)}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeNote ? (
          <>
            <div className="p-4 border-b border-white/5">
              <input
                type="text"
                className="w-full bg-transparent text-lg font-semibold outline-none placeholder:text-gray-600"
                value={activeNote.title}
                onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                placeholder="Note Title"
              />
            </div>
            <textarea
              className="flex-1 bg-transparent p-4 outline-none resize-none custom-scrollbar text-sm leading-relaxed placeholder:text-gray-600"
              value={activeNote.content}
              onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
              placeholder="Start writing..."
            />
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <FileText className="w-16 h-16 mb-3 opacity-30" />
            <p className="text-sm">Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}
