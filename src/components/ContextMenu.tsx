import { useOSStore } from '@/store/osStore';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderPlus, FilePlus, Trash2, RefreshCw, Settings, Info } from 'lucide-react';

export default function ContextMenu() {
  const { contextMenu, hideContextMenu, openWindow, createFolder, showNotification } = useOSStore();

  const handleNewFolder = () => {
    createFolder('New Folder');
    hideContextMenu();
    showNotification('Created', 'New folder created', 'success');
  };

  const handleNewFile = () => {
    const fs = useOSStore.getState();
    fs.createFile('New File.txt', '');
    hideContextMenu();
    showNotification('Created', 'New file created', 'success');
  };

  const handleOpenSettings = () => {
    openWindow('settings', 'Settings');
    hideContextMenu();
  };

  return (
    <AnimatePresence>
      {contextMenu?.visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          className="fixed z-[99999] w-52 glass-panel rounded-lg py-1.5 shadow-2xl"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.type === 'desktop' && (
            <>
              <button
                className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors"
                onClick={handleNewFolder}
              >
                <FolderPlus className="w-4 h-4 text-gray-400" /> New Folder
              </button>
              <button
                className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors"
                onClick={handleNewFile}
              >
                <FilePlus className="w-4 h-4 text-gray-400" /> New File
              </button>
              <div className="my-1 border-t border-white/10" />
              <button
                className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors"
                onClick={handleOpenSettings}
              >
                <Settings className="w-4 h-4 text-gray-400" /> Change Desktop Background
              </button>
              <div className="my-1 border-t border-white/10" />
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors">
                <RefreshCw className="w-4 h-4 text-gray-400" /> Refresh
              </button>
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors">
                <Info className="w-4 h-4 text-gray-400" /> Get Info
              </button>
            </>
          )}
          {contextMenu.type === 'dock' && (
            <>
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 transition-colors">
                Open
              </button>
              <div className="my-1 border-t border-white/10" />
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 transition-colors">
                Options
              </button>
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors text-red-400">
                <Trash2 className="w-4 h-4" /> Remove from Dock
              </button>
            </>
          )}
          {contextMenu.type === 'file' && (
            <>
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 transition-colors">
                Open
              </button>
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 transition-colors">
                Get Info
              </button>
              <div className="my-1 border-t border-white/10" />
              <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-white/10 flex items-center gap-2.5 transition-colors text-red-400">
                <Trash2 className="w-4 h-4" /> Move to Trash
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
