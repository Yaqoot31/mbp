import { useEffect } from 'react';
import { useOSStore } from '@/store/osStore';
import LandingPage from '@/sections/LandingPage';
import AuthPage from '@/sections/AuthPage';
import Desktop from '@/sections/Desktop';
import PricingPage from '@/sections/PricingPage';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const { currentView, updateClock } = useOSStore();

  useEffect(() => {
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, [updateClock]);

  // Check if user has a session
  useEffect(() => {
    const savedUser = localStorage.getItem('alfa_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        useOSStore.setState({ user, isAuthenticated: true });
      } catch { /* ignore */ }
    }
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#050505] text-white select-none">
      <AnimatePresence mode="wait">
        {currentView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            <LandingPage />
          </motion.div>
        )}
        {(currentView === 'login' || currentView === 'signup') && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            <AuthPage />
          </motion.div>
        )}
        {currentView === 'desktop' && (
          <motion.div
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="h-full w-full"
          >
            <Desktop />
          </motion.div>
        )}
        {currentView === 'pricing' && (
          <motion.div
            key="pricing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            <PricingPage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
