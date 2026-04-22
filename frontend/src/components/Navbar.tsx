import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Waves, LogOut, User, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-cyan-glow/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-glow/30 to-ocean-600 flex items-center justify-center glow-cyan group-hover:scale-110 transition-transform">
            <Waves className="w-5 h-5 text-cyan-glow" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight gradient-text-blue">
            ФИДЖИТАЛ
            <span className="text-white/40 font-light">·ДАЙВИНГ</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { to: '/', label: 'Главная' },
            { to: '/#about', label: 'О нас' },
            { to: '/#services', label: 'Услуги' },
            { to: '/#partners', label: 'Партнёры' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="px-4 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-ocean-700/40 transition-all duration-200"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth area */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                  isActive('/dashboard')
                    ? 'bg-ocean-600 text-cyan-glow glow-cyan'
                    : 'text-white/70 hover:text-white hover:bg-ocean-700/40'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Кабинет
              </Link>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg glass-light">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-glow/40 to-ocean-500 flex items-center justify-center">
                  <User className="w-4 h-4 text-cyan-glow" />
                </div>
                <span className="text-sm font-medium text-white/80">{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                title="Выйти"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm text-white/70 hover:text-white transition-colors"
              >
                Войти
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-ocean-500 to-cyan-glow/80 text-white hover:from-ocean-400 hover:to-cyan-glow transition-all duration-300 glow-cyan"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
