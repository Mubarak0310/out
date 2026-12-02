import React, { useState, useEffect, useRef } from 'react';
import {
  Heart, MessageSquare, Navigation, Sparkles, MapPin,
  X, Send, Bot, Camera, Coffee, WifiOff, AlertCircle,
  Check, Hotel, Car, CheckCircle2, ShieldCheck, Bell, 
  User, Settings, Search, Globe, Zap, ArrowRight, Info,
  LayoutGrid, Activity
} from 'lucide-react';

const API_URL = "http://localhost:5000/api";
const GROQ_KEY = process.env.REACT_APP_GROQ_API_KEY || "";

const COLORS = {
  primary: '#7C3AED',     // Deep Violet
  primaryLight: '#DDD6FE', // Light Lavender
  primarySoft: '#F5F3FF',  // Softest Violet/White
  accent: '#A78BFA',      // Medium Violet
  danger: '#F87171',      // Red tint for SOS
  text: '#1E1B4B',        // Deep Indigo/Black text
  bg: '#F8FAFF',          // Clean light shade
};

/* ─── Shared UI Components ─────────────────────────────────── */

const GlassCard = ({ children, className = "", style = {} }) => (
  <div 
    className={`backdrop-blur-xl bg-white/70 border border-violet-100/50 shadow-2xl shadow-violet-100/10 rounded-[2.5rem] transition-all duration-300 ${className}`}
    style={style}
  >
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle, icon: Icon, color = COLORS.primary }) => (
  <div className="flex items-center gap-5 mb-8 px-2">
    <div className="p-5 rounded-[2rem] shadow-2xl shadow-violet-100 bg-white" style={{ color: color }}>
      <Icon size={32} strokeWidth={2.5} />
    </div>
    <div>
      <h2 className="text-4xl font-black text-slate-800 tracking-tighter leading-none">{title}</h2>
      <p className="text-xs font-black uppercase tracking-[0.3em] mt-2 text-violet-400">{subtitle}</p>
    </div>
  </div>
);

const ErrorBanner = ({ message, onRetry }) => (
  <div className="bg-white/90 backdrop-blur-md border border-rose-100 p-6 rounded-[2.5rem] flex items-center gap-4 mb-8 shadow-xl shadow-rose-100/20">
    <div className="p-3 bg-rose-50 rounded-2xl text-rose-500">
      <AlertCircle size={24} />
    </div>
    <div className="flex-1">
      <p className="text-sm font-black text-rose-950">System Link Error</p>
      <p className="text-xs text-rose-400 font-bold mt-0.5">{message}</p>
    </div>
    {onRetry && (
      <button onClick={onRetry} className="px-6 py-2 bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-rose-100 transition-colors">
        Retry Link
      </button>
    )}
  </div>
);

/* ─── LadyBot AI Chat ──────────────────────────────────────── */
const LadyBotChat = () => {
  const [messages, setMessages] = useState([{
    id: 'initial', role: 'assistant',
    content: "Hey sister! I'm LadyBot. I've optimized my safety protocols for your desktop workstation. How can I assist you in your travel planning today? ✨"
  }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || typing) return;
    const userMsg = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${GROQ_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are LadyBot, a luxury travel safety assistant. Provide specific safety advice in a gentle, protective tone. Use bullet points for steps.' },
            ...messages.slice(-5).map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: input }
          ],
          temperature: 0.7
        })
      });
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || "Synchronizing with safety nodes... Please stand by.";
      setMessages(prev => [...prev, { id: Date.now() + '-bot', role: 'assistant', content: reply }]);
    } catch {
      setMessages(prev => [...prev, {
        id: 'error', role: 'assistant',
        content: "Satellite link interrupted. Please verify your network stability."
      }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8 h-full max-w-7xl mx-auto items-start">
      <div className="lg:col-span-1 space-y-6 sticky top-28">
        <SectionHeader title="Safety AI" subtitle="Neural Support" icon={Bot} />
        <GlassCard className="p-8">
           <h3 className="text-xl font-black text-slate-800 mb-4 tracking-tighter italic">Protocol Status</h3>
           <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-violet-50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Model</span>
                <span className="text-xs font-black text-violet-600">Llama 3.3 Ultra</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-violet-50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Encryption</span>
                <span className="text-xs font-black text-emerald-500">End-to-End</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Uptime</span>
                <span className="text-xs font-black text-violet-600">99.9% Reliable</span>
              </div>
           </div>
        </GlassCard>
      </div>

      <div className="lg:col-span-2 flex flex-col h-[75vh]">
        <div className="flex-1 overflow-y-auto space-y-6 px-1 pb-6 no-scrollbar">
          {messages.map(m => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <GlassCard
                className={`max-w-[80%] p-6 ${
                  m.role === 'user' 
                    ? 'bg-violet-600 text-white rounded-tr-md border-transparent shadow-violet-200' 
                    : 'bg-white text-slate-700 rounded-tl-md'
                }`}
              >
                <p className="text-base font-medium leading-relaxed">{m.content}</p>
              </GlassCard>
            </div>
          ))}
          {typing && (
            <div className="flex gap-2 items-center px-6 animate-pulse">
              <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
              <div className="w-2 h-2 bg-violet-300 rounded-full"></div>
              <div className="w-2 h-2 bg-violet-200 rounded-full"></div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <GlassCard className="p-3 flex items-center gap-3 mt-auto">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            type="text"
            placeholder="Type your safety query..."
            className="bg-transparent border-none outline-none flex-1 px-8 py-5 text-base font-bold text-slate-700"
          />
          <button 
            onClick={handleSend} 
            disabled={typing} 
            className="p-5 bg-violet-600 text-white rounded-[2rem] shadow-xl shadow-violet-200 hover:scale-105 active:scale-95 transition-all"
          >
            <Send size={24} />
          </button>
        </GlassCard>
      </div>
    </div>
  );
};

/* ─── Sisterhood Hub (SQLite Chat) ────────────────────────── */
const SisterhoodChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch(`${API_URL}/messages`);
      if (!res.ok) throw new Error();
      setMessages(await res.json());
      setError(null);
    } catch {
      setError('Local Database Hub Disconnected');
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
      await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, userName: 'Member_' + Math.floor(Math.random()*999) })
      });
      setInput('');
      fetchMessages();
    } catch {
      setError('Broadcast failure. Check local SQLite instance.');
    }
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8 h-full max-w-7xl mx-auto">
      <div className="lg:col-span-1 space-y-6 sticky top-28">
        <SectionHeader title="Sisterhood" subtitle="Global Hub" icon={MessageSquare} />
        <GlassCard className="p-8 bg-violet-900 text-white border-none shadow-violet-200">
           <LayoutGrid className="mb-4 text-violet-400" size={32} />
           <h3 className="text-xl font-black mb-2 tracking-tighter italic">Live Activity</h3>
           <p className="text-xs text-violet-300 font-bold leading-relaxed mb-6">
             Connected to the local SQLite Sisterhood network. All messages are encrypted locally.
           </p>
           <div className="flex items-center gap-3 p-3 bg-white/10 rounded-2xl">
              <Activity className="text-emerald-400" size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300">Hub Active</span>
           </div>
        </GlassCard>
      </div>

      <div className="lg:col-span-3 flex flex-col h-[75vh]">
        <div className="flex-1 overflow-y-auto space-y-6 px-1 pb-6 no-scrollbar">
          {messages.map(m => (
            <div key={m.id} className="flex justify-start">
              <GlassCard className="p-6 flex gap-6 w-full max-w-3xl">
                 <div className="w-16 h-16 rounded-[2rem] bg-violet-50 text-violet-600 flex items-center justify-center font-black text-sm shrink-0 shadow-inner">
                   #{m.id}
                 </div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-2">
                     <p className="text-xs font-black text-violet-500 uppercase tracking-[0.2em]">{m.userName}</p>
                     <p className="text-[10px] text-slate-300 font-bold uppercase">{new Date(m.timestamp).toLocaleTimeString()}</p>
                   </div>
                   <p className="text-base text-slate-700 font-medium leading-relaxed">{m.text}</p>
                 </div>
              </GlassCard>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <GlassCard className="p-3 flex items-center gap-3 mt-auto">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && sendMessage()}
            type="text"
            placeholder="Share an update with the network..."
            className="bg-transparent border-none outline-none flex-1 px-8 py-5 text-base font-bold text-slate-700"
          />
          <button onClick={sendMessage} className="p-5 bg-violet-600 text-white rounded-[2rem] shadow-xl shadow-violet-200 active:scale-95 transition-all">
            <Send size={24} />
          </button>
        </GlassCard>
      </div>
    </div>
  );
};

/* ─── Home Tab ────────────────────────────────────────────── */
const HomeTab = ({ onJournal, dbLive }) => (
  <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in zoom-in-95 duration-1000">
    {/* Hero Section - Landscape Optimized */}
    <div className="grid lg:grid-cols-2 gap-8 items-center">
       <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-7xl font-black text-slate-800 tracking-tighter leading-[0.9]">
              Secure Your <br />
              <span className="text-violet-600 italic">Journey.</span>
            </h2>
            <p className="text-xl text-slate-400 font-bold max-w-md tracking-tight leading-relaxed">
              Premium safety infrastructure designed for the modern female explorer. Powered by local SQLite encryption.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
               onClick={onJournal}
               className="bg-violet-600 text-white px-10 py-6 rounded-[2.5rem] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-violet-700 transition-all shadow-2xl shadow-violet-200 group"
            >
               <Zap size={24} className="group-hover:rotate-12 transition-transform" /> Deep Entry
            </button>
            <div className="p-6 bg-white border border-violet-100 text-violet-400 rounded-[2.5rem] flex items-center justify-center shadow-xl hover:text-violet-600 transition-colors cursor-pointer">
               <Bell size={28} />
            </div>
          </div>
       </div>

       <GlassCard className="p-10 relative overflow-hidden h-[400px] flex flex-col justify-center">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-violet-100 rounded-full blur-[100px] opacity-40"></div>
          <div className="flex justify-between items-center relative z-10 mb-8">
            <div className={`p-6 rounded-[2.5rem] ${dbLive ? 'bg-violet-50 text-violet-600' : 'bg-rose-50 text-rose-500'} shadow-inner`}>
              <ShieldCheck size={48} />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-violet-400 uppercase tracking-[0.4em] mb-1">System Status</p>
              <p className="text-2xl font-black text-slate-800">{dbLive ? 'Vault: Active' : 'Vault: Standby'}</p>
            </div>
          </div>
          <div className="space-y-4 relative z-10">
             <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-violet-600 w-3/4 rounded-full"></div>
             </div>
             <p className="text-xs font-bold text-slate-400">Memory usage optimized. Local SQLite database synchronized successfully.</p>
          </div>
       </GlassCard>
    </div>

    {/* Feature Grid - Desktop Wide */}
    <div className="grid lg:grid-cols-4 gap-8">
      {[
        { title: 'Lens Guard', sub: 'A.I. Surveillance', icon: Camera, bg: 'bg-violet-100', text: 'text-violet-600' },
        { title: 'Geo-Safe', sub: 'Global Link', icon: Globe, bg: 'bg-indigo-50', text: 'text-indigo-500' },
        { title: 'Safe Café', sub: 'Verified Spots', icon: Coffee, bg: 'bg-violet-50', text: 'text-violet-400' },
        { title: 'Activity', sub: 'Live Feed', icon: Activity, bg: 'bg-slate-900', text: 'text-white' }
      ].map((f, i) => (
        <GlassCard key={i} className="p-10 group hover:translate-y-[-10px] transition-all cursor-pointer border-transparent hover:border-violet-100">
          <div className={`${f.bg} ${f.text} p-5 rounded-[2rem] w-fit mb-6 shadow-xl group-hover:rotate-6 transition-transform`}>
            <f.icon size={32} />
          </div>
          <h3 className="font-black text-slate-800 tracking-tighter text-2xl">{f.title}</h3>
          <p className="text-[11px] font-black text-violet-400 uppercase mt-3 tracking-widest">{f.sub}</p>
        </GlassCard>
      ))}
    </div>

    {/* Section Split */}
    <div className="grid lg:grid-cols-3 gap-8">
       <div className="lg:col-span-2 space-y-8">
          <SectionHeader title="Safety Insights" subtitle="Realtime Intelligence" icon={Sparkles} />
          <div className="grid gap-6">
             <GlassCard className="p-8 flex items-center gap-8 border-l-[12px] border-l-violet-600 hover:pl-10 transition-all">
                <div className="p-5 bg-violet-600 text-white rounded-[2rem] shadow-2xl shadow-violet-200">
                  <CheckCircle2 size={32} />
                </div>
                <div className="flex-1">
                   <h4 className="text-xl font-black text-slate-800 tracking-tight leading-none uppercase italic opacity-80">Security Protocol Alpha</h4>
                   <p className="text-sm font-bold text-slate-400 mt-3 uppercase tracking-widest">Environment: Verified Safe · 12:45 PM</p>
                </div>
                <button className="p-4 bg-slate-50 rounded-full text-violet-200 hover:text-violet-600 transition-colors">
                  <ArrowRight size={24} />
                </button>
             </GlassCard>

             <GlassCard className="p-8 flex items-center gap-8 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-violet-600 opacity-0 group-hover:opacity-[0.02] transition-opacity"></div>
                <div className="p-5 bg-violet-50 text-violet-400 rounded-[2rem] shadow-inner">
                  <Activity size={32} />
                </div>
                <div className="flex-1">
                   <h4 className="text-xl font-black text-slate-800 tracking-tight leading-none uppercase italic opacity-80">Syncing Node #721</h4>
                   <p className="text-sm font-bold text-slate-400 mt-3 uppercase tracking-widest">Sisterhood Hub: 54 Members Active</p>
                </div>
                <button className="p-4 bg-slate-50 rounded-full text-violet-200">
                  <ArrowRight size={24} />
                </button>
             </GlassCard>
          </div>
       </div>

       <div className="lg:col-span-1">
          <div className="bg-violet-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-violet-200 h-full flex flex-col justify-between">
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-violet-400 rounded-full blur-[120px] opacity-20"></div>
            <div>
              <Info size={40} className="text-violet-400 mb-8" />
              <h4 className="text-4xl font-black mb-6 tracking-tighter italic">Verified <br />Zones.</h4>
              <p className="text-violet-200/60 text-base font-medium leading-relaxed">
                Our proprietary algorithm verifies every single coordinate against community logs and sister reviews.
              </p>
            </div>
            <button className="mt-12 text-[12px] font-black uppercase tracking-[0.4em] flex items-center gap-4 text-white hover:gap-6 transition-all border-b-2 border-violet-500 pb-4 w-fit">
              View Map Protocols <ArrowRight size={18} />
            </button>
          </div>
       </div>
    </div>
  </div>
);

/* ─── Rides Tab ───────────────────────────────────────────── */
const RidesTab = () => {
  const [booked, setBooked] = useState(false);
  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <SectionHeader title="Safe Drive" subtitle="Encrypted Logistics" icon={Car} />
      
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <GlassCard className="lg:col-span-3 p-12 order-2 lg:order-1">
          {booked ? (
            <div className="text-center py-10">
              <div className="w-32 h-32 bg-violet-50 text-violet-600 rounded-[4rem] flex items-center justify-center mx-auto mb-10 shadow-glow">
                <CheckCircle2 size={64} />
              </div>
              <h3 className="text-4xl font-black text-slate-800 italic tracking-tighter">Unit Assigned</h3>
              <p className="text-lg text-slate-400 font-bold mt-4 uppercase tracking-[0.3em]">Vehicle Identified: LD-9283</p>
              <div className="flex gap-4 mt-12 justify-center">
                 <button onClick={() => setBooked(false)} className="px-12 py-6 bg-rose-500 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-[0.4em] shadow-2xl shadow-rose-200 transition-all hover:scale-105 active:scale-95">
                    Abort Trip
                 </button>
                 <button className="px-12 py-6 bg-slate-900 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-[0.4em] transition-all hover:scale-105">
                    SOS Alert
                 </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
               <div className="p-2 bg-violet-50 rounded-[3rem] flex gap-2 w-fit mx-auto lg:mx-0">
                  <button className="px-12 py-5 bg-white shadow-xl shadow-violet-100/40 rounded-[2.5rem] text-[11px] font-black uppercase tracking-widest text-violet-600">Immediate Shield</button>
                  <button className="px-12 py-5 text-violet-300 text-[11px] font-black uppercase tracking-widest">Scheduled Link</button>
               </div>
               
               <div className="grid gap-6">
                 <div className="bg-white/40 p-8 rounded-[2.5rem] flex items-center gap-6 border border-violet-100 focus-within:ring-8 ring-violet-50 transition-all group">
                   <MapPin size={28} className="text-violet-300 group-focus-within:text-violet-600 transition-colors" />
                   <input placeholder="Origin Node (Current Safe Zone)" className="bg-transparent w-full outline-none font-black text-lg text-slate-700 placeholder:text-violet-200" />
                 </div>
                 <div className="bg-white/40 p-8 rounded-[2.5rem] flex items-center gap-6 border border-violet-100 focus-within:ring-8 ring-violet-50 transition-all group">
                   <Navigation size={28} className="text-violet-300 group-focus-within:text-violet-600 transition-colors" />
                   <input placeholder="Destination Entry Point" className="bg-transparent w-full outline-none font-black text-lg text-slate-700 placeholder:text-violet-200" />
                 </div>
               </div>

               <button 
                 onClick={() => setBooked(true)}
                 className="w-full py-8 bg-violet-600 text-white rounded-[3rem] font-black uppercase tracking-[0.6em] shadow-[0_25px_60px_rgba(124,58,237,0.4)] mt-4 active:scale-95 transition-all text-lg"
               >
                 Initialize Drive
               </button>
            </div>
          )}
        </GlassCard>

        <div className="lg:col-span-2 space-y-6 order-1 lg:order-2">
           <GlassCard className="p-8 bg-slate-900 text-white border-none">
              <ShieldCheck className="text-violet-500 mb-6" size={40} />
              <h3 className="text-2xl font-black mb-3 italic tracking-tighter">Verified Drivers</h3>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                All LadyDrive partners have undergone biometric screening and 5-point background verification.
              </p>
           </GlassCard>
           
           <div className="space-y-4">
              {[1, 2].map(i => (
                <GlassCard key={i} className="p-6 flex items-center gap-6 group">
                   <div className="w-16 h-16 bg-violet-50 rounded-full flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                      <User size={32} />
                   </div>
                   <div className="flex-1">
                      <p className="text-sm font-black text-slate-800">Verified Sister #{i}82</p>
                      <p className="text-[10px] font-bold text-violet-400 uppercase tracking-widest mt-1">Status: Nearby · 4.98 ⭐</p>
                   </div>
                   <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-glow shadow-emerald-500/50"></div>
                </GlassCard>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};


/* ─── Safe Stays (Hotels Tab) ─────────────────────────────── */
const HotelCard = ({ hotel }) => (
  <GlassCard className="overflow-hidden group hover:translate-y-[-10px] transition-all duration-500 border-none shadow-2xl">
    <div className="relative h-64 overflow-hidden">
      <img src={hotel.image} alt={hotel.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
      <div className="absolute top-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full flex items-center gap-2 shadow-xl">
        <ShieldCheck className="text-emerald-500" size={16} />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">{hotel.safety} Safe</span>
      </div>
    </div>
    <div className="p-8">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tighter mb-1">{hotel.title}</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <MapPin size={12} className="text-violet-400" /> {hotel.location}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-violet-600 tracking-tighter">${hotel.price}</p>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">per night</p>
        </div>
      </div>
      <div className="flex gap-2 mb-8">
        {hotel.tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-violet-50 text-violet-500 text-[10px] font-black uppercase tracking-widest rounded-lg">{tag}</span>
        ))}
      </div>
      <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-violet-600 transition-all shadow-xl shadow-slate-200 hover:shadow-violet-200">
        Reserve node
      </button>
    </div>
  </GlassCard>
);

const HotelsTab = () => {
  const hotels = [
    {
      id: 1,
      title: "The Violet Atrium",
      location: "Paris, France",
      price: 245,
      safety: "98%",
      image: "/assets/stays/hotel1.png",
      tags: ["Solo Verified", "24/7 Shield", "Luxury"]
    },
    {
      id: 2,
      title: "Neon Sanctuary",
      location: "Tokyo, Japan",
      price: 189,
      safety: "99%",
      image: "/assets/stays/hotel2.png",
      tags: ["Tech-Safe", "Biometric Entry", "Central"]
    },
    {
      id: 3,
      title: "Azure Marina Lodge",
      location: "San Francisco, CA",
      price: 210,
      safety: "96%",
      image: "/assets/stays/hotel3.png",
      tags: ["Bay Front", "Encrypted Entry", "Sister-Run"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex justify-between items-end mb-12">
        <SectionHeader title="Safe Stays" subtitle="Global Vault" icon={Hotel} />
        <div className="flex gap-4 mb-8">
          <GlassCard className="px-6 py-3 border-violet-100/50 flex items-center gap-3">
            <span className="text-[10px] font-black text-violet-400 uppercase">Sort by:</span>
            <span className="text-xs font-black text-slate-700 uppercase">Highest Safety</span>
          </GlassCard>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 pb-12">
        {hotels.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>
    </div>
  );
};

/* ─── Main App Shell ────────────────────────────────────────── */


const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-8 py-4 rounded-[2.5rem] transition-all duration-500 group ${active ? 'bg-white text-violet-950 shadow-2xl shadow-white/20' : 'text-violet-300 hover:text-white'}`}
  >
    <div className={`transition-all duration-500 ${active ? 'scale-110' : 'group-hover:rotate-12'}`}>
      <Icon size={24} strokeWidth={active ? 3 : 2} />
    </div>
    <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all ${active ? 'opacity-100 max-w-xs' : 'opacity-0 max-w-0 overflow-hidden'}`}>{label}</span>
  </button>
);

const App = () => {
  const [tab, setTab] = useState('home');
  const [dbLive, setDbLive] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/messages`);
        setDbLive(res.ok);
      } catch {
        setDbLive(false);
      }
    };
    check();
    const interval = setInterval(check, 10000);
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch(tab) {
      case 'home': return <HomeTab dbLive={dbLive} onJournal={() => setJournalOpen(true)} />;
      case 'bot': return <LadyBotChat />;
      case 'hub': return <SisterhoodChat />;
      case 'rides': return <RidesTab />;
      case 'hotels': return <HotelsTab />;
      default: return <HomeTab dbLive={dbLive} onJournal={() => setJournalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-violet-200 pb-48 overflow-x-hidden" style={{ backgroundColor: COLORS.bg }}>
      
      {/* Immersive Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-violet-200/20 rounded-full blur-[180px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[900px] h-[900px] bg-indigo-100/30 rounded-full blur-[200px]"></div>
        <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-violet-100/40 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-[1600px] mx-auto px-12">
        {/* Modern Desktop Header */}
        <header className="flex justify-between items-center py-12 sticky top-0 z-50 backdrop-blur-2xl bg-white/5 -mx-12 px-12 border-b border-violet-100/10">
          <div className="flex items-center gap-6 group cursor-pointer">
            <div className="p-5 bg-violet-600 text-white rounded-[2.2rem] shadow-[0_20px_40px_rgba(124,58,237,0.3)] group-hover:scale-110 transition-transform duration-500">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter leading-none italic text-violet-950 uppercase">LadyPath</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className={`w-2 h-2 rounded-full ${dbLive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'} shadow-glow shadow-current/50`}></div>
                <span className={`text-[10px] font-black uppercase tracking-[0.4em] font-serif transition-colors ${dbLive ? 'text-violet-400' : 'text-rose-400'}`}>
                  {dbLive ? 'Secure Sync Active' : 'Offline Vault Encrypted'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <GlassCard className="px-8 flex items-center gap-4 border-white hover:border-violet-200 cursor-pointer">
              <Search size={22} className="text-violet-300" />
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Search Nodes</span>
            </GlassCard>
            <div className="p-5 bg-white rounded-[2rem] shadow-xl shadow-violet-100 text-violet-400 hover:text-violet-800 transition-all cursor-pointer hover:scale-105 active:scale-95">
              <User size={24} />
            </div>
          </div>
        </header>

        {/* Landscape Main Content */}
        <main className="min-h-[80vh] py-12 relative">
          {renderContent()}
        </main>
      </div>

      {/* Ultra-Wide Premium Floating Navigation */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[80] w-fit">
        <GlassCard className="p-3 bg-violet-950/90 shadow-[0_35px_80px_rgba(124,58,237,0.4)] border-violet-400/20 flex gap-4 transition-all duration-500 hover:px-6">
            <NavItem icon={Heart} label="Dashboard" active={tab === 'home'} onClick={() => setTab('home')} />
            <NavItem icon={Car} label="Logistics" active={tab === 'rides'} onClick={() => setTab('rides')} />
            <NavItem icon={Bot} label="A.I. Support" active={tab === 'bot'} onClick={() => setTab('bot')} />
            <NavItem icon={MessageSquare} label="The Hub" active={tab === 'hub'} onClick={() => setTab('hub')} />
            <NavItem icon={Globe} label="Stays" active={tab === 'hotels'} onClick={() => setTab('hotels')} />
        </GlassCard>
      </div>

      {/* Full-Screen Landscape Modal */}
      {journalOpen && (
        <div className="fixed inset-0 z-[100] backdrop-blur-3xl bg-violet-950/30 flex items-center justify-center p-12 transition-all">
          <GlassCard className="bg-white w-full max-w-6xl p-16 relative overflow-hidden flex gap-16">
            <button onClick={() => setJournalOpen(false)} className="absolute top-10 right-10 p-5 bg-violet-50 rounded-full text-violet-400 hover:rotate-90 hover:text-rose-400 transition-all"><X size={32} /></button>
            
            <div className="w-1/3 border-r border-violet-50 pr-16 space-y-8">
               <h2 className="text-6xl font-black text-slate-800 tracking-tighter italic leading-none">The <br /><span className="text-violet-600">Vault.</span></h2>
               <p className="text-[12px] font-black text-violet-300 uppercase tracking-[0.5em] leading-loose">
                  Local End-to-End Encrypted Storage via SQLite instance.
               </p>
               <div className="p-8 bg-violet-50 rounded-[3rem] border border-violet-100">
                  <ShieldCheck className="text-violet-600 mb-4" size={32} />
                  <p className="text-xs font-bold text-slate-500">Only you own your data. Our servers never see this content.</p>
               </div>
            </div>

            <div className="flex-1 space-y-8">
               <textarea 
                 placeholder="Reflections on your current node..."
                 className="w-full h-80 bg-violet-50/30 rounded-[3.5rem] p-12 text-lg font-bold text-slate-700 border-none outline-none focus:ring-8 ring-violet-50/50 transition-all placeholder:text-violet-200 resize-none shadow-inner"
               />
               <button className="w-full py-8 bg-violet-600 text-white rounded-[3.5rem] font-black uppercase tracking-[0.6em] shadow-2xl shadow-violet-200 active:scale-95 transition-all text-lg hover:bg-violet-700">
                 Commit to SQLite
               </button>
            </div>
          </GlassCard>
        </div>
      )}

    </div>
  );
};

export default App;
