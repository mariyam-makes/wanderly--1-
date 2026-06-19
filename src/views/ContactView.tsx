import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, CheckCircle, Headphones, Send, HelpCircle } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4500);
  };

  const StMoritzCenter = { lat: 46.4908, lng: 9.8355 };
  const contactMarkers = [
    {
      id: 'st-moritz-hq',
      name: 'Wanderly Global HQ (St. Moritz)',
      lat: 46.4908,
      lng: 9.8355,
      type: 'Office' as const
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24 animate-in fade-in duration-500">
      {/* Header section */}
      <header className="relative text-center space-y-6">
        <div className="flex items-center justify-center gap-2">
          <Headphones className="text-luxury-gold animate-bounce w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">24/7 Global Desk</span>
        </div>

        <h1 className="font-serif text-4xl md:text-7xl font-black text-white leading-tight">
          Connect With Our Advising Curators
        </h1>

        <p className="max-w-xl mx-auto text-xs md:text-sm text-white/50 leading-relaxed font-sans">
          Whether customizing private heli-ski coordinates or organizing bespoke wedding spaces, our Switzerland representatives will coordinate with you.
        </p>
      </header>

      {/* Grid split: Left contact info and map, Right Contact Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left Side: Contact details + HQ satellite locator (5 cols) */}
        <div className="lg:col-span-5 space-y-8 text-left flex flex-col justify-between">
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Contact Details</span>
            
            <div className="space-y-5 font-sans text-xs text-white/70">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-white/5 border border-white/5 rounded-xl text-luxury-gold">
                  <MapPin size={16} />
                </span>
                <div>
                  <h4 className="text-white font-extrabold pb-0.5">Alpine Headquarters</h4>
                  <p>Via Serlas 24, 7500 St. Moritz, Switzerland</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="p-3 bg-white/5 border border-white/5 rounded-xl text-luxury-gold">
                  <Phone size={16} />
                </span>
                <div>
                  <h4 className="text-white font-extrabold pb-0.5 font-sans">Satellite Priority Lounge</h4>
                  <p>+41 (81) 837-7722</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="p-3 bg-white/5 border border-white/5 rounded-xl text-luxury-gold">
                  <Mail size={16} />
                </span>
                <div>
                  <h4 className="text-white font-extrabold pb-0.5">Direct Curators Inbox</h4>
                  <p>concierge@wanderly.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="p-3 bg-white/5 border border-white/5 rounded-xl text-luxury-gold">
                  <Calendar size={16} />
                </span>
                <div>
                  <h4 className="text-white font-extrabold pb-0.5">Representative Hours</h4>
                  <p>Direct active desk is staffed 24/7/365</p>
                </div>
              </div>
            </div>
          </div>

          {/* HQ map viewport */}
          <div className="space-y-3">
            <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold block">HQ Satellite Locator</span>
            <InteractiveMap 
              center={StMoritzCenter} 
              markers={contactMarkers} 
              zoom={13} 
            />
          </div>
        </div>

        {/* Right Side: Glass Contact form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 rounded-3xl space-y-6 text-left border-2 border-white/5 shadow-2xl h-full flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-gold font-bold block mb-1">Direct Secure Dispatch</span>
              <h3 className="font-serif text-2xl font-black text-white">Transmit Inquiries Below</h3>
              <p className="text-white/40 text-xs mt-1">Expected reply latency for premium accounts is under 4 minutes.</p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-5 text-xs font-sans text-white/85 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Your Identity Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jean Dupont"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-luxury-gold rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Your Email coordinate</span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. jean@paris.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-luxury-gold rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Voyage Subject / Intended Place</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Heli-ski booking in Zermatt"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-luxury-gold rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Details of your request</span>
                <textarea
                  required
                  rows={4}
                  placeholder="Specify group counts, date envelopes, gourmet preferences, or aviation options..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-luxury-gold rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none resize-none transition-all"
                />
              </div>

              {success && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle size={15} className="animate-pulse" />
                  <span>Secure Transmission Successful. A Switzerland representative is assigning your dossier now.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-extrabold uppercase tracking-[0.25em] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
              >
                <Send size={13} />
                <span>Transmit Secure Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
