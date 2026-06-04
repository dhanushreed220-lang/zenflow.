import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Flame, Zap, Shield, Clock, Target } from 'lucide-react';

const PROGRAMS = [
  { title: '30-Day Yoga Fusion', level: 'All Levels', duration: '30 days', workouts: 30, icon: Flame, gradient: 'from-orange-400 to-red-500', desc: 'Blend yoga & functional movement to build strength and flexibility.' },
  { title: 'HIIT & Recovery', level: 'Intermediate', duration: '21 days', workouts: 18, icon: Zap, gradient: 'from-yellow-400 to-orange-500', desc: 'High-intensity training paired with restorative yoga for peak results.' },
  { title: 'Mobility Mastery', level: 'All Levels', duration: '14 days', workouts: 14, icon: Shield, gradient: 'from-teal-400 to-emerald-500', desc: 'Unlock full-body mobility, reduce pain and move freely.' },
];

const WORKOUTS = [
  { name: 'Full Body HIIT Blast', duration: '25 min', type: 'HIIT', intensity: 'High', cal: 320 },
  { name: 'Hip Flexor & Core Release', duration: '20 min', type: 'Mobility', intensity: 'Low', cal: 120 },
  { name: 'Upper Body Strength Flow', duration: '35 min', type: 'Strength', intensity: 'Medium', cal: 240 },
  { name: 'Glutes & Legs Power', duration: '30 min', type: 'Strength', intensity: 'High', cal: 290 },
  { name: 'Spine Decompression', duration: '15 min', type: 'Mobility', intensity: 'Low', cal: 80 },
  { name: 'Cardio Flow Yoga', duration: '40 min', type: 'Cardio', intensity: 'Medium', cal: 350 },
];

const intensityColor: Record<string, string> = {
  High: 'bg-red-100 text-red-600',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-green-100 text-green-700',
};

export default function FitnessPage() {
  return (
    <>
      <Head><title>Fitness & Strength — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">Fitness & Strength</h1>
          <Link href="/ai-coach" className="ml-auto btn-shimmer text-white text-sm px-5 py-2.5 rounded-full font-medium">
            AI Program Builder
          </Link>
        </header>

        {/* Hero */}
        <div className="bg-gradient-to-br from-orange-900 to-red-900 px-6 py-16 text-center">
          <span className="text-orange-400 text-sm font-body tracking-widest uppercase">Move with Purpose</span>
          <h2 className="font-display text-5xl text-cream-100 font-light mt-2 mb-4">
            Build <em className="text-orange-300 not-italic">Strength</em> & Resilience
          </h2>
          <p className="text-orange-200/70 font-body max-w-lg mx-auto">
            Science-backed fitness programs that complement your yoga practice — build strength, mobility and endurance.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Programs */}
          <h2 className="font-display text-3xl text-sage-800 mb-6">Training Programs</h2>
          <div className="grid md:grid-cols-3 gap-5 mb-16">
            {PROGRAMS.map(p => (
              <div key={p.title} className="card-hover glass rounded-2xl p-6 border border-white/60 cursor-pointer group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <p.icon size={22} className="text-white" />
                </div>
                <h3 className="font-display text-xl text-sage-800 font-medium mb-1">{p.title}</h3>
                <p className="text-sage-500 text-xs font-body mb-2">{p.level} · {p.duration} · {p.workouts} workouts</p>
                <p className="text-sage-600 text-sm font-body leading-relaxed mb-3">{p.desc}</p>
                <button className="text-sage-500 text-xs hover:text-sage-700 transition-colors font-body flex items-center gap-1">
                  <Target size={12} /> Start Program
                </button>
              </div>
            ))}
          </div>

          {/* Workouts */}
          <h2 className="font-display text-3xl text-sage-800 mb-6">Individual Workouts</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {WORKOUTS.map(w => (
              <div key={w.name} className="card-hover glass rounded-2xl px-6 py-4 border border-white/60 cursor-pointer flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Flame size={22} className="text-orange-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-sage-800 font-medium">{w.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-sage-500 text-xs font-body"><Clock size={11} /> {w.duration}</span>
                    <span className="text-sage-400 text-xs font-body">{w.cal} cal</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-body ${intensityColor[w.intensity]}`}>{w.intensity}</span>
                  </div>
                </div>
                <span className="bg-sage-100 text-sage-600 text-xs px-3 py-1 rounded-full font-body">{w.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
