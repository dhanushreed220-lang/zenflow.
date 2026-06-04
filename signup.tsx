import Head from 'next/head';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { Brain, Send, Mic, MicOff, Volume2, VolumeX, ArrowLeft, Leaf, Sparkles, Zap, Heart, Wind, Flame } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  { icon: Leaf, text: 'Create a morning yoga sequence for me', color: 'text-sage-600' },
  { icon: Wind, text: 'Guide me through breathwork for anxiety', color: 'text-blue-600' },
  { icon: Heart, text: 'Suggest an anti-inflammatory meal plan', color: 'text-rose-600' },
  { icon: Flame, text: 'Design a 20-min HIIT workout', color: 'text-orange-600' },
  { icon: Brain, text: 'Help me meditate for better sleep', color: 'text-purple-600' },
  { icon: Zap, text: 'Analyze my wellness and give tips', color: 'text-yellow-600' },
];

export default function AICoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Namaste 🙏 I'm Zara, your AI wellness coach. I'm here to guide your yoga practice, meditation, nutrition, and fitness journey. How can I support your wellbeing today? You can also use voice by clicking the microphone button!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined') return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) =>
      v.name.includes('Samantha') || v.name.includes('Karen') || v.lang === 'en-US'
    );
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (typeof window === 'undefined') return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition not supported in your browser. Try Chrome.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || loading) return;
    setInput('');

    const userMsg: Message = { role: 'user', content, timestamp: new Date() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.reply || "I'm sorry, I couldn't process that. Please try again.";
      const assistantMsg: Message = { role: 'assistant', content: reply, timestamp: new Date() };
      setMessages((prev) => [...prev, assistantMsg]);
      speak(reply);
    } catch {
      const errMsg: Message = {
        role: 'assistant',
        content: 'I am having trouble connecting right now. Please check your API key in Vercel settings.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      <Head>
        <title>AI Wellness Coach — ZenFlow</title>
      </Head>
      <div className="min-h-screen bg-cream-50 flex flex-col">
        <header className="glass border-b border-sage-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-40">
          <Link href="/" className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
            <ArrowLeft size={20} className="text-sage-600" />
          </Link>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="font-display text-xl text-sage-800">Zara — AI Wellness Coach</div>
            <div className="flex items-center gap-1.5 text-xs text-green-600">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot" />
              {speaking ? 'Speaking...' : listening ? 'Listening...' : 'Active · Ready to help'}
            </div>
          </div>
          <Link href="/" className="flex items-center gap-1.5 mr-2">
            <Leaf size={16} className="text-sage-500" />
            <span className="font-display text-lg text-sage-700 hidden md:block">ZenFlow</span>
          </Link>
          <button
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              if (typeof window !== 'undefined') window.speechSynthesis.cancel();
              setSpeaking(false);
            }}
            className={`p-2.5 rounded-xl transition-colors ${voiceEnabled ? 'bg-sage-100 text-sage-600' : 'bg-gray-100 text-gray-400'}`}
          >
            {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </header>

        <div className="flex flex-1 overflow-hidden max-w-4xl mx-auto w-full">
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex-shrink-0 flex items-center justify-center mt-1">
                      <Brain size={16} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div
                      className={`px-5 py-3.5 rounded-2xl text-sm font-body leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-sage-600 text-white rounded-tr-sm'
                          : 'bg-white border border-sage-100 text-sage-700 rounded-tl-sm shadow-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="text-xs text-sage-400 font-body px-1">{formatTime(msg.timestamp)}</span>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-9 h-9 rounded-full bg-sage-100 flex-shrink-0 flex items-center justify-center mt-1 text-sage-600 text-xs font-medium">
                      You
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 flex-shrink-0 flex items-center justify-center">
                    <Brain size={16} className="text-white" />
                  </div>
                  <div className="bg-white border border-sage-100 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
                    <div className="flex gap-1.5 items-center">
                      <Sparkles size={14} className="text-sage-400 animate-pulse" />
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className="w-2 h-2 bg-sage-400 rounded-full pulse-dot"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-6 pb-4">
                <p className="text-xs text-sage-400 font-body mb-3 text-center">Quick start — tap a suggestion:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p.text}
                      onClick={() => sendMessage(p.text)}
                      className="glass border border-sage-100 rounded-xl px-3 py-2.5 text-xs font-body text-sage-600 hover:bg-white transition-all text-left flex items-start gap-2 hover:border-sage-200"
                    >
                      <p.icon size={14} className={`${p.color} flex-shrink-0 mt-0.5`} />
                      {p.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-sage-100 bg-white/80 backdrop-blur px-6 py-4">
              <div className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder={listening ? '🎙 Listening...' : 'Ask Zara about yoga, meditation, nutrition, or fitness...'}
                    rows={1}
                    className="w-full bg-sage-50 border border-sage-200 rounded-2xl px-5 py-3.5 text-sm font-body text-sage-700 outline-none focus:border-sage-400 transition-colors resize-none placeholder:text-sage-400"
                    style={{ minHeight: '52px', maxHeight: '120px' }}
                  />
                </div>
                <button
                  onClick={listening ? stopListening : startListening}
                  className={`p-3.5 rounded-xl transition-all flex-shrink-0 ${
                    listening ? 'bg-red-500 text-white shadow-lg scale-110' : 'bg-sage-100 text-sage-600 hover:bg-sage-200'
                  }`}
                >
                  {listening ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="p-3.5 btn-shimmer text-white rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0 shadow-md hover:shadow-lg"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-center text-xs text-sage-400 font-body mt-2">
                Powered by Claude AI · Press Enter to send
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
