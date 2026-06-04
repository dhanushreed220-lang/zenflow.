import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Play, Clock, Users, Star, Filter } from 'lucide-react';

const YOGA_CLASSES = [
  { title: 'Sunrise Vinyasa Flow', instructor: 'Maya Patel', duration: '45 min', level: 'All Levels', rating: 4.9, students: 2847, category: 'Vinyasa', gradient: 'from-amber-300 to-orange-400' },
  { title: 'Deep Yin Release', instructor: 'Anika Sharma', duration: '60 min', level: 'Beginner', rating: 4.8, students: 1923, category: 'Yin', gradient: 'from-purple-300 to-indigo-400' },
  { title: 'Power Ashtanga Series', instructor: 'Raj Krishnamurthy', duration: '75 min', level: 'Advanced', rating: 4.9, students: 1102, category: 'Ashtanga', gradient: 'from-red-300 to-rose-500' },
  { title: 'Restorative Healing Flow', instructor: 'Sofia Reyes', duration: '50 min', level: 'Beginner', rating: 5.0, students: 3201, category: 'Restorative', gradient: 'from-teal-300 to-emerald-400' },
  { title: 'Core & Balance Hatha', instructor: 'James Okafor', duration: '40 min', level: 'Intermediate', rating: 4.7, students: 1567, category: 'Hatha', gradient: 'from-sage-300 to-sage-500' },
  { title: 'Kundalini Awakening', instructor: 'Priya Nair', duration: '55 min', level: 'Intermediate', rating: 4.8, students: 987, category: 'Kundalini', gradient: 'from-yellow-300 to-amber-500' },
];

export default function YogaPage() {
  return (
    <>
      <Head><title>Yoga Classes — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        {/* Header */}
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">Yoga Classes</h1>
          <div className="ml-auto flex items-center gap-3">
            <button className="flex items-center gap-2 text-sage-600 text-sm font-body border border-sage-200 px-4 py-2 rounded-xl hover:bg-sage-50 transition-colors">
              <Filter size={14} /> Filter
            </button>
            <Link href="/ai-coach" className="btn-shimmer text-white text-sm px-5 py-2.5 rounded-full font-medium">
              AI Sequence Builder
            </Link>
          </div>
        </header>

        {/* Hero Banner */}
        <div className="bg-gradient-to-br from-sage-800 to-sage-950 px-6 py-16 text-center">
          <span className="text-sage-400 text-sm font-body tracking-widest uppercase">200+ Classes</span>
          <h2 className="font-display text-5xl text-cream-100 font-light mt-2 mb-4">
            Find Your <em className="text-sage-300 not-italic">Practice</em>
          </h2>
          <p className="text-sage-400 font-body max-w-lg mx-auto">
            From gentle beginner flows to advanced power yoga — every class is guided by world-class teachers.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {['All', 'Vinyasa', 'Yin', 'Hatha', 'Ashtanga', 'Restorative', 'Kundalini'].map(cat => (
              <button key={cat} className={`px-4 py-2 rounded-full text-sm font-body whitespace-nowrap transition-all ${cat === 'All' ? 'bg-sage-600 text-white' : 'glass border border-sage-200 text-sage-600 hover:border-sage-400'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {YOGA_CLASSES.map(cls => (
              <div key={cls.title} className="card-hover glass rounded-3xl overflow-hidden border border-white/60 cursor-pointer group">
                <div className={`h-48 bg-gradient-to-br ${cls.gradient} relative flex items-center justify-center`}>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm">
                    <Play size={22} className="text-white ml-1" fill="white" />
                  </div>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
                  <span className="absolute top-4 left-4 bg-white/20 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">{cls.category}</span>
                  <span className="absolute top-4 right-4 bg-black/30 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
                    <Clock size={10} /> {cls.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-sage-800 font-medium mb-1">{cls.title}</h3>
                  <p className="text-sage-500 text-xs font-body mb-3">{cls.instructor} · {cls.level}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Star size={13} className="text-cream-500" fill="currentColor" />
                      <span className="text-sage-700 text-sm font-body font-medium">{cls.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sage-400 text-xs font-body">
                      <Users size={12} /> {cls.students.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
