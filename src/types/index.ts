export interface OSWindow {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
}

export interface OSApp {
  id: string;
  name: string;
  icon: string;
  category: 'system' | 'productivity' | 'development' | 'media';
  isPinned: boolean;
  component: string;
}

export interface DesktopIcon {
  id: string;
  appId: string;
  label: string;
  x: number;
  y: number;
}

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  size?: number;
  modifiedAt: Date;
  content?: string;
  icon?: string;
}

export interface TerminalSession {
  id: string;
  title: string;
  history: string[];
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'team';
}

export type OSView = 'landing' | 'login' | 'signup' | 'desktop' | 'pricing';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  createdAt: Date;
  read: boolean;
}
