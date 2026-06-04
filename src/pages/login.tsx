import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { Leaf, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, implement real auth (NextAuth, Clerk, etc.)
    window.location.href = '/ai-coach';
  };

  return (
    <>
      <Head><title>Sign In — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50 flex items-center justify-center px-6 py-12 relative">
        <div className="orb w-96 h-96 bg-sage-200 opacity-40 -top-32 -right-32" />
        <div className="orb w-64 h-64 bg-cream-300 opacity-50 bottom-0 left-0" />

        <div className="relative z-10 w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 justify-center mb-10">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="font-display text-2xl text-sage-800">ZenFlow</span>
          </Link>

          <div className="glass rounded-3xl p-8 border border-white/80 shadow-xl">
            <h1 className="font-display text-3xl text-sage-900 font-light mb-1 text-center">Welcome back</h1>
            <p className="text-sage-500 font-body text-sm text-center mb-8">Sign in to continue your practice.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-sage-700 font-body block mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-sage-200 bg-white/80 rounded-xl px-4 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors placeholder:text-sage-300"
                />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-sage-700 font-body">Password</label>
                  <Link href="#" className="text-xs text-sage-500 hover:text-sage-700 font-body">Forgot password?</Link>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="Your password"
                    className="w-full border border-sage-200 bg-white/80 rounded-xl px-4 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors placeholder:text-sage-300 pr-12"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-sage-400">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="w-full btn-shimmer text-white py-4 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
                Sign In
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <p className="text-center text-sm text-sage-500 font-body mt-6">
              New to ZenFlow?{' '}
              <Link href="/signup" className="text-sage-700 font-medium hover:underline">Start free trial</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
