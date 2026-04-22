import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Waves, Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { authApi } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import BubbleBackground from '../components/BubbleBackground';

export default function Register() {
  const [form, setForm] = useState({ email: '', username: '', full_name: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const passwordStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Слабый', 'Средний', 'Хороший', 'Отличный'][passwordStrength];
  const strengthColor = ['', 'bg-red-500', 'bg-yellow-500', 'bg-blue-400', 'bg-emerald-400'][passwordStrength];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Пароли не совпадают');
      return;
    }
    setLoading(true);
    try {
      const data = await authApi.register({
        email: form.email,
        username: form.username,
        full_name: form.full_name || undefined,
        password: form.password,
      });
      setAuth(data.user, data.access_token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full pl-11 pr-4 py-3 rounded-xl bg-ocean-800/60 border border-ocean-600/40 text-white placeholder-white/25 outline-none focus:border-cyan-glow/60 focus:ring-2 focus:ring-cyan-glow/20 transition-all';

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <BubbleBackground count={14} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(7,32,64,0.7),transparent)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-glow/30 to-ocean-600 flex items-center justify-center glow-cyan mx-auto">
              <Waves className="w-6 h-6 text-cyan-glow" />
            </div>
          </Link>
          <h1 className="text-2xl font-display font-bold text-white mt-4 mb-1">Создать аккаунт</h1>
          <p className="text-white/50 text-sm">Начните свой фиджитал-путь</p>
        </div>

        <div className="glass rounded-3xl p-8 border border-ocean-400/20">
          <form onSubmit={submit} className="flex flex-col gap-4">
            {/* Full name */}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Полное имя</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="text" placeholder="Иван Иванов" value={form.full_name} onChange={set('full_name')} className={inputClass} />
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Никнейм *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">@</span>
                <input
                  type="text" required placeholder="diver_pro" value={form.username} onChange={set('username')}
                  className="w-full pl-9 pr-4 py-3 rounded-xl bg-ocean-800/60 border border-ocean-600/40 text-white placeholder-white/25 outline-none focus:border-cyan-glow/60 focus:ring-2 focus:ring-cyan-glow/20 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Email *</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} className={inputClass} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Пароль *</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Минимум 8 символов"
                  value={form.password}
                  onChange={set('password')}
                  className="w-full pl-11 pr-12 py-3 rounded-xl bg-ocean-800/60 border border-ocean-600/40 text-white placeholder-white/25 outline-none focus:border-cyan-glow/60 focus:ring-2 focus:ring-cyan-glow/20 transition-all"
                />
                <button type="button" onClick={() => setShowPass((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= passwordStrength ? strengthColor : 'bg-ocean-700'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-white/40">{strengthLabel}</span>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Подтвердите пароль *</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Повторите пароль"
                  value={form.confirm}
                  onChange={set('confirm')}
                  className={`${inputClass} ${form.confirm && form.password !== form.confirm ? 'border-red-500/60' : form.confirm && form.password === form.confirm ? 'border-emerald-500/60' : ''}`}
                />
                {form.confirm && form.password === form.confirm && (
                  <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                )}
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-ocean-500 to-cyan-glow text-white hover:from-ocean-400 hover:to-cyan-glow transition-all duration-300 glow-cyan disabled:opacity-50 disabled:cursor-not-allowed mt-1"
            >
              {loading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
            </button>

            <p className="text-center text-sm text-white/40">
              Уже есть аккаунт?{' '}
              <Link to="/login" className="text-cyan-glow hover:underline font-medium">
                Войти
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
