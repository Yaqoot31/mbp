import { useOSStore } from '@/store/osStore';
import { AnimatePresence } from 'framer-motion';
import Window from './Window';

export default function WindowManager() {
  const { windows } = useOSStore();

  return (
    <div className="absolute inset-0 pt-8 pb-20 pointer-events-none">
      <AnimatePresence>
        {windows.map((win) => (
          <div key={win.id} className="pointer-events-auto">
            <Window window={win} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
