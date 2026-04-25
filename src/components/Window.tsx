import { useRef, useState, useCallback, useEffect } from 'react';
import { useOSStore } from '@/store/osStore';
import { motion } from 'framer-motion';
import { Minus, Square, X } from 'lucide-react';
import type { OSWindow as OSWindowType } from '@/types';
import FileManager from '@/components/apps/FileManager';
import Terminal from '@/components/apps/Terminal';
import CodeEditor from '@/components/apps/CodeEditor';
import Settings from '@/components/apps/Settings';
import Browser from '@/components/apps/Browser';
import Notes from '@/components/apps/Notes';
import Calendar from '@/components/apps/Calendar';
import Messages from '@/components/apps/Messages';
import Trash from '@/components/apps/Trash';

interface WindowProps {
  window: OSWindowType;
}

const appComponents: Record<string, React.ComponentType<{ windowId: string }>> = {
  finder: FileManager,
  terminal: Terminal,
  code: CodeEditor,
  browser: Browser,
  settings: Settings,
  notes: Notes,
  calendar: Calendar,
  messages: Messages,
  trash: Trash,
};

export default function Window({ window: win }: WindowProps) {
  const { focusWindow, closeWindow, minimizeWindow, maximizeWindow, restoreWindow, updateWindowPosition, updateWindowSize } = useOSStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, winX: 0, winY: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = useCallback(() => {
    focusWindow(win.id);
  }, [win.id, focusWindow]);

  const handleTitleBarMouseDown = useCallback((e: React.MouseEvent) => {
    if (win.isMaximized) return;
    e.stopPropagation();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, winX: win.x, winY: win.y };
    focusWindow(win.id);
  }, [win.id, win.x, win.y, win.isMaximized, focusWindow]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = { x: e.clientX, y: e.clientY, width: win.width, height: win.height };
  }, [win.width, win.height]);

  // Global mouse move/up handlers
  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - dragStart.current.x;
        const dy = e.clientY - dragStart.current.y;
        updateWindowPosition(win.id, dragStart.current.winX + dx, dragStart.current.winY + dy);
      }
      if (isResizing) {
        const dx = e.clientX - resizeStart.current.x;
        const dy = e.clientY - resizeStart.current.y;
        updateWindowSize(win.id, Math.max(400, resizeStart.current.width + dx), Math.max(300, resizeStart.current.height + dy));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, win.id, updateWindowPosition, updateWindowSize]);

  const AppComponent = appComponents[win.appId];

  if (win.isMinimized) return null;

  return (
    <motion.div
      className="absolute flex flex-col window-shadow rounded-xl overflow-hidden"
      style={{
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
        cursor: isDragging ? 'grabbing' : 'default',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onMouseDown={handleMouseDown}
    >
      {/* Title Bar */}
      <div
        className={`h-9 flex items-center px-3 gap-2 select-none ${win.isFocused ? 'bg-[#2a2a2a]/90' : 'bg-[#1a1a1a]/90'} backdrop-blur-xl border-b border-white/5`}
        onMouseDown={handleTitleBarMouseDown}
        style={{ cursor: win.isMaximized ? 'default' : 'grab' }}
      >
        {/* Window Controls */}
        <div className="flex items-center gap-2">
          <button
            className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 flex items-center justify-center group"
            onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }}
          >
            <X className="w-2 h-2 text-black/0 group-hover:text-black/60 transition-colors" />
          </button>
          <button
            className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-110 flex items-center justify-center group"
            onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }}
          >
            <Minus className="w-2 h-2 text-black/0 group-hover:text-black/60 transition-colors" />
          </button>
          <button
            className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-110 flex items-center justify-center group"
            onClick={(e) => {
              e.stopPropagation();
              win.isMaximized ? restoreWindow(win.id) : maximizeWindow(win.id);
            }}
          >
            <Square className="w-1.5 h-1.5 text-black/0 group-hover:text-black/60 transition-colors" />
          </button>
        </div>

        {/* Window Title */}
        <div className="flex-1 text-center">
          <span className="text-xs font-medium text-white/80">{win.title}</span>
        </div>

        {/* Spacer */}
        <div className="w-16" />
      </div>

      {/* Window Content */}
      <div className="flex-1 bg-[#1a1a1a]/95 backdrop-blur-xl overflow-hidden relative">
        {AppComponent ? (
          <AppComponent windowId={win.id} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500">
            <p>App not implemented yet</p>
          </div>
        )}

        {/* Resize Handle */}
        {!win.isMaximized && (
          <div
            className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize z-10 flex items-end justify-end pr-0.5 pb-0.5"
            onMouseDown={handleResizeMouseDown}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" className="text-white/20">
              <path d="M10 10 L10 6 L6 10 Z" fill="currentColor" />
              <path d="M10 10 L10 2 L2 10 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  );
}
