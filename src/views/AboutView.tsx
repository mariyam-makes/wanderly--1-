import { Sparkles, Award, Users, Map, Globe, ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS } from '../data';

export default function AboutView() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
      {/* Hero Header Section */}
      <header className="relative py-16 text-center space-y-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-radial-gradient from-luxury-gold via-transparent to-transparent pointer-events-none" />
        
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="text-luxury-gold animate-pulse w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Wanderly Heritage</span>
        </div>

        <h1 className="font-serif text-4xl md:text-7xl font-black text-white leading-tight">
          Redefining Modern Hospitality
        </h1>

        <p className="font-serif text-lg md:text-2xl text-white/80 italic max-w-2xl mx-auto">
          "Where Switzerland's unmatched service heritage meets Silicon Valley innovation."
        </p>

        <p className="max-w-xl mx-auto text-xs md:text-sm text-white/50 leading-relaxed font-sans">
          Wanderly was conceived in St. Moritz to liberate discerning explorers from rigid touring schedules, offering highly intelligent generative neural modeling paired with premium concierge support.
        </p>
      </header>

      {/* Corporate Storytelling block */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
        <div className="space-y-6">
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Our Vision</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white leading-tight">
            The Digital Sanctum For Leisure Explorers
          </h2>
          <p className="text-white/70 text-xs md:text-sm leading-relaxed font-sans">
            We believe that true luxury operates invisibly. By blending high-performance cloud networks, real-time weather analytics, and deep relationships with five-star hotel collectives, we curate trips that adapt as smoothly as water.
          </p>
          <p className="text-white/70 text-xs md:text-sm leading-relaxed font-sans">
            Every hotel registered in our catalog underwent strict inspection audits evaluating acoustic insulation, bedding fiber thickness, private spa hygiene rating levels, and Michelin chef consistency checks.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden h-96 relative border border-stone-200/40 group">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80" 
            alt="Swiss Resort Heritage" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 text-left">
            <span className="text-[10px] uppercase font-mono tracking-wider text-luxury-gold font-bold">St. Moritz Headquarters</span>
            <p className="font-serif text-xl text-white font-bold">Wanderly Alpine Base Camp</p>
          </div>
        </div>
      </section>

      {/* Corporate statistics board */}
      <section className="glass-panel p-8 rounded-3xl border-2 border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative overflow-hidden">
        <div className="absolute right-0 bottom-0 pointer-events-none opacity-5 w-32 h-32">
          <Globe className="text-white w-full h-full" />
        </div>

        <div className="space-y-2">
          <span className="block text-[10px] uppercase tracking-widest text-white/30 font-mono">Travelers Served</span>
          <span className="text-3xl md:text-4xl font-extrabold font-mono text-white">10k+</span>
          <p className="text-[9px] text-luxury-gold uppercase tracking-widest font-bold">Elite members verified</p>
        </div>

        <div className="space-y-2 border-l border-white/5">
          <span className="block text-[10px] uppercase tracking-widest text-white/30 font-mono">Bespoke Resorts</span>
          <span className="text-3xl md:text-4xl font-extrabold font-mono text-[#D4AF37]">150+</span>
          <p className="text-[9px] text-white/40 uppercase tracking-widest">Aman collectives checked</p>
        </div>

        <div className="space-y-2 border-l border-white/5">
          <span className="block text-[10px] uppercase tracking-widest text-white/30 font-mono">Support network</span>
          <span className="text-3xl md:text-4xl font-extrabold font-mono text-white">24/7/365</span>
          <p className="text-[9px] text-luxury-gold uppercase tracking-widest font-bold">Satellite telemetry link</p>
        </div>

        <div className="space-y-2 border-l border-white/5">
          <span className="block text-[10px] uppercase tracking-widest text-white/30 font-mono">Verified star reviews</span>
          <span className="text-3xl md:text-4xl font-extrabold font-mono text-white">4.9 / 5</span>
          <p className="text-[9px] text-white/40 uppercase tracking-widest">Global score index</p>
        </div>
      </section>

      {/* Executive Team Section */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Our Curators</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white">The Executive Leadership</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <div 
              key={idx} 
              className="glass-panel rounded-3xl overflow-hidden hover:border-white/10 transition-all duration-300 text-left flex flex-col justify-between group"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-4 left-4">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-luxury-gold font-bold">{member.role}</span>
                  <h4 className="font-serif text-xl font-bold text-white mt-0.5">{member.name}</h4>
                </div>
              </div>

              <div className="p-6">
                <p className="text-white/65 text-xs font-sans leading-relaxed">
                  {member.bio}
                </p>
                <div className="mt-4 pt-4 border-t border-white/5 flex gap-2 justify-between items-center text-[9px] font-mono uppercase text-white/40">
                  <span>Executive Link</span>
                  <span className="text-luxury-gold">Verified signature</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
