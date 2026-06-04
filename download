import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Play, Moon, Wind, Brain, Music, Clock } from 'lucide-react';

const MEDITATION_SESSIONS = [
  { title: 'Morning Mindfulness', type: 'Mindfulness', duration: '10 min', icon: Brain, gradient: 'from-indigo-400 to-purple-500', desc: 'Start your day with clarity and intention.' },
  { title: 'Deep Sleep Journey', type: 'Sleep Story', duration: '25 min', icon: Moon, gradient: 'from-blue-400 to-indigo-600', desc: 'Drift into deep, restorative sleep.' },
  { title: 'Box Breathing for Calm', type: 'Breathwork', duration: '8 min', icon: Wind, gradient: 'from-teal-400 to-cyan-500', desc: 'Regulate your nervous system quickly.' },
  { title: 'Body Scan Relaxation', type: 'Body Scan', duration: '20 min', icon: Brain, gradient: 'from-sage-400 to-sage-600', desc: 'Release tension from head to toe.' },
  { title: 'Loving Kindness (Metta)', type: 'Loving Kindness', duration: '15 min', icon: Brain, gradient: 'from-rose-400 to-pink-500', desc: 'Cultivate compassion for yourself and others.' },
  { title: 'Forest Soundscape', type: 'Soundscape', duration: '60 min', icon: Music, gradient: 'from-emerald-400 to-green-600', desc: 'Immersive nature sounds for focus or sleep.' },
];

const BREATH_TECHNIQUES = [
  { name: '4-7-8 Breathing', desc: 'Inhale 4s, Hold 7s, Exhale 8s. Powerful for sleep and anxiety.', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Box Breathing', desc: 'Equal 4-count inhale, hold, exhale, hold. Used by Navy SEALs.', color: 'bg-teal-100 text-teal-700' },
  { name: 'Wim Hof Method', desc: '30 deep breaths then retention. Energizing and immune-boosting.', color: 'bg-orange-100 text-orange-700' },
  { name: 'Alternate Nostril (Nadi Shodhana)', desc: 'Balance left and right brain hemispheres. Calming and focusing.', color: 'bg-purple-100 text-purple-700' },
];

export default function MeditationPage() {
  return (
    <>
      <Head><title>Meditation and Breathwork — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">Meditation and Breathwork</h1>
          <Link href="/ai-coach" className="ml-auto btn-shimmer text-white text-sm px-5 py-2.5 rounded-full font-medium">
            AI Meditation Guide
          </Link>
        </header>

        <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-sage-900 px-6 py-20 text-center overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-96 h-96 rounded-full border-2 border-white animate-ping" style={{ animationDuration: '4s' }} />
          </div>
          <span className="text-indigo-300 text-sm font-body tracking-widest uppercase">Stillness Awaits</span>
          <h2 className="font-display text-5xl text-cream-100 font-light mt-2 mb-4">
            Quiet the <em className="text-purple-300 not-italic">Mind</em>
          </h2>
          <p className="text-indigo-200/70 font-body max-w-lg mx-auto">
            Guided meditations, breathwork, sleep stories and soundscapes — designed by neuroscience, delivered with care.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="font-display text-3xl text-sage-800 mb-6">Featured Sessions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {MEDITATION_SESSIONS.map((s) => (
              <div key={s.title} className="card-hover glass rounded-2xl overflow-hidden border border-white/60 cursor-pointer group">
                <div className={`h-36 bg-gradient-to-br ${s.gradient} flex items-center justify-center relative`}>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play size={18} className="text-white ml-0.5" fill="white" />
                  </div>
                  <div className="absolute top-3 right-3 bg-black/30 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Clock size={10} /> {s.duration}
                  </div>
                  <div className="absolute top-3 left-3 bg-white/20 text-white text-xs px-2 py-1 rounded-full">{s.type}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg text-sage-800 font-medium">{s.title}</h3>
                  <p className="text-sage-500 text-xs font-body mt-1">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-display text-3xl text-sage-800 mb-6">Breathwork Techniques</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {BREATH_TECHNIQUES.map((b) => (
              <div key={b.name} className="card-hover glass rounded-2xl p-6 border border-white/60 cursor-pointer">
                <div className={`inline-block text-xs font-medium px-3 py-1 rounded-full mb-3 ${b.color}`}>
                  {b.name}
                </div>
                <p className="text-sage-600 text-sm font-body leading-relaxed">{b.desc}</p>
                <Link href="/ai-coach" className="mt-3 text-sage-500 text-xs font-body hover:text-sage-700 transition-colors flex items-center gap-1">
                  Practice with AI Guide
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
