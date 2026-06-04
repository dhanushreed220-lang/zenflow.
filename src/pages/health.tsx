import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Heart, Brain, Moon, Zap, Shield, Activity } from 'lucide-react';

const METRICS = [
  { label: 'Heart Rate Variability', value: '68', unit: 'ms', status: 'Good', icon: Activity, color: 'text-rose-500', bg: 'bg-rose-50', statusColor: 'text-green-600' },
  { label: 'Resting Heart Rate', value: '62', unit: 'bpm', status: 'Excellent', icon: Heart, color: 'text-red-500', bg: 'bg-red-50', statusColor: 'text-green-600' },
  { label: 'Sleep Quality', value: '84', unit: '%', status: 'Good', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-50', statusColor: 'text-green-600' },
  { label: 'Stress Score', value: 'Low', unit: '', status: '2/10', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50', statusColor: 'text-green-600' },
  { label: 'Recovery Score', value: '78', unit: '%', status: 'Good', icon: Shield, color: 'text-teal-500', bg: 'bg-teal-50', statusColor: 'text-green-600' },
  { label: 'Energy Level', value: '7', unit: '/10', status: 'High', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50', statusColor: 'text-green-600' },
];

export default function HealthPage() {
  return (
    <>
      <Head><title>Health Tracking — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50">
        <header className="glass border-b border-sage-100 px-6 py-4 sticky top-0 z-40 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <h1 className="font-display text-2xl text-sage-800">Health Dashboard</h1>
          <Link href="/ai-coach" className="ml-auto btn-shimmer text-white text-sm px-5 py-2.5 rounded-full font-medium">
            AI Health Analysis
          </Link>
        </header>

        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="glass rounded-3xl p-6 border border-white/60 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full pulse-dot" />
              <span className="font-display text-xl text-sage-800">Today&apos;s Wellness Score</span>
            </div>
            <div className="flex items-end gap-3">
              <span className="font-display text-7xl text-sage-800 font-light">82</span>
              <span className="text-sage-500 font-body mb-2">/100 — Great day to practice!</span>
            </div>
            <p className="text-sage-500 text-sm font-body mt-2">Your HRV is strong and stress is low. Perfect conditions for an energizing yoga flow. <Link href="/ai-coach" className="text-sage-600 hover:underline">Ask Zara for a recommendation →</Link></p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {METRICS.map(m => (
              <div key={m.label} className="card-hover glass rounded-2xl p-5 border border-white/60">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 ${m.bg} rounded-xl flex items-center justify-center`}>
                    <m.icon size={18} className={m.color} />
                  </div>
                  <span className={`text-xs font-medium font-body ${m.statusColor} bg-green-50 px-2 py-1 rounded-full`}>{m.status}</span>
                </div>
                <div className="font-display text-3xl text-sage-800 font-light">
                  {m.value}<span className="text-lg text-sage-400 font-body">{m.unit}</span>
                </div>
                <div className="text-sage-500 text-xs font-body mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
