import { useState } from 'react';
import { useOSStore } from '@/store/osStore';
import { Folder, FileText, ChevronRight, ChevronLeft, Home, Search, Plus, Grid, List } from 'lucide-react';
import { motion } from 'framer-motion';
import type { FileSystemItem } from '@/types';

interface FileManagerProps {
  windowId: string;
}

export default function FileManager({}: FileManagerProps) {
  const { fileSystem, currentFolderId, navigateToFolder, createFolder, createFile, openWindow, showContextMenu } = useOSStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewMenu, setShowNewMenu] = useState(false);

  const currentItems = fileSystem.filter(item => item.parentId === currentFolderId);
  const filteredItems = searchQuery
    ? currentItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : currentItems;

  const currentFolder = fileSystem.find(f => f.id === currentFolderId);

  const handleItemDoubleClick = (item: FileSystemItem) => {
    if (item.type === 'folder') {
      navigateToFolder(item.id);
    } else {
      // Open file in code editor
      openWindow('code', item.name);
    }
  };

  const handleContextMenu = (e: React.MouseEvent, item: FileSystemItem) => {
    e.preventDefault();
    e.stopPropagation();
    showContextMenu(e.clientX, e.clientY, 'file', item.id);
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return '--';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="h-full flex flex-col text-sm">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-[#1e1e1e]/50">
        <div className="flex items-center gap-1">
          <button
            className="p-1.5 rounded hover:bg-white/10 transition-colors disabled:opacity-30"
            disabled={!currentFolderId || currentFolderId === 'root'}
            onClick={() => {
              const parent = fileSystem.find(f => f.id === currentFolderId);
              navigateToFolder(parent?.parentId || 'root');
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded hover:bg-white/10 transition-colors disabled:opacity-30" disabled>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-white/10 transition-colors"
            onClick={() => navigateToFolder('root')}
          >
            <Home className="w-4 h-4" />
          </button>
        </div>

        {/* Breadcrumb */}
        <div className="flex-1 flex items-center gap-1 px-2 py-1 rounded bg-white/5 text-xs">
          <span className="text-gray-400">Home</span>
          {currentFolderId !== 'root' && currentFolder && (
            <>
              <ChevronRight className="w-3 h-3 text-gray-600" />
              <span>{currentFolder.name}</span>
            </>
          )}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="bg-white/5 rounded-md pl-7 pr-3 py-1 text-xs w-40 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-600"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* New Button */}
        <div className="relative">
          <button
            className="flex items-center gap-1 px-2 py-1 rounded bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors text-xs"
            onClick={() => setShowNewMenu(!showNewMenu)}
          >
            <Plus className="w-3.5 h-3.5" /> New
          </button>
          {showNewMenu && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-full mt-1 w-40 glass-panel rounded-lg py-1 shadow-xl z-20"
            >
              <button
                className="w-full text-left px-3 py-1.5 text-xs hover:bg-white/10 flex items-center gap-2 transition-colors"
                onClick={() => { createFolder('New Folder'); setShowNewMenu(false); }}
              >
                <Folder className="w-3.5 h-3.5" /> New Folder
              </button>
              <button
                className="w-full text-left px-3 py-1.5 text-xs hover:bg-white/10 flex items-center gap-2 transition-colors"
                onClick={() => { createFile('New File.txt'); setShowNewMenu(false); }}
              >
                <FileText className="w-3.5 h-3.5" /> New File
              </button>
            </motion.div>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-white/5 rounded-md overflow-hidden">
          <button
            className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-white/10' : 'hover:bg-white/5'}`}
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            className={`p-1.5 transition-colors ${viewMode === 'list' ? 'bg-white/10' : 'hover:bg-white/5'}`}
            onClick={() => setViewMode('list')}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto custom-scrollbar p-3">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                className="flex flex-col items-center gap-1.5 p-3 rounded-lg hover:bg-white/5 cursor-pointer group transition-colors"
                onDoubleClick={() => handleItemDoubleClick(item)}
                onContextMenu={(e) => handleContextMenu(e, item)}
                whileHover={{ scale: 1.02 }}
              >
                {item.type === 'folder' ? (
                  <Folder className="w-12 h-12 text-blue-400" />
                ) : (
                  <FileText className="w-12 h-12 text-gray-400" />
                )}
                <span className="text-xs text-center truncate w-full group-hover:text-white transition-colors">
                  {item.name}
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-0.5">
            {/* List Header */}
            <div className="flex items-center px-3 py-1.5 text-xs text-gray-500 border-b border-white/5">
              <span className="flex-1">Name</span>
              <span className="w-24 text-right">Size</span>
              <span className="w-32 text-right">Modified</span>
            </div>
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center px-3 py-2 rounded hover:bg-white/5 cursor-pointer group transition-colors"
                onDoubleClick={() => handleItemDoubleClick(item)}
                onContextMenu={(e) => handleContextMenu(e, item)}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {item.type === 'folder' ? (
                    <Folder className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  ) : (
                    <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                  <span className="truncate">{item.name}</span>
                </div>
                <span className="w-24 text-right text-gray-500 text-xs">{formatSize(item.size)}</span>
                <span className="w-32 text-right text-gray-500 text-xs">{formatDate(item.modifiedAt)}</span>
              </div>
            ))}
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <Folder className="w-16 h-16 mb-3 opacity-30" />
            <p className="text-sm">This folder is empty</p>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="px-3 py-1.5 border-t border-white/5 text-xs text-gray-500 flex items-center justify-between bg-[#1e1e1e]/30">
        <span>{filteredItems.length} items</span>
        <span>{formatSize(filteredItems.reduce((acc, item) => acc + (item.size || 0), 0))}</span>
      </div>
    </div>
  );
}
