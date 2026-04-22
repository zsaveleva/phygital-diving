import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import clsx from 'clsx';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  accent?: 'cyan' | 'blue' | 'purple' | 'green';
  delay?: number;
}

const accents = {
  cyan:   { bg: 'from-cyan-glow/20 to-cyan-glow/5',   icon: 'text-cyan-glow',   border: 'border-cyan-glow/20'   },
  blue:   { bg: 'from-ocean-400/20 to-ocean-400/5',   icon: 'text-ocean-300',   border: 'border-ocean-400/20'   },
  purple: { bg: 'from-neon-purple/20 to-neon-purple/5', icon: 'text-neon-purple', border: 'border-neon-purple/20' },
  green:  { bg: 'from-emerald-400/20 to-emerald-400/5', icon: 'text-emerald-400', border: 'border-emerald-400/20' },
};

export default function StatCard({ title, value, subtitle, icon, accent = 'cyan', delay = 0 }: Props) {
  const a = accents[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={clsx('glass rounded-2xl p-5 card-hover', a.border)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={clsx('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center', a.bg)}>
          <span className={a.icon}>{icon}</span>
        </div>
      </div>
      <div className={clsx('text-3xl font-display font-bold mb-1', a.icon)}>{value}</div>
      <div className="text-sm font-medium text-white/70">{title}</div>
      {subtitle && <div className="text-xs text-white/40 mt-1">{subtitle}</div>}
    </motion.div>
  );
}
