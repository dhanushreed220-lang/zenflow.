import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  Leaf, Heart, Brain, Flame, Star, Play, ArrowRight,
  Wind, Zap, Shield, Moon, Sun, ChevronDown, Menu, X
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Yoga', href: '/yoga' },
  { label: 'Meditation', href: '/meditation' },
  { label: 'Nutrition', href: '/nutrition' },
  { label: 'Fitness', href: '/fitness' },
  { label: 'AI Coach', href: '/ai-coach' },
];

const STATS = [
  { value: '50K+', label: 'Active Members' },
  { value: '200+', label: 'Expert Classes' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'AI Support' },
];

const FEATURES = [
  {
    icon: Brain,
    color: 'from-sage-400 to-sage-600',
    title: 'AI Wellness Coach',
    desc: 'Your personal AI guide for yoga sequences, meditation, nutrition plans and fitness routines — available 24/7 with voice interaction.',
    href: '/ai-coach',
  },
  {
    icon: Leaf,
    color: 'from-green-400 to-emerald-600',
    title: 'Yoga & Movement',
    desc: 'From sunrise flows to deep yin — explore 200+ guided classes led by world-class instructors, personalized to your level.',
    href: '/yoga',
  },
  {
    icon: Moon,
    color: 'from-indigo-400 to-purple-600',
    title: 'Meditation & Sleep',
    desc: 'Guided breathwork, mindfulness sessions, sleep stories and soundscapes designed to calm your nervous system.',
    href: '/meditation',
  },
  {
    icon: Heart,
    color: 'from-rose-400 to-pink-600',
    title: 'Holistic Nutrition',
    desc: 'AI-curated meal plans, anti-inflammatory recipes and expert guidance for eating that fuels your practice.',
    href: '/nutrition',
  },
  {
    icon: Flame,
    color: 'from-orange-400 to-red-500',
    title: 'Fitness & Strength',
    desc: 'Build functional strength, flexibility and endurance with science-backed programs tailored to your goals.',
    href: '/fitness',
  },
  {
    icon: Shield,
    color: 'from-teal-400 to-cyan-600',
    title: 'Health Tracking',
    desc: 'Monitor HRV, sleep quality, stress levels and recovery. Data-driven insights to optimize your wellbeing.',
    href: '/health',
  },
];

const CLASSES = [
  {
    title: 'Morning Vinyasa Flow',
    instructor: 'Maya Patel',
    duration: '45 min',
    level: 'All Levels',
    category: 'Yoga',
    rating: 4.9,
    students: 2847,
    gradient: 'from-sage-300 to-sage-500',
  },
  {
    title: 'Deep Sleep Meditation',
    instructor: 'James Okafor',
    duration: '30 min',
    level: 'Beginner',
    category: 'Meditation',
    rating: 4.8,
    students: 3201,
    gradient: 'from-indigo-300 to-purple-500',
  },
  {
    title: 'Core Strength & Stability',
    instructor: 'Sofia Reyes',
    duration: '40 min',
    level: 'Intermediate',
    category: 'Fitness',
    rating: 4.9,
    students: 1923,
    gradient: 'from-orange-300 to-rose-500',
  },
  {
    title: 'Breathwork for Anxiety',
    instructor: 'Anika Sharma',
    duration: '20 min',
    level: 'All Levels',
    category: 'Breathwork',
    rating: 5.0,
    students: 4102,
    gradient: 'from-teal-300 to-emerald-500',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Product Designer',
    text: 'ZenFlow transformed my mornings. The AI coach knows exactly what I need each day — whether it\'s an energizing flow or a restorative session. I\'ve never felt better.',
    rating: 5,
    avatar: 'SC',
  },
  {
    name: 'Marcus Williams',
    role: 'Software Engineer',
    text: 'The nutrition AI is incredible. It created a whole anti-inflammatory meal plan based on my health goals and the recipes are actually delicious. Lost 12 lbs in 2 months.',
    rating: 5,
    avatar: 'MW',
  },
  {
    name: 'Priya Nair',
    role: 'Yoga Teacher',
    text: 'Even as a yoga teacher, I learn something new every week. The class variety is unmatched and the AI breathwork sessions have deepened my own practice significantly.',
    rating: 5,
    avatar: 'PN',
  },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeBreath, setActiveBreath] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const cycle = ['inhale', 'hold', 'exhale'] as const;
    const timings = [4000, 1500, 4000];
    let i = 0;
    const run = () => {
      setActiveBreath(cycle[i % 3]);
      i++;
      setTimeout(run, timings[(i - 1) % 3]);
    };
    const t = setTimeout(run, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Head>
        <title>ZenFlow — AI Wellness, Yoga & Meditation Platform</title>
      </Head>

      <div className="noise-bg min-h-screen bg-cream-50">

        {/* ── NAV ── */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm py-3' : 'py-5 bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl font-semibold text-sage-800">ZenFlow</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(link => (
                <Link key={link.href} href={link.href} className="text-sage-700 hover:text-sage-500 font-body text-sm font-medium transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/login" className="text-sage-700 text-sm font-medium hover:text-sage-500 transition-colors px-4 py-2">
                Sign In
              </Link>
              <Link href="/signup" className="btn-shimmer text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all">
                Start Free Trial
              </Link>
            </div>

            <button className="md:hidden p-2 text-sage-700" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="md:hidden glass border-t border-sage-100 px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map(link => (
                <Link key={link.href} href={link.href} className="text-sage-700 font-medium py-1" onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link href="/signup" className="btn-shimmer text-white text-center py-3 rounded-full font-medium">
                Start Free Trial
              </Link>
            </div>
          )}
        </nav>

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
          {/* Background orbs */}
          <div className="orb w-[700px] h-[700px] bg-sage-200 opacity-40 -top-64 -right-64" />
          <div className="orb w-[500px] h-[500px] bg-cream-300 opacity-50 -bottom-32 -left-32" />
          <div className="orb w-[300px] h-[300px] bg-sage-300 opacity-30 top-1/2 left-1/4" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-700 text-xs font-medium px-4 py-2 rounded-full mb-6 border border-sage-200">
                <span className="w-2 h-2 bg-sage-500 rounded-full pulse-dot" />
                AI-Powered Wellness Platform
              </div>

              <h1 className="font-display text-6xl lg:text-7xl xl:text-8xl font-light text-sage-900 leading-tight mb-6">
                Find Your
                <br />
                <em className="gradient-text not-italic">Perfect Flow</em>
              </h1>

              <p className="font-body text-sage-600 text-lg leading-relaxed mb-8 max-w-xl">
                An AI wellness companion that guides your yoga practice, meditation sessions, nutrition, and fitness — personalized to you, available always.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/signup" className="btn-shimmer text-white px-8 py-4 rounded-full text-base font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group">
                  Begin Your Journey
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/classes" className="flex items-center gap-3 glass border border-sage-200 text-sage-700 px-6 py-4 rounded-full text-base font-medium hover:bg-white/80 transition-all">
                  <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center">
                    <Play size={14} className="text-sage-600 ml-0.5" fill="currentColor" />
                  </div>
                  Watch Preview
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {STATS.map(s => (
                  <div key={s.label}>
                    <div className="font-display text-2xl font-semibold text-sage-800">{s.value}</div>
                    <div className="text-xs text-sage-500 font-body mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Breathing Widget */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center">
                {/* Outer ring */}
                <div className="absolute w-72 h-72 rounded-full border-2 border-sage-200 opacity-40 animate-ping" style={{ animationDuration: '4s' }} />
                <div className="absolute w-64 h-64 rounded-full border border-sage-300 opacity-30" />

                {/* Main breathe circle */}
                <div className={`w-56 h-56 rounded-full flex flex-col items-center justify-center breathe-circle cursor-pointer shadow-2xl
                  ${activeBreath === 'inhale' ? 'bg-gradient-to-br from-sage-300 to-sage-500' :
                    activeBreath === 'hold' ? 'bg-gradient-to-br from-cream-300 to-earth-400' :
                    'bg-gradient-to-br from-indigo-300 to-sage-400'}`}>
                  <Wind className="w-10 h-10 text-white mb-2 opacity-90" />
                  <span className="text-white font-display text-2xl font-light capitalize">{activeBreath}</span>
                  <span className="text-white/70 text-xs font-body mt-1">
                    {activeBreath === 'inhale' ? '4 sec' : activeBreath === 'hold' ? '1.5 sec' : '4 sec'}
                  </span>
                </div>

                {/* Decorative cards around */}
                <div className="absolute -right-8 top-0 glass rounded-2xl px-4 py-3 shadow-lg w-44">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center">
                      <Heart size={12} className="text-rose-500" fill="currentColor" />
                    </div>
                    <span className="text-xs font-medium text-sage-700">Heart Rate</span>
                  </div>
                  <div className="text-2xl font-display font-semibold text-sage-800">72 <span className="text-sm font-body text-sage-500">bpm</span></div>
                  <div className="text-xs text-green-600 font-body">↓ Calming down</div>
                </div>

                <div className="absolute -left-8 bottom-4 glass rounded-2xl px-4 py-3 shadow-lg w-44">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-sage-100 rounded-full flex items-center justify-center">
                      <Brain size={12} className="text-sage-600" />
                    </div>
                    <span className="text-xs font-medium text-sage-700">Stress Level</span>
                  </div>
                  <div className="text-2xl font-display font-semibold text-sage-800">Low</div>
                  <div className="flex gap-1 mt-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= 2 ? 'bg-sage-400' : 'bg-sage-100'}`} />
                    ))}
                  </div>
                </div>

                <p className="mt-8 text-sage-500 text-sm font-body text-center">
                  Interactive breathwork guide<br />
                  <span className="text-sage-400 text-xs">Tap to start your session</span>
                </p>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sage-400">
            <span className="text-xs font-body">Explore</span>
            <ChevronDown size={20} className="animate-bounce" />
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="orb w-96 h-96 bg-sage-100 opacity-60 -right-32 top-0" />
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sage-500 text-sm font-medium tracking-widest uppercase font-body">Everything You Need</span>
              <h2 className="font-display text-5xl lg:text-6xl text-sage-900 font-light mt-3 mb-4">
                Your Complete <em className="gradient-text not-italic">Wellness Hub</em>
              </h2>
              <p className="text-sage-500 max-w-xl mx-auto font-body leading-relaxed">
                Six powerful pillars of wellness, united by AI and guided by science — all in one beautiful platform.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f) => (
                <Link key={f.title} href={f.href} className="group card-hover glass rounded-3xl p-8 border border-white/60">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <f.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display text-2xl text-sage-800 font-medium mb-3">{f.title}</h3>
                  <p className="text-sage-500 font-body text-sm leading-relaxed">{f.desc}</p>
                  <div className="mt-5 flex items-center gap-1 text-sage-500 text-sm group-hover:text-sage-600 transition-colors">
                    Explore <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLASSES ── */}
        <section className="py-24 px-6 bg-sage-900 relative overflow-hidden">
          <div className="orb w-96 h-96 bg-sage-600 opacity-20 -left-32 center-0" />
          <div className="orb w-64 h-64 bg-cream-300 opacity-10 right-16 top-16" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-sage-400 text-sm font-medium tracking-widest uppercase">Featured Classes</span>
                <h2 className="font-display text-5xl text-cream-100 font-light mt-2">
                  Start Practicing <em className="text-sage-300 not-italic">Today</em>
                </h2>
              </div>
              <Link href="/classes" className="mt-4 md:mt-0 flex items-center gap-2 text-sage-300 hover:text-sage-200 transition-colors text-sm font-body">
                View all classes <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CLASSES.map((cls) => (
                <div key={cls.title} className="card-hover rounded-3xl overflow-hidden cursor-pointer group">
                  {/* Thumbnail */}
                  <div className={`h-44 bg-gradient-to-br ${cls.gradient} relative flex items-center justify-center`}>
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                      <Play size={20} className="text-white ml-1" fill="white" />
                    </div>
                    <div className="absolute top-3 right-3 bg-black/30 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                      {cls.duration}
                    </div>
                    <div className="absolute top-3 left-3 bg-white/20 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                      {cls.category}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="glass-dark p-4">
                    <h3 className="font-display text-lg text-cream-100 font-medium leading-tight mb-1">{cls.title}</h3>
                    <p className="text-sage-400 text-xs font-body mb-3">{cls.instructor} · {cls.level}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-cream-400" fill="currentColor" />
                        <span className="text-cream-300 text-xs font-body">{cls.rating}</span>
                      </div>
                      <span className="text-sage-500 text-xs font-body">{cls.students.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI COACH SECTION ── */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-sage-100 opacity-60 -left-64 top-0" />
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            {/* AI chat preview */}
            <div className="glass rounded-3xl p-6 shadow-2xl border border-white/80">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center">
                    <Brain size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-sage-800">Zara — AI Wellness Coach</div>
                    <div className="flex items-center gap-1.5 text-xs text-green-600">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot" />
                      Active now
                    </div>
                  </div>
                </div>
                {/* Voice visualizer */}
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="voice-bar w-1 bg-sage-400 rounded-full" style={{ animationDelay: `${i * 0.08}s` }} />
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-4 mb-5">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 flex-shrink-0 flex items-center justify-center text-xs font-medium text-sage-600">Z</div>
                  <div className="bg-sage-50 border border-sage-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-sage-700 font-body leading-relaxed max-w-xs">
                    Good morning! Your HRV is slightly low today. I recommend a gentle yin yoga session and breathwork. Shall I create a personalized sequence for you?
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-sage-600 rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white font-body max-w-xs">
                    Yes please! Also suggest a calming breakfast recipe.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 flex-shrink-0 flex items-center justify-center text-xs font-medium text-sage-600">Z</div>
                  <div className="bg-sage-50 border border-sage-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-sage-700 font-body leading-relaxed max-w-xs">
                    ✨ I&apos;ve prepared a 30-min restorative flow, a 10-min box breathing session, and a golden turmeric oat bowl recipe. Tap below to begin!
                  </div>
                </div>
                {/* Typing indicator */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 flex-shrink-0 flex items-center justify-center text-xs font-medium text-sage-600">Z</div>
                  <div className="bg-sage-50 border border-sage-100 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0,1,2].map(i => (
                        <div key={i} className="w-2 h-2 bg-sage-400 rounded-full pulse-dot" style={{ animationDelay: `${i * 0.2}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Ask Zara anything..."
                  className="flex-1 bg-sage-50 border border-sage-100 rounded-full px-5 py-3 text-sm font-body text-sage-700 outline-none focus:border-sage-300 transition-colors"
                />
                <Link href="/ai-coach" className="w-10 h-10 bg-sage-600 rounded-full flex items-center justify-center hover:bg-sage-500 transition-colors flex-shrink-0">
                  <ArrowRight size={16} className="text-white" />
                </Link>
              </div>
            </div>

            {/* Copy */}
            <div>
              <span className="text-sage-500 text-sm font-medium tracking-widest uppercase">AI-Powered</span>
              <h2 className="font-display text-5xl lg:text-6xl text-sage-900 font-light mt-3 mb-6">
                Meet <em className="gradient-text not-italic">Zara</em>,<br />Your AI Coach
              </h2>
              <p className="text-sage-500 font-body leading-relaxed mb-8 text-lg">
                Zara is your always-on wellness companion. She analyzes your biometrics, mood, and goals to deliver hyper-personalized yoga sequences, meal plans, meditation sessions, and fitness programs — all with natural voice interaction.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: Zap, text: 'Real-time biometric analysis & recommendations' },
                  { icon: Wind, text: 'Voice-guided breathwork & meditation sessions' },
                  { icon: Sun, text: 'Dynamic daily wellness plans that adapt to you' },
                  { icon: Shield, text: 'Evidence-based nutrition & recovery guidance' },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-sage-600" />
                    </div>
                    <span className="text-sage-600 font-body text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link href="/ai-coach" className="inline-flex items-center gap-2 btn-shimmer text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all group">
                Chat with Zara
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-24 px-6 bg-cream-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-sage-500 text-sm font-medium tracking-widest uppercase">Community Love</span>
              <h2 className="font-display text-5xl text-sage-900 font-light mt-3">
                Real <em className="gradient-text not-italic">Transformations</em>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map(t => (
                <div key={t.name} className="card-hover glass rounded-3xl p-8 border border-white/60">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="text-cream-500" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sage-600 font-body text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-sage-400 to-sage-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-sage-800 font-medium text-sm">{t.name}</div>
                      <div className="text-sage-400 text-xs font-body">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="orb w-[600px] h-[600px] bg-sage-200 opacity-40 left-1/2 -translate-x-1/2 top-0" />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="text-sage-500 text-sm font-medium tracking-widest uppercase">Start Today</span>
            <h2 className="font-display text-6xl lg:text-7xl text-sage-900 font-light mt-4 mb-6">
              Your Wellness<br />
              <em className="gradient-text not-italic">Journey Begins</em>
            </h2>
            <p className="text-sage-500 font-body leading-relaxed mb-10 text-lg">
              Join 50,000+ people who have transformed their health with ZenFlow. 14-day free trial. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="btn-shimmer text-white px-10 py-4 rounded-full text-base font-medium shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group">
                Begin Free Trial
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/classes" className="glass border border-sage-200 text-sage-700 px-10 py-4 rounded-full text-base font-medium hover:bg-white transition-all flex items-center justify-center gap-2">
                <Play size={16} /> Explore Classes
              </Link>
            </div>
            <p className="text-sage-400 text-xs font-body mt-6">Free 14-day trial · Cancel anytime · No credit card required</p>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="bg-sage-900 text-cream-100 py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-10 mb-12">
              <div>
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <div className="w-9 h-9 rounded-full bg-sage-600 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-display text-2xl text-cream-100">ZenFlow</span>
                </Link>
                <p className="text-sage-400 text-sm font-body leading-relaxed">
                  AI-powered wellness for mind, body and spirit. Your journey to health starts here.
                </p>
              </div>
              {[
                { title: 'Platform', links: ['Yoga Classes', 'Meditation', 'Nutrition', 'Fitness', 'AI Coach'] },
                { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Press', 'Partners'] },
                { title: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact Us'] },
              ].map(col => (
                <div key={col.title}>
                  <h4 className="font-display text-lg text-cream-200 mb-4">{col.title}</h4>
                  <ul className="space-y-2">
                    {col.links.map(link => (
                      <li key={link}>
                        <Link href="#" className="text-sage-400 hover:text-sage-200 text-sm font-body transition-colors">
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t border-sage-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sage-500 text-sm font-body">© 2025 ZenFlow. All rights reserved.</p>
              <p className="text-sage-500 text-sm font-body">Made with ♡ for your wellness</p>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
