import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Waves, Gamepad2, Activity, Trophy, Plus, Trash2,
  User, Flame, Clock, ArrowDown, Target, Zap, BarChart3, Calendar
} from 'lucide-react';
import { divesApi, cyberApi, trainingApi, statsApi } from '../api/dives';
import { useAuthStore } from '../store/authStore';
import StatCard from '../components/StatCard';
import RankBadge from '../components/RankBadge';
import BubbleBackground from '../components/BubbleBackground';
import type { DiveSession, CyberSession } from '../types';

type Tab = 'overview' | 'dives' | 'cyber' | 'training';

const GAME_MODES: Record<string, string> = {
  simulation: 'Симуляция погружения',
  vr_dive: 'VR-дайвинг',
  underwater_nav: 'Навигация под водой',
  obstacle_course: 'Полоса препятствий',
};

const DIVE_TYPES: Record<string, string> = {
  recreational: 'Рекреационный',
  technical: 'Технический',
  freediving: 'Фридайвинг',
  night: 'Ночной',
};

const ACTIVITY_TYPES: Record<string, string> = {
  pool: 'Бассейн',
  open_water: 'Открытая вода',
  gym: 'Тренажёрный зал',
  cyber: 'Киберспорт',
  theory: 'Теория',
};

function formatMinutes(m: number) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return h > 0 ? `${h}ч ${min}м` : `${min}м`;
}

/* ── Add Dive Modal ── */
function AddDiveModal({ onClose, onSave }: { onClose: () => void; onSave: (d: any) => void }) {
  const [form, setForm] = useState({
    title: '', location: '', dive_date: new Date().toISOString().slice(0, 16),
    duration_minutes: 30, max_depth: 10, avg_depth: '', water_temp: '',
    visibility: '', dive_type: 'recreational', notes: '', buddy: '',
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const labelClass = 'block text-xs font-medium text-white/60 mb-1.5';
  const inputClass = 'w-full px-3 py-2.5 rounded-lg bg-ocean-800/70 border border-ocean-600/40 text-white text-sm placeholder-white/20 outline-none focus:border-cyan-glow/50 focus:ring-1 focus:ring-cyan-glow/20 transition-all';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 glass rounded-2xl p-6 w-full max-w-lg border border-cyan-glow/20 max-h-[90vh] overflow-y-auto"
      >
        <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
          <Waves className="w-5 h-5 text-cyan-glow" /> Новое погружение
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={labelClass}>Название *</label>
            <input type="text" required placeholder="Утреннее погружение" value={form.title} onChange={set('title')} className={inputClass} />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>Место</label>
            <input type="text" placeholder="Финский залив" value={form.location} onChange={set('location')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Дата и время *</label>
            <input type="datetime-local" value={form.dive_date} onChange={set('dive_date')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Тип погружения</label>
            <select value={form.dive_type} onChange={set('dive_type')} className={inputClass}>
              {Object.entries(DIVE_TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Длительность (мин) *</label>
            <input type="number" min={1} value={form.duration_minutes} onChange={set('duration_minutes')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Макс. глубина (м) *</label>
            <input type="number" min={0} step={0.1} value={form.max_depth} onChange={set('max_depth')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Ср. глубина (м)</label>
            <input type="number" min={0} step={0.1} placeholder="-" value={form.avg_depth} onChange={set('avg_depth')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Темп. воды (°C)</label>
            <input type="number" step={0.1} placeholder="-" value={form.water_temp} onChange={set('water_temp')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Видимость (м)</label>
            <input type="number" step={0.1} placeholder="-" value={form.visibility} onChange={set('visibility')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Напарник</label>
            <input type="text" placeholder="@buddy" value={form.buddy} onChange={set('buddy')} className={inputClass} />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>Заметки</label>
            <textarea rows={2} placeholder="Условия, наблюдения..." value={form.notes} onChange={set('notes')}
              className={`${inputClass} resize-none`} />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-ocean-600/40 text-white/60 hover:text-white hover:border-ocean-400/60 transition-all text-sm">
            Отмена
          </button>
          <button
            onClick={() => {
              if (!form.title || !form.dive_date) return;
              onSave({
                ...form,
                dive_date: new Date(form.dive_date).toISOString(),
                duration_minutes: Number(form.duration_minutes),
                max_depth: Number(form.max_depth),
                avg_depth: form.avg_depth ? Number(form.avg_depth) : null,
                water_temp: form.water_temp ? Number(form.water_temp) : null,
                visibility: form.visibility ? Number(form.visibility) : null,
              });
            }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-ocean-500 to-cyan-glow text-white font-semibold text-sm hover:from-ocean-400 transition-all"
          >
            Сохранить
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Add Cyber Modal ── */
function AddCyberModal({ onClose, onSave }: { onClose: () => void; onSave: (d: any) => void }) {
  const [form, setForm] = useState({
    game_mode: 'simulation', session_date: new Date().toISOString().slice(0, 16),
    duration_minutes: 45, score: 0, accuracy: '', level_reached: 1,
    is_ranked: false, rank_points_delta: 0, notes: '',
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  const inputClass = 'w-full px-3 py-2.5 rounded-lg bg-ocean-800/70 border border-ocean-600/40 text-white text-sm placeholder-white/20 outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/20 transition-all';
  const labelClass = 'block text-xs font-medium text-white/60 mb-1.5';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 glass rounded-2xl p-6 w-full max-w-md border border-neon-purple/20 max-h-[90vh] overflow-y-auto"
      >
        <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
          <Gamepad2 className="w-5 h-5 text-neon-purple" /> Новая сессия
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={labelClass}>Режим игры</label>
            <select value={form.game_mode} onChange={set('game_mode')} className={inputClass}>
              {Object.entries(GAME_MODES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Дата *</label>
            <input type="datetime-local" value={form.session_date} onChange={set('session_date')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Длительность (мин)</label>
            <input type="number" min={1} value={form.duration_minutes} onChange={set('duration_minutes')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Счёт</label>
            <input type="number" min={0} value={form.score} onChange={set('score')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Точность (%)</label>
            <input type="number" min={0} max={100} placeholder="-" value={form.accuracy} onChange={set('accuracy')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Достигнутый уровень</label>
            <input type="number" min={1} value={form.level_reached} onChange={set('level_reached')} className={inputClass} />
          </div>
          <div className="flex items-center gap-3 col-span-1">
            <input type="checkbox" id="ranked" checked={form.is_ranked} onChange={set('is_ranked')} className="w-4 h-4 accent-neon-purple" />
            <label htmlFor="ranked" className="text-sm text-white/70">Рейтинговый</label>
          </div>
          <div className="col-span-2">
            <label className={labelClass}>Заметки</label>
            <textarea rows={2} value={form.notes} onChange={set('notes')} className={`${inputClass} resize-none`} />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-ocean-600/40 text-white/60 hover:text-white transition-all text-sm">
            Отмена
          </button>
          <button
            onClick={() => onSave({
              ...form,
              session_date: new Date(form.session_date).toISOString(),
              duration_minutes: Number(form.duration_minutes),
              score: Number(form.score),
              accuracy: form.accuracy ? Number(form.accuracy) : null,
              level_reached: Number(form.level_reached),
              rank_points_delta: Number(form.rank_points_delta),
            })}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple/80 to-ocean-400 text-white font-semibold text-sm hover:from-neon-purple transition-all"
          >
            Сохранить
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Add Training Modal ── */
function AddTrainingModal({ onClose, onSave }: { onClose: () => void; onSave: (d: any) => void }) {
  const [form, setForm] = useState({
    activity_type: 'pool', title: '', log_date: new Date().toISOString().slice(0, 10),
    duration_minutes: 60, intensity: 5, notes: '',
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const inputClass = 'w-full px-3 py-2.5 rounded-lg bg-ocean-800/70 border border-ocean-600/40 text-white text-sm placeholder-white/20 outline-none focus:border-emerald-400/50 transition-all';
  const labelClass = 'block text-xs font-medium text-white/60 mb-1.5';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 glass rounded-2xl p-6 w-full max-w-md border border-emerald-400/20"
      >
        <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-400" /> Запись тренировки
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={labelClass}>Название *</label>
            <input type="text" required placeholder="Тренировка в бассейне" value={form.title} onChange={set('title')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Тип</label>
            <select value={form.activity_type} onChange={set('activity_type')} className={inputClass}>
              {Object.entries(ACTIVITY_TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Дата *</label>
            <input type="date" value={form.log_date} onChange={set('log_date')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Длительность (мин)</label>
            <input type="number" min={1} value={form.duration_minutes} onChange={set('duration_minutes')} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Интенсивность (1–10): {form.intensity}</label>
            <input type="range" min={1} max={10} value={form.intensity} onChange={set('intensity')}
              className="w-full accent-emerald-400 mt-2" />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>Заметки</label>
            <textarea rows={2} value={form.notes} onChange={set('notes')} className={`${inputClass} resize-none`} />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-ocean-600/40 text-white/60 text-sm transition-all hover:text-white">
            Отмена
          </button>
          <button
            onClick={() => { if (form.title) onSave({ ...form, duration_minutes: Number(form.duration_minutes), intensity: Number(form.intensity) }); }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-400 text-white font-semibold text-sm"
          >
            Сохранить
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ════════════════════════════════════════
   DASHBOARD
════════════════════════════════════════ */
export default function Dashboard() {
  const { user } = useAuthStore();
  const [tab, setTab] = useState<Tab>('overview');
  const [modal, setModal] = useState<null | 'dive' | 'cyber' | 'training'>(null);
  const qc = useQueryClient();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: statsApi.dashboard,
  });
  const { data: dives = [] } = useQuery({ queryKey: ['dives'], queryFn: () => divesApi.list() });
  const { data: cyberSessions = [] } = useQuery({ queryKey: ['cyber'], queryFn: () => cyberApi.list() });
  const { data: trainings = [] } = useQuery({ queryKey: ['training'], queryFn: () => trainingApi.list() });

  const addDive = useMutation({
    mutationFn: divesApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['dives'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); setModal(null); },
  });
  const delDive = useMutation({
    mutationFn: divesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['dives'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });
  const addCyber = useMutation({
    mutationFn: cyberApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cyber'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); setModal(null); },
  });
  const delCyber = useMutation({
    mutationFn: cyberApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cyber'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });
  const addTraining = useMutation({
    mutationFn: trainingApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['training'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); setModal(null); },
  });
  const delTraining = useMutation({
    mutationFn: trainingApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['training'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Обзор', icon: <BarChart3 className="w-4 h-4" /> },
    { key: 'dives', label: 'Погружения', icon: <Waves className="w-4 h-4" /> },
    { key: 'cyber', label: 'Киберспорт', icon: <Gamepad2 className="w-4 h-4" /> },
    { key: 'training', label: 'Тренировки', icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen relative pt-16">
      <BubbleBackground count={10} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative z-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-glow/30 to-ocean-600 flex items-center justify-center glow-cyan">
              <User className="w-7 h-7 text-cyan-glow" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-black text-white">
                Привет, {user?.full_name || user?.username}!
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-ocean-600/40 border border-ocean-400/30 text-ocean-200">
                  {user?.certification_level}
                </span>
                {stats && (
                  <span className="text-xs text-white/40 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-orange-400" />
                    {stats.streak_days} дней streak
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 glass rounded-xl border border-ocean-600/30 mb-8 w-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === t.key
                  ? 'bg-ocean-600 text-cyan-glow shadow-lg'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {t.icon}
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {tab === 'overview' && (
          <AnimatePresence mode="wait">
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {statsLoading ? (
                <div className="flex items-center justify-center py-20 text-white/40">Загрузка...</div>
              ) : stats ? (
                <div className="space-y-8">
                  {/* Top row: rank + quick stats */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                      <RankBadge rank={stats.rank} rating={stats.phygital_rating} percentile={stats.rank_percentile} />
                    </div>
                    <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
                      <StatCard title="Погружений" value={stats.total_dives} icon={<Waves className="w-5 h-5" />} accent="cyan" delay={0.1} />
                      <StatCard title="Время под водой" value={formatMinutes(stats.total_dive_time)} icon={<Clock className="w-5 h-5" />} accent="blue" delay={0.2} />
                      <StatCard title="Макс. глубина" value={`${stats.max_depth_ever}м`} icon={<ArrowDown className="w-5 h-5" />} accent="cyan" delay={0.3} />
                      <StatCard title="Cyber-сессий" value={stats.total_cyber_sessions} icon={<Gamepad2 className="w-5 h-5" />} accent="purple" delay={0.4} />
                      <StatCard title="Лучший счёт" value={stats.best_cyber_score} icon={<Target className="w-5 h-5" />} accent="purple" delay={0.5} />
                      <StatCard title="Достижения" value={stats.achievements_count} icon={<Trophy className="w-5 h-5" />} accent="green" delay={0.6} />
                    </div>
                  </div>

                  {/* Recent activity */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Last dives */}
                    <div className="glass rounded-2xl p-5 border border-cyan-glow/15">
                      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Waves className="w-4 h-4 text-cyan-glow" /> Последние погружения
                      </h3>
                      {dives.length === 0 ? (
                        <p className="text-white/40 text-sm text-center py-4">Нет записей</p>
                      ) : (
                        <div className="space-y-2">
                          {dives.slice(0, 4).map((d: DiveSession) => (
                            <div key={d.id} className="flex items-center justify-between py-2 border-b border-ocean-700/30 last:border-0">
                              <div>
                                <div className="text-sm font-medium text-white">{d.title}</div>
                                <div className="text-xs text-white/40">{d.location || '—'} · {new Date(d.dive_date).toLocaleDateString('ru')}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-cyan-glow font-bold">{d.max_depth}м</div>
                                <div className="text-xs text-white/40">{d.duration_minutes} мин</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Last cyber */}
                    <div className="glass rounded-2xl p-5 border border-neon-purple/15">
                      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Gamepad2 className="w-4 h-4 text-neon-purple" /> Последние сессии
                      </h3>
                      {cyberSessions.length === 0 ? (
                        <p className="text-white/40 text-sm text-center py-4">Нет записей</p>
                      ) : (
                        <div className="space-y-2">
                          {cyberSessions.slice(0, 4).map((c: CyberSession) => (
                            <div key={c.id} className="flex items-center justify-between py-2 border-b border-ocean-700/30 last:border-0">
                              <div>
                                <div className="text-sm font-medium text-white">{GAME_MODES[c.game_mode] || c.game_mode}</div>
                                <div className="text-xs text-white/40">{new Date(c.session_date).toLocaleDateString('ru')} {c.is_ranked && '· Рейтинговый'}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-neon-purple font-bold">{c.score}</div>
                                <div className="text-xs text-white/40">{c.accuracy != null ? `${c.accuracy}%` : '—'}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Phygital rating breakdown */}
                  <div className="glass rounded-2xl p-5 border border-ocean-400/15">
                    <h3 className="font-bold text-white mb-5 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-400" /> Структура рейтинга
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: 'Дайвинг', pts: dives.reduce((s: number, d: DiveSession) => s + d.points_earned, 0), color: 'bg-cyan-glow', icon: <Waves className="w-4 h-4 text-cyan-glow" /> },
                        { label: 'Киберспорт', pts: cyberSessions.reduce((s: number, c: CyberSession) => s + c.points_earned, 0), color: 'bg-neon-purple', icon: <Gamepad2 className="w-4 h-4 text-neon-purple" /> },
                        { label: 'Тренировки', pts: trainings.reduce((s: number, t: any) => s + t.points_earned, 0), color: 'bg-emerald-400', icon: <Activity className="w-4 h-4 text-emerald-400" /> },
                      ].map((item) => {
                        const pct = stats.phygital_rating > 0 ? (item.pts / stats.phygital_rating) * 100 : 0;
                        return (
                          <div key={item.label}>
                            <div className="flex items-center gap-2 mb-2">{item.icon}<span className="text-sm text-white/70">{item.label}</span></div>
                            <div className="text-2xl font-display font-bold text-white mb-1">{item.pts}</div>
                            <div className="h-1.5 bg-ocean-800 rounded-full">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                                className={`h-full rounded-full ${item.color}`}
                              />
                            </div>
                            <div className="text-xs text-white/35 mt-1">{pct.toFixed(0)}%</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── DIVES TAB ── */}
        {tab === 'dives' && (
          <motion.div key="dives" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Waves className="w-5 h-5 text-cyan-glow" /> Журнал погружений
                <span className="text-sm font-normal text-white/40 ml-1">({dives.length})</span>
              </h2>
              <button
                onClick={() => setModal('dive')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-ocean-600 to-cyan-glow/80 text-white text-sm font-semibold hover:from-ocean-500 transition-all"
              >
                <Plus className="w-4 h-4" /> Добавить
              </button>
            </div>
            {dives.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center border border-ocean-600/20">
                <Waves className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <p className="text-white/40">Нет записей. Добавьте первое погружение!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {dives.map((d: DiveSession, i: number) => (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass rounded-xl p-4 border border-ocean-600/20 flex items-center gap-4 group hover:border-cyan-glow/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-cyan-glow/10 flex items-center justify-center flex-shrink-0">
                      <ArrowDown className="w-5 h-5 text-cyan-glow" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-white text-sm">{d.title}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-ocean-600/30 text-ocean-200 border border-ocean-500/20">
                          {DIVE_TYPES[d.dive_type] || d.dive_type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-white/40 flex-wrap">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(d.dive_date).toLocaleDateString('ru')}</span>
                        {d.location && <span>📍 {d.location}</span>}
                        {d.buddy && <span>👤 {d.buddy}</span>}
                      </div>
                    </div>
                    <div className="hidden sm:grid grid-cols-3 gap-4 text-center">
                      <div><div className="text-lg font-bold text-cyan-glow">{d.max_depth}м</div><div className="text-xs text-white/40">Глубина</div></div>
                      <div><div className="text-lg font-bold text-white">{d.duration_minutes}мин</div><div className="text-xs text-white/40">Время</div></div>
                      <div><div className="text-lg font-bold text-yellow-400">+{d.points_earned}</div><div className="text-xs text-white/40">Очки</div></div>
                    </div>
                    <button
                      onClick={() => delDive.mutate(d.id)}
                      className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ── CYBER TAB ── */}
        {tab === 'cyber' && (
          <motion.div key="cyber" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-neon-purple" /> Киберспорт-сессии
                <span className="text-sm font-normal text-white/40 ml-1">({cyberSessions.length})</span>
              </h2>
              <button
                onClick={() => setModal('cyber')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-neon-purple/70 to-ocean-500 text-white text-sm font-semibold hover:from-neon-purple/90 transition-all"
              >
                <Plus className="w-4 h-4" /> Добавить
              </button>
            </div>
            {cyberSessions.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center border border-ocean-600/20">
                <Gamepad2 className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <p className="text-white/40">Нет записей. Добавьте первую сессию!</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cyberSessions.map((c: CyberSession, i: number) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass rounded-xl p-4 border border-neon-purple/15 group hover:border-neon-purple/40 transition-all relative"
                  >
                    <button
                      onClick={() => delCyber.mutate(c.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-neon-purple/10 flex items-center justify-center">
                        <Gamepad2 className="w-4 h-4 text-neon-purple" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{GAME_MODES[c.game_mode] || c.game_mode}</div>
                        <div className="text-xs text-white/40">{new Date(c.session_date).toLocaleDateString('ru')}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center mt-3">
                      <div className="bg-ocean-800/50 rounded-lg p-2">
                        <div className="text-lg font-bold text-neon-purple">{c.score}</div>
                        <div className="text-xs text-white/40">Счёт</div>
                      </div>
                      <div className="bg-ocean-800/50 rounded-lg p-2">
                        <div className="text-lg font-bold text-white">{c.accuracy != null ? `${c.accuracy}%` : '—'}</div>
                        <div className="text-xs text-white/40">Точность</div>
                      </div>
                      <div className="bg-ocean-800/50 rounded-lg p-2">
                        <div className="text-lg font-bold text-yellow-400">+{c.points_earned}</div>
                        <div className="text-xs text-white/40">Очки</div>
                      </div>
                    </div>
                    {c.is_ranked && (
                      <div className="mt-2 text-xs text-center text-yellow-400 bg-yellow-500/10 rounded-lg py-1">
                        🏆 Рейтинговый матч
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ── TRAINING TAB ── */}
        {tab === 'training' && (
          <motion.div key="training" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" /> Тренировочный журнал
                <span className="text-sm font-normal text-white/40 ml-1">({trainings.length})</span>
              </h2>
              <button
                onClick={() => setModal('training')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-500 text-white text-sm font-semibold hover:from-emerald-600 transition-all"
              >
                <Plus className="w-4 h-4" /> Добавить
              </button>
            </div>
            {trainings.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center border border-ocean-600/20">
                <Activity className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <p className="text-white/40">Нет записей. Начните тренироваться!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {trainings.map((t: any, i: number) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="glass rounded-xl p-4 border border-emerald-400/15 flex items-center gap-4 group hover:border-emerald-400/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center flex-shrink-0">
                      <Activity className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-white text-sm">{t.title}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                          {ACTIVITY_TYPES[t.activity_type] || t.activity_type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                        <span>{t.log_date}</span>
                        <span>{t.duration_minutes} мин</span>
                        <span>Интенсивность: {t.intensity}/10</span>
                      </div>
                      {/* Intensity bar */}
                      <div className="mt-1.5 h-1 bg-ocean-800 rounded-full w-32">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${t.intensity * 10}%` }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-400">+{t.points_earned}</div>
                      <div className="text-xs text-white/40">очки</div>
                    </div>
                    <button
                      onClick={() => delTraining.mutate(t.id)}
                      className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modal === 'dive' && <AddDiveModal onClose={() => setModal(null)} onSave={(d) => addDive.mutate(d)} />}
        {modal === 'cyber' && <AddCyberModal onClose={() => setModal(null)} onSave={(d) => addCyber.mutate(d)} />}
        {modal === 'training' && <AddTrainingModal onClose={() => setModal(null)} onSave={(d) => addTraining.mutate(d)} />}
      </AnimatePresence>
    </div>
  );
}
