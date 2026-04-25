import { useState } from 'react';
import { useOSStore } from '@/store/osStore';
import {
  Wifi, Bluetooth, Globe, Bell, Volume2, Moon, Sun, Monitor,
  User, Shield, Keyboard, Paintbrush, HardDrive, ChevronRight,
  Search, Eye, Accessibility
} from 'lucide-react';
type SettingsTab = 'general' | 'appearance' | 'privacy' | 'storage' | 'accessibility';

interface SettingsProps {
  windowId: string;
}

export default function Settings({}: SettingsProps) {
  const { theme, setTheme, wallpaper, reduceMotion, setReduceMotion, user, logout } = useOSStore();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'general' as SettingsTab, label: 'General', icon: Monitor },
    { id: 'appearance' as SettingsTab, label: 'Appearance', icon: Paintbrush },
    { id: 'privacy' as SettingsTab, label: 'Privacy & Security', icon: Shield },
    { id: 'storage' as SettingsTab, label: 'Storage', icon: HardDrive },
    { id: 'accessibility' as SettingsTab, label: 'Accessibility', icon: Accessibility },
  ];

  const filteredTabs = searchQuery
    ? tabs.filter(t => t.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : tabs;

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">General</h2>
              <p className="text-sm text-gray-500">Basic system settings and preferences</p>
            </div>

            <div className="space-y-2">
              <SettingRow icon={Wifi} label="Wi-Fi" description="Connected to ALFA-Network">
                <div className="w-10 h-5 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                </div>
              </SettingRow>
              <SettingRow icon={Bluetooth} label="Bluetooth" description="On">
                <div className="w-10 h-5 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                </div>
              </SettingRow>
              <SettingRow icon={Globe} label="Language & Region" description="English (US)">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
              <SettingRow icon={Bell} label="Notifications" description="Show all notifications">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
              <SettingRow icon={Volume2} label="Sound" description="Output volume 75%">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
            </div>

            {user && (
              <>
                <div className="border-t border-white/5 pt-4">
                  <h3 className="text-sm font-medium mb-3">Account</h3>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-lg font-bold">
                      {user.displayName[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{user.displayName}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      <p className="text-xs text-blue-400 capitalize">{user.plan} Plan</p>
                    </div>
                    <button
                      className="px-3 py-1.5 text-xs rounded bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                      onClick={logout}
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">Appearance</h2>
              <p className="text-sm text-gray-500">Customize the look and feel of ALFA OS</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    className={`p-3 rounded-lg border transition-all ${theme === 'dark' ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:border-white/20'}`}
                    onClick={() => setTheme('dark')}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-xs">Dark</span>
                  </button>
                  <button
                    className={`p-3 rounded-lg border transition-all ${theme === 'light' ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:border-white/20'}`}
                    onClick={() => setTheme('light')}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-xs">Light</span>
                  </button>
                  <button
                    className={`p-3 rounded-lg border transition-all ${theme === 'auto' ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:border-white/20'}`}
                    onClick={() => setTheme('auto')}
                  >
                    <Monitor className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-xs">Auto</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <label className="text-sm font-medium mb-2 block">Wallpaper</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    className={`aspect-video rounded-lg border-2 overflow-hidden transition-all ${wallpaper === '/images/wallpaper.jpg' ? 'border-blue-500' : 'border-transparent'}`}
                    onClick={() => useOSStore.getState().setWallpaper('/images/wallpaper.jpg')}
                  >
                    <img src="/images/wallpaper.jpg" alt="Default" className="w-full h-full object-cover" />
                  </button>
                  <button
                    className={`aspect-video rounded-lg border-2 overflow-hidden transition-all ${wallpaper === 'gradient' ? 'border-blue-500' : 'border-transparent'} bg-gradient-to-br from-blue-900 via-purple-900 to-black`}
                    onClick={() => useOSStore.getState().setWallpaper('gradient')}
                  />
                  <button
                    className={`aspect-video rounded-lg border-2 overflow-hidden transition-all ${wallpaper === 'solid' ? 'border-blue-500' : 'border-transparent'} bg-[#050505]`}
                    onClick={() => useOSStore.getState().setWallpaper('solid')}
                  />
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <SettingRow icon={Eye} label="Reduce Motion" description="Minimize animations">
                  <button
                    className={`w-10 h-5 rounded-full relative transition-colors ${reduceMotion ? 'bg-blue-500' : 'bg-white/20'}`}
                    onClick={() => setReduceMotion(!reduceMotion)}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${reduceMotion ? 'right-0.5' : 'left-0.5'}`} />
                  </button>
                </SettingRow>
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">Privacy & Security</h2>
              <p className="text-sm text-gray-500">Manage your data and security settings</p>
            </div>

            <div className="space-y-2">
              <SettingRow icon={Shield} label="FileVault" description="Disk encryption is on">
                <div className="w-10 h-5 bg-blue-500 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                </div>
              </SettingRow>
              <SettingRow icon={User} label="Password" description="Change your password">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
              <SettingRow icon={Bell} label="App Permissions" description="Manage app access">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
            </div>

            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <p className="text-sm text-blue-300">
                <Shield className="w-4 h-4 inline mr-2" />
                Your data is stored locally in your browser. ALFA OS does not collect personal information.
              </p>
            </div>
          </div>
        );

      case 'storage':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">Storage</h2>
              <p className="text-sm text-gray-500">Manage your disk space</p>
            </div>

            <div className="p-4 rounded-lg bg-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Used Space</span>
                <span className="text-sm text-gray-500">2.1 GB of 5 GB</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>

            <div className="space-y-2">
              <StorageRow label="Documents" size="850 MB" percent={40} color="bg-blue-500" />
              <StorageRow label="Projects" size="620 MB" percent={30} color="bg-purple-500" />
              <StorageRow label="Media" size="380 MB" percent={18} color="bg-green-500" />
              <StorageRow label="System" size="250 MB" percent={12} color="bg-gray-500" />
            </div>
          </div>
        );

      case 'accessibility':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">Accessibility</h2>
              <p className="text-sm text-gray-500">Make ALFA OS work better for you</p>
            </div>

            <div className="space-y-2">
              <SettingRow icon={Eye} label="Reduce Motion" description={reduceMotion ? 'On' : 'Off'}>
                <button
                  className={`w-10 h-5 rounded-full relative transition-colors ${reduceMotion ? 'bg-blue-500' : 'bg-white/20'}`}
                  onClick={() => setReduceMotion(!reduceMotion)}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${reduceMotion ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </SettingRow>
              <SettingRow icon={Keyboard} label="Keyboard" description="Keyboard shortcuts and navigation">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
              <SettingRow icon={Volume2} label="Sound" description="Hearing assistance features">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </SettingRow>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-52 border-r border-white/5 bg-[#1a1a1a]/30 flex flex-col">
        <div className="p-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
            <input
              type="text"
              placeholder="Search Settings"
              className="w-full bg-white/5 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          {filteredTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2.5 transition-colors ${
                  activeTab === tab.id ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-300'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto custom-scrollbar p-6">
        {renderContent()}
      </div>
    </div>
  );
}

function SettingRow({ icon: Icon, label, description, children }: { icon: React.ComponentType<{ className?: string }>; label: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
      <Icon className="w-5 h-5 text-gray-500 group-hover:text-gray-400" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      {children}
    </div>
  );
}

function StorageRow({ label, size, percent, color }: { label: string; size: string; percent: number; color: string }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className="flex-1 text-sm">{label}</span>
      <span className="text-xs text-gray-500 w-16 text-right">{size}</span>
      <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
