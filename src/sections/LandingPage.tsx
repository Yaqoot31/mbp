import { useOSStore } from '@/store/osStore';
import { motion } from 'framer-motion';
import {
  ArrowRight, Globe, Terminal, Code2, Shield, Zap,
  Cloud, Cpu, Users, Star
} from 'lucide-react';

export default function LandingPage() {
  const { setCurrentView } = useOSStore();

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg">ALFA OS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#apps" className="hover:text-white transition-colors">Apps</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="text-sm text-gray-400 hover:text-white transition-colors"
              onClick={() => setCurrentView('login')}
            >
              Sign In
            </button>
            <button
              className="text-sm px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors"
              onClick={() => setCurrentView('signup')}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6">
              <Star className="w-3 h-3" />
              Your workspace, anywhere
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              The Browser
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Operating System
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              ALFA OS brings the power of a desktop environment to your browser. Code, browse, create, and manage files — all from one powerful interface.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                className="px-8 py-3.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition-all text-sm font-medium flex items-center gap-2 hover:scale-105 active:scale-95"
                onClick={() => setCurrentView('signup')}
              >
                Launch ALFA OS <ArrowRight className="w-4 h-4" />
              </button>
              <button
                className="px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-sm font-medium border border-white/10 hover:scale-105 active:scale-95"
                onClick={() => setCurrentView('login')}
              >
                Sign In
              </button>
            </div>
          </motion.div>

          {/* Hero Image / Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="relative rounded-2xl overflow-hidden window-shadow border border-white/10">
              <img
                src="/images/wallpaper.jpg"
                alt="ALFA OS Desktop"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                    <img src="/images/icon-finder.png" alt="Finder" className="w-full h-full" />
                  </div>
                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                    <img src="/images/icon-terminal.png" alt="Terminal" className="w-full h-full" />
                  </div>
                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                    <img src="/images/icon-code.png" alt="Code" className="w-full h-full" />
                  </div>
                </div>
                <div className="glass px-3 py-1.5 rounded-full text-xs">
                  ALFA OS Desktop
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A complete desktop experience with powerful apps, file management, and developer tools.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Globe}
              title="Web-Based"
              description="No installation required. Access your OS from any device with a modern browser."
              delay={0}
            />
            <FeatureCard
              icon={Terminal}
              title="Built-in Terminal"
              description="Full-featured terminal with bash commands, file operations, and system info."
              delay={0.1}
            />
            <FeatureCard
              icon={Code2}
              title="Code Editor"
              description="Write and run code with syntax highlighting for HTML, CSS, and JavaScript."
              delay={0.2}
            />
            <FeatureCard
              icon={Shield}
              title="Secure"
              description="Your data stays in your browser. No server-side storage of personal files."
              delay={0.3}
            />
            <FeatureCard
              icon={Zap}
              title="Lightning Fast"
              description="Optimized performance with instant app launching and smooth animations."
              delay={0.4}
            />
            <FeatureCard
              icon={Cloud}
              title="Cloud Ready"
              description="Designed for the future with cloud sync and collaboration features coming soon."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Apps Showcase */}
      <section id="apps" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Apps</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Built-in applications for productivity, development, and communication.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AppShowcase
              icon="/images/icon-finder.png"
              name="Finder"
              description="File management with folders, search, and organization tools."
            />
            <AppShowcase
              icon="/images/icon-terminal.png"
              name="Terminal"
              description="Command-line interface with bash commands and session management."
            />
            <AppShowcase
              icon="/images/icon-code.png"
              name="Code Studio"
              description="Code editor with syntax highlighting and live preview."
            />
            <AppShowcase
              icon="/images/icon-browser.png"
              name="Browser"
              description="Built-in web browser for seamless internet access."
            />
            <AppShowcase
              icon="/images/icon-notes.png"
              name="Notes"
              description="Rich text note-taking with search and organization."
            />
            <AppShowcase
              icon="/images/icon-calendar.png"
              name="Calendar"
              description="Full-featured calendar with monthly and weekly views."
            />
            <AppShowcase
              icon="/images/icon-messages.png"
              name="Messages"
              description="Chat and messaging with real-time conversations."
            />
            <AppShowcase
              icon="/images/icon-settings.png"
              name="Settings"
              description="System preferences, themes, and account management."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-12 text-center border border-white/10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Experience ALFA OS?</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Join thousands of developers, students, and creators who are already using ALFA OS as their workspace.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                className="px-8 py-3.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition-all text-sm font-medium flex items-center gap-2 hover:scale-105 active:scale-95"
                onClick={() => setCurrentView('signup')}
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </button>
              <button
                className="px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-sm font-medium border border-white/10 hover:scale-105 active:scale-95"
                onClick={() => setCurrentView('pricing')}
              >
                View Pricing
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-6">No credit card required. Free forever.</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Cpu className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold">ALFA OS</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span>Your workspace, anywhere.</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <Users className="w-4 h-4" />
              <span>Built for the future of work</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, delay }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group"
    >
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function AppShowcase({ icon, name, description }: { icon: string; name: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group"
    >
      <div className="w-12 h-12 rounded-xl overflow-hidden mb-3 group-hover:scale-105 transition-transform">
        <img src={icon} alt={name} className="w-full h-full" />
      </div>
      <h3 className="font-medium text-sm mb-1">{name}</h3>
      <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}
