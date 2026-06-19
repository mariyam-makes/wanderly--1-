import React, { useState } from 'react';
import { Mail, Facebook, Instagram, Twitter, ShieldCheck, Award, MapPin, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [subscriberEmail, setSubscriberEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscriberEmail.trim()) {
      setSubscribed(true);
      setSubscriberEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative mt-20 border-t border-stone-200 bg-[#EFE9DE]">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-stone-200/50">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="text-luxury-gold w-5 h-5 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Bespoke Journal</span>
          </div>
          <h3 className="font-serif text-3xl md:text-4xl text-stone-900 font-extrabold tracking-tight">
            Subscribe To The Wanderlist
          </h3>
          <p className="text-stone-900/70 text-sm mt-3 max-w-md font-sans">
            Unlock secret seasonal rates, curated itineraries, private island listings, and bespoke AI advisor early access.
          </p>
        </div>
        
        <div>
          {subscribed ? (
            <div className="p-4 rounded-xl bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-sm animate-in fade-in duration-300">
              <span className="font-bold">Subscription Confirmed.</span> Elegant privileges await you in your inbox shortly.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  placeholder="Enter your private email address"
                  value={subscriberEmail}
                  onChange={(e) => setSubscriberEmail(e.target.value)}
                  className="w-full px-5 py-4 bg-white/50 border border-stone-300/60 rounded-xl text-xs text-stone-900 placeholder-stone-500/50 focus:border-luxury-gold focus:outline-none transition-all duration-300 uppercase tracking-widest leading-none font-semibold"
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-900/40 w-4 h-4" />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-luxury-gold/10"
              >
                Request Access
              </button>
            </form>
          )}
          <p className="text-[10px] text-stone-500 mt-3 font-mono">
            * We serve discretion. Your personal data is encrypted in compliance with GDPR.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand Mission Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-luxury-gold flex items-center justify-center font-bold text-black font-serif text-sm leading-none">
              W
            </div>
            <span className="font-serif text-lg tracking-[0.1em] font-extrabold text-stone-900">WANDERLY</span>
          </div>
          <p className="text-stone-900/70 text-xs leading-relaxed font-sans">
            Merging Swiss hospitality principles with modern digital intelligence to elevate high-end tourism to bespoke works of art.
          </p>
          <div className="flex items-center gap-4 text-stone-900/40">
            <Facebook className="hover:text-luxury-gold transition-colors w-4 h-4 cursor-pointer" />
            <Instagram className="hover:text-luxury-gold transition-colors w-4 h-4 cursor-pointer" />
            <Twitter className="hover:text-luxury-gold transition-colors w-4 h-4 cursor-pointer" />
          </div>
        </div>

        {/* Column 2: Destinations */}
        <div>
          <h4 className="font-serif text-sm text-stone-900 font-bold tracking-wider uppercase mb-5">Destinations</h4>
          <ul className="space-y-2.5 text-xs text-stone-900/60">
            <li><button onClick={() => onNavigate('destinations')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Paris Collection</button></li>
            <li><button onClick={() => onNavigate('destinations')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Tokyo & Kyoto</button></li>
            <li><button onClick={() => onNavigate('destinations')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Maldives Retreats</button></li>
            <li><button onClick={() => onNavigate('destinations')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Bali Sanctuary</button></li>
          </ul>
        </div>

        {/* Column 3: Association */}
        <div>
          <h4 className="font-serif text-sm text-stone-900 font-bold tracking-wider uppercase mb-5">Corporate</h4>
          <ul className="space-y-2.5 text-xs text-stone-900/60">
            <li><button onClick={() => onNavigate('about')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Our Philosophy</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">The Founders</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Concierge Desk</button></li>
            <li><button onClick={() => onNavigate('dashboard')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">Bespoke Membership</button></li>
          </ul>
        </div>

        {/* Column 4: Quality Badges */}
        <div className="space-y-6">
          <h4 className="font-serif text-sm text-stone-900 font-bold tracking-wider uppercase">Certifications</h4>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-stone-900/75">
              <ShieldCheck className="text-luxury-gold w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] tracking-wider uppercase font-mono">Verified Safe Booking Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-stone-900/75">
              <Award className="text-luxury-gold w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] tracking-wider uppercase font-mono">Bespoke Hospitality Award 2026</span>
            </div>
            <div className="flex items-center gap-2 text-stone-900/75">
              <MapPin className="text-luxury-gold w-5 h-5 flex-shrink-0" />
              <span className="text-[10px] tracking-wider uppercase font-mono">HQ: London – Geneva – Tokyo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Under-footer copyrights */}
      <div className="bg-[#FAF6F0] py-8 border-t border-stone-200 text-center px-4">
        <p className="text-[10px] text-stone-900/50 font-mono tracking-widest uppercase">
          © {new Date().getFullYear()} WANDERLY PLATINUM CORP. ALL MAJESTIC RIGHTS RESERVED. SECURED VIA END-TO-END QUANTUM ENCRYPTION.
        </p>
      </div>
    </footer>
  );
}
