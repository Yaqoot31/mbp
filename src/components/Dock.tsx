import { useState } from 'react';
import { useOSStore } from '@/store/osStore';
import { motion } from 'framer-motion';

export default function Dock() {
  const { apps, windows, openWindow, focusWindow, minimizeWindow, showContextMenu, hideContextMenu } = useOSStore();
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [, setTooltipPos] = useState({ x: 0, y: 0 });

  const pinnedApps = apps.filter(a => a.isPinned);

  const isAppOpen = (appId: string) => windows.some(w => w.appId === appId && !w.isMinimized);
  const isAppFocused = (appId: string) => windows.some(w => w.appId === appId && w.isFocused);

  const handleAppClick = (appId: string) => {
    hideContextMenu();
    const appWindows = windows.filter(w => w.appId === appId && !w.isMinimized);
    if (appWindows.length > 0) {
      if (isAppFocused(appId)) {
        minimizeWindow(appWindows[0].id);
      } else {
        focusWindow(appWindows[0].id);
      }
    } else {
      const app = apps.find(a => a.id === appId);
      if (app) {
        openWindow(appId, app.name);
      }
    }
  };

  const handleContextMenu = (e: React.MouseEvent, appId: string) => {
    e.preventDefault();
    e.stopPropagation();
    showContextMenu(e.clientX, e.clientY, 'dock', appId);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[9998]">
      <motion.div
        className="glass-strong rounded-2xl px-3 py-2 flex items-end gap-1.5 dock-shadow"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.3 }}
        onMouseMove={handleMouseMove}
      >
        {pinnedApps.map((app) => {
          const open = isAppOpen(app.id);
          const focused = isAppFocused(app.id);

          return (
            <div
              key={app.id}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setHoveredApp(app.id)}
              onMouseLeave={() => setHoveredApp(null)}
            >
              {/* Tooltip */}
              {hoveredApp === app.id && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-10 glass-panel px-2.5 py-1 rounded-lg text-xs whitespace-nowrap pointer-events-none z-10"
                >
                  {app.name}
                </motion.div>
              )}

              {/* App Icon */}
              <motion.button
                className="relative w-12 h-12 rounded-xl overflow-hidden transition-shadow"
                style={{
                  boxShadow: focused
                    ? '0 0 0 2px rgba(59,130,246,0.5), 0 4px 12px rgba(0,0,0,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.2)',
                }}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => handleAppClick(app.id)}
                onContextMenu={(e) => handleContextMenu(e, app.id)}
              >
                <img
                  src={app.icon}
                  alt={app.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.button>

              {/* Running indicator dot */}
              {open && (
                <div className={`w-1 h-1 rounded-full mt-1 transition-colors ${focused ? 'bg-blue-400' : 'bg-white/40'}`} />
              )}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
