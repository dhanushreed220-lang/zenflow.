import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { Leaf, Eye, EyeOff, ArrowRight, Check } from 'lucide-react';

const BENEFITS = [
  'AI wellness coach available 24/7',
  '200+ yoga & meditation classes',
  'Personalized meal & fitness plans',
  '14-day free trial, cancel anytime',
];

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Head><title>Sign Up — ZenFlow</title></Head>
      <div className="min-h-screen bg-cream-50 flex">
        {/* Left panel */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-sage-800 to-sage-950 flex-col justify-between p-12 relative overflow-hidden">
          <div className="orb w-96 h-96 bg-sage-600 opacity-20 -top-32 -right-32" />
          <div className="orb w-64 h-64 bg-cream-300 opacity-10 bottom-16 left-8" />
          <Link href="/" className="flex items-center gap-2 relative z-10">
            <div className="w-9 h-9 rounded-full bg-sage-600 flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="font-display text-2xl text-cream-100">ZenFlow</span>
          </Link>
          <div className="relative z-10">
            <h2 className="font-display text-5xl text-cream-100 font-light mb-4">
              Your wellness<br />
              <em className="text-sage-300 not-italic">journey starts here</em>
            </h2>
            <p className="text-sage-400 font-body mb-8">Join 50,000+ members transforming their health.</p>
            <div className="space-y-3">
              {BENEFITS.map(b => (
                <div key={b} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-sage-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={11} className="text-white" />
                  </div>
                  <span className="text-sage-300 text-sm font-body">{b}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sage-600 text-xs font-body relative z-10">© 2025 ZenFlow. All rights reserved.</p>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex items-center justify-center px-8 py-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-sage-600 flex items-center justify-center">
                  <Leaf size={15} className="text-white" />
                </div>
                <span className="font-display text-xl text-sage-800">ZenFlow</span>
              </Link>
            </div>

            {submitted ? (
              <div className="text-center">
                <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={36} className="text-sage-600" />
                </div>
                <h2 className="font-display text-3xl text-sage-800 mb-3">Welcome aboard!</h2>
                <p className="text-sage-500 font-body mb-8">Your account is ready. Start exploring ZenFlow.</p>
                <Link href="/ai-coach" className="btn-shimmer text-white px-8 py-4 rounded-full font-medium inline-flex items-center gap-2">
                  Meet Your AI Coach <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <>
                <h1 className="font-display text-4xl text-sage-900 font-light mb-2">Create account</h1>
                <p className="text-sage-500 font-body mb-8">Start your 14-day free trial today.</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-sage-700 font-body block mb-2">Full name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full border border-sage-200 bg-white rounded-xl px-4 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors placeholder:text-sage-300"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-sage-700 font-body block mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full border border-sage-200 bg-white rounded-xl px-4 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors placeholder:text-sage-300"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-sage-700 font-body block mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        placeholder="Min. 8 characters"
                        className="w-full border border-sage-200 bg-white rounded-xl px-4 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors placeholder:text-sage-300 pr-12"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-sage-400 hover:text-sage-600">
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-shimmer text-white py-4 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group">
                    Start Free Trial
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>

                <p className="text-center text-xs text-sage-400 font-body mt-4">
                  By signing up you agree to our{' '}
                  <Link href="#" className="text-sage-600 hover:underline">Terms</Link> and{' '}
                  <Link href="#" className="text-sage-600 hover:underline">Privacy Policy</Link>.
                </p>

                <p className="text-center text-sm text-sage-500 font-body mt-6">
                  Already have an account?{' '}
                  <Link href="/login" className="text-sage-700 font-medium hover:underline">Sign in</Link>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
