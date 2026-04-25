import { useState } from 'react';
import { useOSStore } from '@/store/osStore';
import { Wifi, Battery, Volume2, Command, LogOut, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopBar() {
  const { currentTime, activeWindowId, windows, apps, user, logout, openWindow } = useOSStore();
  const [showAppleMenu, setShowAppleMenu] = useState(false);
  const [showControlCenter, setShowControlCenter] = useState(false);

  const activeApp = apps.find(a => a.id === windows.find(w => w.id === activeWindowId)?.appId);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="absolute top-0 left-0 right-0 h-8 glass-strong z-[9999] flex items-center px-3 text-sm topbar-shadow">
      {/* Left: Apple logo + App name */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            className="hover:bg-white/10 rounded px-2 py-0.5 transition-colors"
            onClick={(e) => { e.stopPropagation(); setShowAppleMenu(!showAppleMenu); }}
          >
            <Command className="w-4 h-4" />
          </button>
          <AnimatePresence>
            {showAppleMenu && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full left-0 mt-1 w-56 glass-panel rounded-lg py-2 shadow-2xl"
              >
                <div className="px-3 py-1.5 border-b border-white/10 mb-1">
                  <p className="text-xs text-gray-400">ALFA OS v1.0</p>
                </div>
                <button
                  className="w-full text-left px-4 py-1.5 hover:bg-white/10 text-sm flex items-center gap-2 transition-colors"
                  onClick={() => { openWindow('settings', 'Settings'); setShowAppleMenu(false); }}
                >
                  <Settings className="w-3.5 h-3.5" /> System Settings
                </button>
                <button
                  className="w-full text-left px-4 py-1.5 hover:bg-white/10 text-sm flex items-center gap-2 transition-colors"
                  onClick={() => { logout(); setShowAppleMenu(false); }}
                >
                  <LogOut className="w-3.5 h-3.5" /> Log Out {user?.displayName}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="font-semibold text-xs">{activeApp?.name || 'Finder'}</span>
      </div>

      {/* Center: empty (could add global search here) */}
      <div className="flex-1" />

      {/* Right: Status icons */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            className="hover:bg-white/10 rounded px-2 py-0.5 transition-colors"
            onClick={(e) => { e.stopPropagation(); setShowControlCenter(!showControlCenter); }}
          >
            <div className="flex items-center gap-1">
              <Wifi className="w-4 h-4" />
              <Volume2 className="w-4 h-4" />
              <Battery className="w-4 h-4" />
            </div>
          </button>
          <AnimatePresence>
            {showControlCenter && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.95 }}
                className="absolute top-full right-0 mt-1 w-72 glass-panel rounded-xl p-4 shadow-2xl"
              >
                <div className="space-y-3">
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-2">Wi-Fi</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">ALFA-Network</span>
                      <Wifi className="w-4 h-4 text-blue-400" />
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-2">Bluetooth</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">On</span>
                      <div className="w-8 h-5 bg-blue-500 rounded-full relative">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-2">Sound</p>
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-3/4 rounded-full" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="text-xs tabular-nums">{formatDate(currentTime)}</span>
        <span className="text-xs tabular-nums font-medium">{formatTime(currentTime)}</span>
        {user && (
          <button className="hover:bg-white/10 rounded-full p-0.5 transition-colors">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-[10px] font-bold">
              {user.displayName[0]?.toUpperCase()}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
