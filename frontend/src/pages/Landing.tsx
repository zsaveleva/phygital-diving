import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Waves, Gamepad2, Dna, Trophy, Shield, Users,
  ChevronRight, Star, ArrowRight, Phone, Mail
} from 'lucide-react';
import BubbleBackground from '../components/BubbleBackground';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' as const },
  }),
};

function Section({ id, children, className = '' }: { id?: string; children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.section>
  );
}

const services = [
  {
    icon: <Waves className="w-7 h-7" />,
    title: 'Дайвинг-тренировки',
    desc: 'Погружения по стандартам NDL от начинающих до инструкторов. Бассейн, открытая вода, ночные и технические погружения.',
    accent: 'cyan',
    badge: 'NDL сертификация',
  },
  {
    icon: <Gamepad2 className="w-7 h-7" />,
    title: 'Киберспорт-компонент',
    desc: 'VR-симуляции погружений, турниры по навигации под водой, рейтинговые матчи. Зарабатывай очки в цифровом пространстве.',
    accent: 'purple',
    badge: 'Онлайн + оффлайн',
  },
  {
    icon: <Dna className="w-7 h-7" />,
    title: 'Спортивная генетика',
    desc: 'Персональный ДНК-анализ через МедЛаб. Подбор тренировочных программ под твой генотип, восстановление и питание.',
    accent: 'blue',
    badge: 'МедЛаб',
  },
  {
    icon: <Trophy className="w-7 h-7" />,
    title: 'Соревнования',
    desc: 'Фиджитал-чемпионаты объединяют физический дайвинг и киберспорт в единый рейтинг. Становись чемпионом обоих миров.',
    accent: 'green',
    badge: 'Рейтинговые матчи',
  },
];

const accentMap: Record<string, { border: string; icon: string; badge: string; glow: string }> = {
  cyan:   { border: 'border-cyan-glow/20',     icon: 'text-cyan-glow',     badge: 'bg-cyan-glow/10 text-cyan-glow border-cyan-glow/30',       glow: 'hover:shadow-[0_0_40px_rgba(0,229,255,0.15)]' },
  purple: { border: 'border-neon-purple/20',   icon: 'text-neon-purple',   badge: 'bg-neon-purple/10 text-neon-purple border-neon-purple/30', glow: 'hover:shadow-[0_0_40px_rgba(191,95,255,0.15)]' },
  blue:   { border: 'border-ocean-300/20',     icon: 'text-ocean-200',     badge: 'bg-ocean-400/10 text-ocean-200 border-ocean-300/30',        glow: 'hover:shadow-[0_0_40px_rgba(61,158,232,0.15)]' },
  green:  { border: 'border-emerald-400/20',   icon: 'text-emerald-400',   badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',  glow: 'hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]' },
};

const partners = [
  { name: 'NDL Global', desc: 'Международные стандарты обучения дайвингу' },
  { name: 'МедЛаб', desc: 'Генетические исследования спортсменов' },
  { name: 'FamilyDiving', desc: 'Школа дайвинга в Санкт-Петербурге' },
  { name: 'Diver Pro', desc: 'Горячая линия дайверов' },
  { name: 'AG Sport', desc: 'Спортивные технологии' },
  { name: 'ТПП СПб', desc: 'Торгово-Промышленная Палата СПб' },
];

const stats = [
  { value: '14+', label: 'Сертификатов и наград' },
  { value: '9', label: 'Партнёрских организаций' },
  { value: '2025', label: 'Год основания' },
  { value: 'NDL', label: 'Международный стандарт' },
];

export default function Landing() {
  return (
    <div className="relative min-h-screen">
      <BubbleBackground count={22} />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 overflow-hidden">
        {/* Deep ocean radial gradient bg */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(13,64,128,0.6),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_40%,rgba(0,229,255,0.05),transparent)] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-cyan-glow/30 text-cyan-glow text-sm font-medium mb-8"
        >
          <Star className="w-3.5 h-3.5 fill-cyan-glow" />
          Новая дисциплина фиджитал-спорта · Санкт-Петербург 2025
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] tracking-tight mb-6 max-w-5xl"
        >
          <span className="gradient-text text-glow">ФИДЖИТАЛ</span>
          <br />
          <span className="text-white">ДАЙВИНГ</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
        >
          Гибридный спорт нового поколения — физические погружения под воду
          объединяются с киберспортом и цифровыми технологиями в единый рейтинг.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            to="/register"
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-gradient-to-r from-ocean-500 to-cyan-glow text-white glow-cyan hover:from-ocean-400 hover:to-cyan-glow transition-all duration-300 animate-pulse-glow"
          >
            Начать бесплатно
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/#about"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold glass border border-ocean-400/30 text-white/80 hover:text-white hover:border-cyan-glow/40 transition-all duration-300"
          >
            Узнать больше
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 w-full max-w-3xl"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <div className="text-3xl font-display font-black gradient-text">{s.value}</div>
              <div className="text-xs text-white/50 mt-1 text-center">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── ABOUT ─── */}
      <Section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light border border-ocean-400/20 text-ocean-200 text-sm mb-4">
              О проекте
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-5">
              Спорт двух миров
            </h2>
            <p className="text-lg text-white/55 max-w-2xl mx-auto">
              Федерация фиджитал-дайвинга объединяет классический дайвинг и киберспорт,
              создавая новый формат соревнований и персонального трекинга прогресса.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <Waves className="w-6 h-6" />, title: 'Физический компонент', desc: 'Реальные погружения с профессиональными инструкторами по стандартам NDL. Отслеживай глубину, время, маршруты.' },
              { icon: <Gamepad2 className="w-6 h-6" />, title: 'Цифровой компонент', desc: 'VR-симуляции, навигационные задачи, рейтинговые турниры. Развивай навыки в любом месте и в любое время.' },
              { icon: <Shield className="w-6 h-6" />, title: 'Единый рейтинг', desc: 'Твоя активность в воде и в цифровом пространстве складывается в фиджитал-рейтинг. Соревнуйся глобально.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i + 1}
                className="glass rounded-2xl p-6 border border-ocean-400/15 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-glow/20 to-ocean-600/40 flex items-center justify-center text-cyan-glow mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── SERVICES ─── */}
      <Section id="services" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(7,32,64,0.6),transparent)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light border border-cyan-glow/20 text-cyan-glow text-sm mb-4">
              Что мы предлагаем
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-5">
              Наши услуги
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => {
              const a = accentMap[s.accent];
              return (
                <motion.div
                  key={s.title}
                  variants={fadeUp}
                  custom={i + 1}
                  className={`glass rounded-2xl p-7 border ${a.border} ${a.glow} transition-all duration-300 cursor-default`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${a.icon} bg-current/10`} style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                      <span className={a.icon}>{s.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-lg font-bold text-white">{s.title}</h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${a.badge}`}>
                          {s.badge}
                        </span>
                      </div>
                      <p className="text-sm text-white/55 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ─── PARTNERS ─── */}
      <Section id="partners" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light border border-ocean-400/20 text-ocean-200 text-sm mb-4">
              Экосистема
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-5">
              Наши партнёры
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              9 ведущих организаций в области дайвинга, спортивных технологий и медицины
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {partners.map((p, i) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                custom={i * 0.5 + 1}
                className="glass rounded-xl p-5 border border-ocean-700/50 card-hover group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-glow/60 group-hover:bg-cyan-glow transition-colors animate-pulse-glow" />
                  <h4 className="font-bold text-white text-sm">{p.name}</h4>
                </div>
                <p className="text-xs text-white/45 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <Section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div variants={fadeUp} custom={0}>
            <div className="glass rounded-3xl p-12 border border-cyan-glow/20 glow-cyan relative overflow-hidden">
              <div className="absolute inset-0 shimmer pointer-events-none" />
              <Users className="w-14 h-14 text-cyan-glow mx-auto mb-6 opacity-80" />
              <h2 className="text-4xl font-display font-black text-white mb-4">
                Готов погрузиться?
              </h2>
              <p className="text-white/60 mb-8 text-lg">
                Создай аккаунт и начни отслеживать свой прогресс в дайвинге и киберспорте прямо сейчас.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold bg-gradient-to-r from-ocean-500 to-cyan-glow text-white hover:from-ocean-400 hover:to-cyan-glow transition-all duration-300 text-lg"
              >
                Создать аккаунт бесплатно
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-ocean-700/40 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Waves className="w-6 h-6 text-cyan-glow" />
                <span className="font-display font-bold gradient-text-blue">ФИДЖИТАЛ-ДАЙВИНГ</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                Федерация фиджитал-дайвинга Санкт-Петербурга. Новая дисциплина на стыке физического и цифрового спорта.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Навигация</h4>
              <div className="flex flex-col gap-2">
                {['О проекте', 'Услуги', 'Партнёры', 'Личный кабинет'].map((l) => (
                  <span key={l} className="text-sm text-white/40 hover:text-white/70 cursor-pointer transition-colors">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Контакты</h4>
              <div className="flex flex-col gap-3">
                <a href="mailto:global@phyd.ru" className="flex items-center gap-2 text-sm text-white/50 hover:text-cyan-glow transition-colors">
                  <Mail className="w-4 h-4" /> global@phyd.ru
                </a>
                <a href="tel:+74957207847" className="flex items-center gap-2 text-sm text-white/50 hover:text-cyan-glow transition-colors">
                  <Phone className="w-4 h-4" /> +7-495-720-7847
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-ocean-700/40 pt-6 text-center text-xs text-white/25">
            © 2025 Федерация фиджитал-дайвинга Санкт-Петербурга. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}
