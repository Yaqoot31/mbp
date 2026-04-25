import { create } from 'zustand';
import type { OSWindow, OSApp, DesktopIcon, FileSystemItem, TerminalSession, User, OSView, Notification } from '@/types';

interface OSState {
  // View/Routing
  currentView: OSView;
  setCurrentView: (view: OSView) => void;

  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;

  // Windows
  windows: OSWindow[];
  activeWindowId: string | null;
  highestZIndex: number;
  openWindow: (appId: string, title: string) => void;
  closeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  updateWindowPosition: (windowId: string, x: number, y: number) => void;
  updateWindowSize: (windowId: string, width: number, height: number) => void;

  // Apps
  apps: OSApp[];

  // Desktop
  desktopIcons: DesktopIcon[];

  // File System
  fileSystem: FileSystemItem[];
  currentFolderId: string | null;
  navigateToFolder: (folderId: string | null) => void;
  createFolder: (name: string) => void;
  createFile: (name: string, content?: string) => void;
  deleteItem: (itemId: string) => void;

  // Terminal
  terminalSessions: TerminalSession[];
  activeTerminalSession: string | null;
  createTerminalSession: () => void;
  closeTerminalSession: (sessionId: string) => void;
  setActiveTerminalSession: (sessionId: string) => void;
  addTerminalOutput: (sessionId: string, line: string) => void;

  // Settings
  theme: 'dark' | 'light' | 'auto';
  setTheme: (theme: 'dark' | 'light' | 'auto') => void;
  wallpaper: string;
  setWallpaper: (wallpaper: string) => void;
  reduceMotion: boolean;
  setReduceMotion: (value: boolean) => void;
  showDockLabels: boolean;
  setShowDockLabels: (value: boolean) => void;

  // Notifications
  notifications: Notification[];
  showNotification: (title: string, message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;

  // Context Menu
  contextMenu: { x: number; y: number; visible: boolean; type: 'desktop' | 'file' | 'dock'; targetId?: string } | null;
  showContextMenu: (x: number, y: number, type: 'desktop' | 'file' | 'dock', targetId?: string) => void;
  hideContextMenu: () => void;

  // Clock
  currentTime: Date;
  updateClock: () => void;
}

const DEFAULT_APPS: OSApp[] = [
  { id: 'finder', name: 'Finder', icon: '/images/icon-finder.png', category: 'system', isPinned: true, component: 'FileManager' },
  { id: 'terminal', name: 'Terminal', icon: '/images/icon-terminal.png', category: 'development', isPinned: true, component: 'Terminal' },
  { id: 'code', name: 'Code Studio', icon: '/images/icon-code.png', category: 'development', isPinned: true, component: 'CodeEditor' },
  { id: 'browser', name: 'Browser', icon: '/images/icon-browser.png', category: 'system', isPinned: true, component: 'Browser' },
  { id: 'settings', name: 'Settings', icon: '/images/icon-settings.png', category: 'system', isPinned: true, component: 'Settings' },
  { id: 'notes', name: 'Notes', icon: '/images/icon-notes.png', category: 'productivity', isPinned: true, component: 'Notes' },
  { id: 'calendar', name: 'Calendar', icon: '/images/icon-calendar.png', category: 'productivity', isPinned: false, component: 'Calendar' },
  { id: 'messages', name: 'Messages', icon: '/images/icon-messages.png', category: 'productivity', isPinned: false, component: 'Messages' },
  { id: 'trash', name: 'Trash', icon: '/images/icon-trash.png', category: 'system', isPinned: true, component: 'Trash' },
];

const DEFAULT_DESKTOP_ICONS: DesktopIcon[] = [
  { id: 'desk-finder', appId: 'finder', label: 'Finder', x: 20, y: 20 },
  { id: 'desk-code', appId: 'code', label: 'Code Studio', x: 20, y: 110 },
  { id: 'desk-terminal', appId: 'terminal', label: 'Terminal', x: 20, y: 200 },
  { id: 'desk-browser', appId: 'browser', label: 'Browser', x: 20, y: 290 },
  { id: 'desk-settings', appId: 'settings', label: 'Settings', x: 20, y: 380 },
];

const DEFAULT_FILE_SYSTEM: FileSystemItem[] = [
  { id: 'root', name: 'Home', type: 'folder', parentId: null, modifiedAt: new Date() },
  { id: 'documents', name: 'Documents', type: 'folder', parentId: 'root', modifiedAt: new Date() },
  { id: 'downloads', name: 'Downloads', type: 'folder', parentId: 'root', modifiedAt: new Date() },
  { id: 'projects', name: 'Projects', type: 'folder', parentId: 'root', modifiedAt: new Date() },
  { id: 'photos', name: 'Photos', type: 'folder', parentId: 'root', modifiedAt: new Date() },
  { id: 'welcome', name: 'welcome.txt', type: 'file', parentId: 'root', size: 1024, modifiedAt: new Date(), content: 'Welcome to ALFA OS!\n\nYour workspace, anywhere.\n\nGet started by exploring the apps in the dock below.' },
  { id: 'readme', name: 'README.md', type: 'file', parentId: 'projects', size: 2048, modifiedAt: new Date(), content: '# My Projects\n\nThis folder contains all your projects.\n\n## Getting Started\n\nOpen Code Studio to start coding.' },
  { id: 'todo', name: 'todo.txt', type: 'file', parentId: 'documents', size: 512, modifiedAt: new Date(), content: '- [ ] Learn ALFA OS\n- [ ] Build awesome projects\n- [ ] Share with friends' },
];

export const useOSStore = create<OSState>((set, get) => ({
  // View
  currentView: 'landing',
  setCurrentView: (view) => set({ currentView: view }),

  // Auth
  user: null,
  isAuthenticated: false,
  login: async (email, _password) => {
    // Simulated login
    await new Promise(resolve => setTimeout(resolve, 800));
    set({
      user: { id: '1', email, displayName: email.split('@')[0], plan: 'free' },
      isAuthenticated: true,
      currentView: 'desktop',
    });
    return true;
  },
  signup: async (email, _password, name) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    set({
      user: { id: '1', email, displayName: name, plan: 'free' },
      isAuthenticated: true,
      currentView: 'desktop',
    });
    return true;
  },
  logout: () => {
    set({ user: null, isAuthenticated: false, currentView: 'landing', windows: [] });
  },

  // Windows
  windows: [],
  activeWindowId: null,
  highestZIndex: 100,
  openWindow: (appId, title) => {
    const state = get();
    const existingWindow = state.windows.find(w => w.appId === appId && !w.isMinimized);
    if (existingWindow) {
      get().focusWindow(existingWindow.id);
      return;
    }
    const newZIndex = state.highestZIndex + 1;
    const newWindow: OSWindow = {
      id: `window-${Date.now()}`,
      appId,
      title,
      x: 80 + (state.windows.length * 30) % 200,
      y: 60 + (state.windows.length * 30) % 150,
      width: appId === 'code' ? 900 : appId === 'browser' ? 800 : 640,
      height: appId === 'code' ? 600 : appId === 'browser' ? 550 : 480,
      zIndex: newZIndex,
      isMinimized: false,
      isMaximized: false,
      isFocused: true,
    };
    set({
      windows: [...state.windows.map(w => ({ ...w, isFocused: false })), newWindow],
      activeWindowId: newWindow.id,
      highestZIndex: newZIndex,
    });
  },
  closeWindow: (windowId) => {
    const state = get();
    const filtered = state.windows.filter(w => w.id !== windowId);
    set({
      windows: filtered,
      activeWindowId: filtered.length > 0 ? filtered[filtered.length - 1].id : null,
    });
  },
  focusWindow: (windowId) => {
    const state = get();
    const newZIndex = state.highestZIndex + 1;
    set({
      windows: state.windows.map(w => ({
        ...w,
        isFocused: w.id === windowId,
        isMinimized: w.id === windowId ? false : w.isMinimized,
      })),
      activeWindowId: windowId,
      highestZIndex: newZIndex,
    });
    // Update the focused window's zIndex
    setTimeout(() => {
      set(s => ({
        windows: s.windows.map(w =>
          w.id === windowId ? { ...w, zIndex: newZIndex } : w
        ),
      }));
    }, 0);
  },
  minimizeWindow: (windowId) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, isMinimized: true, isFocused: false } : w
      ),
      activeWindowId: state.windows.find(w => w.id !== windowId && !w.isMinimized)?.id || null,
    }));
  },
  maximizeWindow: (windowId) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, isMaximized: true, x: 0, y: 32, width: window.innerWidth, height: window.innerHeight - 32 - 80 } : w
      ),
    }));
  },
  restoreWindow: (windowId) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, isMaximized: false, x: 80, y: 60, width: w.appId === 'code' ? 900 : w.appId === 'browser' ? 800 : 640, height: w.appId === 'code' ? 600 : w.appId === 'browser' ? 550 : 480 } : w
      ),
    }));
  },
  updateWindowPosition: (windowId, x, y) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, x, y } : w
      ),
    }));
  },
  updateWindowSize: (windowId, width, height) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, width, height } : w
      ),
    }));
  },

  // Apps
  apps: DEFAULT_APPS,

  // Desktop
  desktopIcons: DEFAULT_DESKTOP_ICONS,

  // File System
  fileSystem: DEFAULT_FILE_SYSTEM,
  currentFolderId: 'root',
  navigateToFolder: (folderId) => set({ currentFolderId: folderId }),
  createFolder: (name) => {
    const state = get();
    const newFolder: FileSystemItem = {
      id: `folder-${Date.now()}`,
      name,
      type: 'folder',
      parentId: state.currentFolderId,
      modifiedAt: new Date(),
    };
    set({ fileSystem: [...state.fileSystem, newFolder] });
  },
  createFile: (name, content = '') => {
    const state = get();
    const newFile: FileSystemItem = {
      id: `file-${Date.now()}`,
      name,
      type: 'file',
      parentId: state.currentFolderId,
      size: content.length,
      modifiedAt: new Date(),
      content,
    };
    set({ fileSystem: [...state.fileSystem, newFile] });
  },
  deleteItem: (itemId) => {
    set(state => ({
      fileSystem: state.fileSystem.filter(f => f.id !== itemId),
    }));
  },

  // Terminal
  terminalSessions: [{ id: 'term-1', title: 'bash', history: ['Welcome to ALFA Terminal', 'Type "help" for available commands', ''] }],
  activeTerminalSession: 'term-1',
  createTerminalSession: () => {
    const state = get();
    const newSession: TerminalSession = {
      id: `term-${Date.now()}`,
      title: `bash-${state.terminalSessions.length + 1}`,
      history: [''],
    };
    set({
      terminalSessions: [...state.terminalSessions, newSession],
      activeTerminalSession: newSession.id,
    });
  },
  closeTerminalSession: (sessionId) => {
    const state = get();
    const filtered = state.terminalSessions.filter(s => s.id !== sessionId);
    set({
      terminalSessions: filtered,
      activeTerminalSession: filtered.length > 0 ? filtered[0].id : null,
    });
  },
  setActiveTerminalSession: (sessionId) => set({ activeTerminalSession: sessionId }),
  addTerminalOutput: (sessionId, line) => {
    set(state => ({
      terminalSessions: state.terminalSessions.map(s =>
        s.id === sessionId ? { ...s, history: [...s.history, line] } : s
      ),
    }));
  },

  // Settings
  theme: 'dark',
  setTheme: (theme) => set({ theme }),
  wallpaper: '/images/wallpaper.jpg',
  setWallpaper: (wallpaper) => set({ wallpaper }),
  reduceMotion: false,
  setReduceMotion: (value) => set({ reduceMotion: value }),
  showDockLabels: true,
  setShowDockLabels: (value) => set({ showDockLabels: value }),

  // Notifications
  notifications: [],
  showNotification: (title, message, type = 'info') => {
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      createdAt: new Date(),
      read: false,
    };
    set(state => ({ notifications: [notif, ...state.notifications].slice(0, 20) }));
    setTimeout(() => {
      set(state => ({
        notifications: state.notifications.filter(n => n.id !== notif.id),
      }));
    }, 5000);
  },
  dismissNotification: (id) => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id),
    }));
  },
  clearNotifications: () => set({ notifications: [] }),

  // Context Menu
  contextMenu: null,
  showContextMenu: (x, y, type, targetId) => set({ contextMenu: { x, y, visible: true, type, targetId } }),
  hideContextMenu: () => set({ contextMenu: null }),

  // Clock
  currentTime: new Date(),
  updateClock: () => set({ currentTime: new Date() }),
}));
