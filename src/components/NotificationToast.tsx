import { useOSStore } from '@/store/osStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const iconMap = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
};

const colorMap = {
  info: 'text-blue-400',
  success: 'text-green-400',
  warning: 'text-amber-400',
  error: 'text-red-400',
};

export default function NotificationToast() {
  const { notifications, dismissNotification } = useOSStore();

  return (
    <div className="fixed top-10 right-4 z-[99999] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notif) => {
          const Icon = iconMap[notif.type];
          const colorClass = colorMap[notif.type];
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="pointer-events-auto glass-panel rounded-xl px-4 py-3 min-w-[280px] max-w-[360px] shadow-2xl"
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 mt-0.5 ${colorClass} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{notif.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{notif.message}</p>
                </div>
                <button
                  className="text-gray-500 hover:text-white transition-colors flex-shrink-0"
                  onClick={() => dismissNotification(notif.id)}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
