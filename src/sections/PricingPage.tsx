import { useOSStore } from '@/store/osStore';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Cpu, Zap, Crown, Building2 } from 'lucide-react';

export default function PricingPage() {
  const { setCurrentView } = useOSStore();

  const plans = [
    {
      name: 'Free',
      description: 'For personal use and exploration',
      price: '$0',
      period: 'forever',
      icon: Cpu,
      features: [
        'Full desktop experience',
        '5 GB cloud storage',
        'All built-in apps',
        'Terminal access',
        'Code editor',
        'Community support',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      description: 'For power users and developers',
      price: '$9',
      period: 'per month',
      icon: Zap,
      features: [
        'Everything in Free',
        '100 GB cloud storage',
        'Custom themes',
        'Priority support',
        'Advanced terminal',
        'Git integration',
        'Docker containers',
        'API access',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
    },
    {
      name: 'Team',
      description: 'For teams and organizations',
      price: '$29',
      period: 'per user / month',
      icon: Building2,
      features: [
        'Everything in Pro',
        'Unlimited storage',
        'Team collaboration',
        'Shared workspaces',
        'Admin controls',
        'SSO integration',
        'Audit logs',
        'Dedicated support',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4">
        <button
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          onClick={() => setCurrentView('landing')}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium mb-6">
            <Crown className="w-3 h-3" />
            Simple, transparent pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Start free and upgrade when you need more power. All plans include the full ALFA OS experience.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl p-6 ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-blue-500/10 to-purple-500/10 border-2 border-blue-500/30'
                    : 'bg-white/[0.02] border border-white/5 hover:border-white/10'
                } transition-all`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-blue-500 text-xs font-medium">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    plan.highlighted ? 'bg-blue-500/20' : 'bg-white/5'
                  }`}>
                    <Icon className={`w-5 h-5 ${plan.highlighted ? 'text-blue-400' : 'text-gray-400'}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                  <p className="text-sm text-gray-500">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 text-sm ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-blue-400' : 'text-gray-500'}`} />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] ${
                    plan.highlighted
                      ? 'bg-blue-500 hover:bg-blue-600'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'
                  }`}
                  onClick={() => plan.name === 'Team' ? setCurrentView('landing') : setCurrentView('signup')}
                >
                  {plan.cta}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 max-w-2xl mx-auto"
        >
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FAQItem
              question="Can I use ALFA OS for free?"
              answer="Yes! The Free plan gives you access to the full desktop experience with 5 GB of storage. Upgrade only when you need more."
            />
            <FAQItem
              question="How do I cancel my subscription?"
              answer="You can cancel anytime from your Settings. Your access continues until the end of your billing period."
            />
            <FAQItem
              question="Is my data secure?"
              answer="Absolutely. ALFA OS stores your files locally in your browser by default. Cloud sync uses end-to-end encryption."
            />
            <FAQItem
              question="Can I use ALFA OS on mobile?"
              answer="Yes! ALFA OS is fully responsive and works on any device with a modern web browser."
            />
          </div>
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-500 text-sm">
            Questions? Reach out to us at{' '}
            <a href="mailto:support@alfaos.dev" className="text-blue-400 hover:text-blue-300">
              support@alfaos.dev
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
      <h3 className="font-medium mb-2">{question}</h3>
      <p className="text-sm text-gray-500">{answer}</p>
    </div>
  );
}
