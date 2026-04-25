import { useOSStore } from '@/store/osStore';
import TopBar from '@/components/TopBar';
import Dock from '@/components/Dock';
import DesktopIcons from '@/components/DesktopIcons';
import WindowManager from '@/components/WindowManager';
import ContextMenu from '@/components/ContextMenu';
import NotificationToast from '@/components/NotificationToast';

export default function Desktop() {
  const { wallpaper, showContextMenu, hideContextMenu } = useOSStore();

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, 'desktop');
  };

  const handleClick = () => {
    hideContextMenu();
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onContextMenu={handleContextMenu}
      onClick={handleClick}
    >
      {/* Wallpaper Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${wallpaper})` }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Ambient glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Top Bar */}
      <TopBar />

      {/* Desktop Icons */}
      <DesktopIcons />

      {/* Window Manager - handles all open windows */}
      <WindowManager />

      {/* Dock */}
      <Dock />

      {/* Context Menu */}
      <ContextMenu />

      {/* Notifications */}
      <NotificationToast />
    </div>
  );
}
