import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Leaf, Brain, Moon, Heart, Flame } from 'lucide-react';

const CATEGORIES = [
  { title: 'Yoga', icon: Leaf, href: '/yoga', gradient: 'from-sage-400 to-sage-600', desc: '200+ classes · All levels', count: 200 },
  { title: 'Meditation', icon: Moon, href: '/meditation', gradient: 'from-indigo-400 to-purple-600', desc: '80+ sessions · Beginner to advanced', count: 80 },
  { title: 'Nutrition', icon: Heart, href: '/nutrition', gradient: 'from-emerald-400 to-teal-600', desc: '50+ meal plans · 300+ recipes', count: 300 },
  { title: 'Fitness', icon: Flame, href: '/fitness', gradient: 'from-orange-400 to-red-500', desc: '100+ workouts · All fitness levels', count: 100 },
  { title: 'AI Coach', icon: Brain, href: '/ai-coach', gradient: 'from-sage-500 to-sage-700', desc: '24/7 personalized guidance · Voice AI', count: null },
];

export default function ClassesPage() {
  return (
    <>
      <Head><title>All Classes — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">All Classes</h1>
        </header>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="font-display text-5xl text-sage-900 font-light mb-4">Explore <em className="gradient-text not-italic">Everything</em></h2>
            <p className="text-sage-500 font-body">Choose your path to wellness.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {CATEGORIES.map(cat => (
              <Link key={cat.title} href={cat.href} className="card-hover glass rounded-3xl p-8 border border-white/60 flex items-center gap-6 group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                  <cat.icon size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-sage-800 font-medium">{cat.title}</h3>
                  <p className="text-sage-500 text-sm font-body mt-1">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
