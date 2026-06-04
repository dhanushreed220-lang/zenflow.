import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Heart, Zap, Leaf, Clock, ChefHat } from 'lucide-react';

const MEAL_PLANS = [
  { title: 'Anti-Inflammatory Reset', duration: '7 days', focus: 'Reduce inflammation, boost energy', color: 'from-green-400 to-emerald-600', icon: Leaf },
  { title: 'Yoga Practitioner Plan', duration: '14 days', focus: 'Fuel your practice & recovery', color: 'from-sage-400 to-sage-600', icon: Heart },
  { title: 'Plant-Based Performance', duration: '30 days', focus: 'Complete nutrition, zero animal products', color: 'from-teal-400 to-cyan-600', icon: Zap },
];

const RECIPES = [
  { name: 'Golden Turmeric Oat Bowl', time: '10 min', tags: ['Breakfast', 'Anti-inflammatory'], cal: 380, emoji: '🥣' },
  { name: 'Avocado & Quinoa Power Salad', time: '15 min', tags: ['Lunch', 'High-protein'], cal: 420, emoji: '🥗' },
  { name: 'Lentil Dal with Basmati', time: '25 min', tags: ['Dinner', 'Plant-based'], cal: 510, emoji: '🍲' },
  { name: 'Ashwagandha Cacao Smoothie', time: '5 min', tags: ['Snack', 'Adaptogenic'], cal: 280, emoji: '🥤' },
  { name: 'Baked Salmon with Herb Crust', time: '30 min', tags: ['Dinner', 'Omega-3'], cal: 460, emoji: '🐟' },
  { name: 'Chia Pudding Parfait', time: '5 min', tags: ['Breakfast', 'Gut health'], cal: 310, emoji: '🫙' },
];

export default function NutritionPage() {
  return (
    <>
      <Head><title>Holistic Nutrition — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">Holistic Nutrition</h1>
          <Link href="/ai-coach" className="ml-auto btn-shimmer text-white text-sm px-5 py-2.5 rounded-full font-medium">
            AI Meal Planner
          </Link>
        </header>

        {/* Hero */}
        <div className="bg-gradient-to-br from-emerald-800 to-sage-900 px-6 py-16 text-center">
          <span className="text-emerald-400 text-sm font-body tracking-widest uppercase">Eat to Thrive</span>
          <h2 className="font-display text-5xl text-cream-100 font-light mt-2 mb-4">
            Nourish Your <em className="text-emerald-300 not-italic">Whole Self</em>
          </h2>
          <p className="text-emerald-200/70 font-body max-w-lg mx-auto">
            AI-crafted meal plans, anti-inflammatory recipes, and expert nutrition guidance aligned with your wellness goals.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Meal Plans */}
          <h2 className="font-display text-3xl text-sage-800 mb-6">Curated Meal Plans</h2>
          <div className="grid md:grid-cols-3 gap-5 mb-16">
            {MEAL_PLANS.map(p => (
              <div key={p.title} className="card-hover glass rounded-2xl p-6 border border-white/60 cursor-pointer group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <p.icon size={22} className="text-white" />
                </div>
                <h3 className="font-display text-xl text-sage-800 font-medium mb-1">{p.title}</h3>
                <p className="text-sage-500 text-xs font-body mb-3">{p.duration} · {p.focus}</p>
                <Link href="/ai-coach" className="text-sage-500 text-xs hover:text-sage-700 transition-colors">
                  Customize with AI →
                </Link>
              </div>
            ))}
          </div>

          {/* Recipes */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-3xl text-sage-800">Featured Recipes</h2>
            <Link href="/ai-coach" className="text-sage-500 text-sm font-body hover:text-sage-700 transition-colors flex items-center gap-1">
              <ChefHat size={14} /> Generate with AI
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RECIPES.map(r => (
              <div key={r.name} className="card-hover glass rounded-2xl p-5 border border-white/60 cursor-pointer">
                <div className="text-4xl mb-3">{r.emoji}</div>
                <h3 className="font-display text-lg text-sage-800 font-medium mb-2">{r.name}</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex items-center gap-1 text-sage-500 text-xs font-body">
                    <Clock size={11} /> {r.time}
                  </span>
                  <span className="text-sage-400 text-xs font-body">{r.cal} kcal</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {r.tags.map(tag => (
                    <span key={tag} className="bg-sage-100 text-sage-600 text-xs px-2.5 py-1 rounded-full font-body">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
