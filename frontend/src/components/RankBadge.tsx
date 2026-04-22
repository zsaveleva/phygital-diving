import { motion } from 'framer-motion';
import clsx from 'clsx';

const RANKS: Record<string, { label: string; color: string; glow: string; emoji: string }> = {
  Bronze:   { label: 'Бронза',   color: 'from-amber-700 to-amber-500',   glow: 'rgba(180,83,9,0.5)',    emoji: '🥉' },
  Silver:   { label: 'Серебро',  color: 'from-slate-400 to-slate-200',   glow: 'rgba(148,163,184,0.5)', emoji: '🥈' },
  Gold:     { label: 'Золото',   color: 'from-yellow-500 to-amber-300',  glow: 'rgba(234,179,8,0.5)',   emoji: '🥇' },
  Platinum: { label: 'Платина',  color: 'from-teal-400 to-cyan-200',     glow: 'rgba(45,212,191,0.5)',  emoji: '💎' },
  Diamond:  { label: 'Диамант', color: 'from-cyan-glow to-neon-purple', glow: 'rgba(0,229,255,0.5)',   emoji: '💠' },
};

export default function RankBadge({ rank, rating, percentile }: { rank: string; rating: number; percentile: number }) {
  const r = RANKS[rank] ?? RANKS.Bronze;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className="glass rounded-2xl p-6 flex flex-col items-center gap-3"
      style={{ boxShadow: `0 0 40px ${r.glow}` }}
    >
      <div className="text-5xl">{r.emoji}</div>
      <div className={clsx('text-2xl font-display font-bold bg-gradient-to-br bg-clip-text text-transparent', r.color)}>
        {r.label}
      </div>
      <div className="text-4xl font-display font-black text-white">{rating.toLocaleString()}</div>
      <div className="text-sm text-white/50">Фиджитал-рейтинг</div>
      <div className="w-full h-2 bg-ocean-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentile, 100)}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className={clsx('h-full rounded-full bg-gradient-to-r', r.color)}
        />
      </div>
      <div className="text-xs text-white/40">Топ {100 - percentile}% игроков</div>
    </motion.div>
  );
}
