import { motion } from 'framer-motion';
import { SparklesIcon } from '@heroicons/react/24/solid';

export function Header() {
  return (
    <header className="relative mb-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb orb-gold w-[500px] h-[500px] -top-48 -left-24 animate-float" />
        <div className="orb orb-electric w-[400px] h-[400px] -top-32 right-0 animate-float animate-delay-300" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gold-500/30 blur-xl rounded-full" />
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center rotate-3 shadow-lg">
              <SparklesIcon className="w-6 h-6 text-void-950" />
            </div>
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-void-100">
            Uplane
          </span>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-void-100">Transform your</span>
            <br />
            <span className="text-shine">images instantly</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-void-400 max-w-xl mx-auto leading-relaxed">
            Drop an image, remove its background, and flip it horizontally — 
            all in one seamless workflow.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          {[
            { label: 'AI Background Removal', color: 'bg-jade-500' },
            { label: 'Horizontal Flip', color: 'bg-electric-500' },
            { label: 'Instant Download', color: 'bg-gold-500' },
          ].map((feature, i) => (
            <div
              key={feature.label}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-void-800/50 border border-void-700/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${feature.color}`} />
              <span className="text-sm text-void-300 font-medium">{feature.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </header>
  );
}
