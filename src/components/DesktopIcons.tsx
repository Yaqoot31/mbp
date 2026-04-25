import { useOSStore } from '@/store/osStore';
import { motion } from 'framer-motion';

export default function DesktopIcons() {
  const { desktopIcons, apps, openWindow } = useOSStore();

  const getAppIcon = (appId: string) => {
    return apps.find(a => a.id === appId)?.icon || '/images/icon-finder.png';
  };

  return (
    <div className="absolute top-10 left-0 bottom-24 w-28 p-2 flex flex-col gap-1 z-[100]">
      {desktopIcons.map((icon, index) => (
        <motion.button
          key={icon.id}
          className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/10 transition-colors group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * index, duration: 0.3 }}
          onClick={() => openWindow(icon.appId, icon.label)}
          onDoubleClick={() => openWindow(icon.appId, icon.label)}
        >
          <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
            <img
              src={getAppIcon(icon.appId)}
              alt={icon.label}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <span className="text-[11px] text-white text-shadow px-1.5 py-0.5 rounded group-hover:bg-blue-500/80 transition-colors max-w-full truncate">
            {icon.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
