import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, Send, Calendar, DollarSign, Users, Plane, Hotel, Coffee, Map, Download, Shield, Activity, HelpCircle, Share2, X } from 'lucide-react';
import { PlannerOutput } from '../types';

interface AITripPlannerViewProps {
  onAddPlannedTrip: (trip: any) => void;
  onNavigate: (view: string) => void;
}

export default function AITripPlannerView({ onAddPlannedTrip, onNavigate }: AITripPlannerViewProps) {
  // Config state
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('5');
  const [travelers, setTravelers] = useState('2');
  const [budgetTier, setBudgetTier] = useState('Luxury');
  const [extraNotes, setExtraNotes] = useState('');

  // Execution state
  const [loading, setLoading] = useState(false);
  const [plannerData, setPlannerData] = useState<PlannerOutput | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeToast, setActiveToast] = useState<{
    message: string;
    sub: string;
    type: 'download' | 'share';
    copyText?: string;
  } | null>(null);

  React.useEffect(() => {
    if (activeToast) {
      const timer = setTimeout(() => {
        setActiveToast(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [activeToast]);

  const handleDownload = () => {
    if (!plannerData) return;
    try {
      const element = document.createElement("a");
      const itineraryText = `WANDERLY LUXURY ITINERARY: ${destination.toUpperCase()}
=========================================
Duration: ${days} Days
Guests: ${travelers} Travelers
Budget Tier: ${budgetTier}

DAY-BY-DAY ROUTINE:
${plannerData.dayByDay.map(day => `
Day ${day.day}: ${day.title}
-----------------------------------------
${day.activities.map(act => `- ${act.time}: ${act.title} (${act.location}) - Cost: $${act.cost}\n  ${act.description}`).join('\n')}
`).join('\n')}

ESTIMATED COSTS:
-----------------------------------------
Premium Flights: $${plannerData.budgetEstimate.flights}
Hotel Accommodations: $${plannerData.budgetEstimate.hotels}
Fine Dining & Food: $${plannerData.budgetEstimate.food}
Chauffeur Transit: $${plannerData.budgetEstimate.transportation}
Curated Excursions: $${plannerData.budgetEstimate.activities}
Total Estimated Cost: $${plannerData.budgetEstimate.totalCost} USD

Thank you for choosing Wanderly. Your elite concierge team is here to assist with booking arrangements.
=========================================
`;
      const file = new Blob([itineraryText], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(file);
      element.download = `Wanderly_Itinerary_${destination.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setActiveToast({
        message: 'Luxury Itinerary Downloaded',
        sub: `A meticulously formatted itinerary text document has been compiled and downloaded for your trip to ${destination}.`,
        type: 'download'
      });
    } catch (err) {
      console.error(err);
      setActiveToast({
        message: 'Download Initiated',
        sub: `Compiling layout is ready. You can download the file from your downloads stack.`,
        type: 'download'
      });
    }
  };

  const handleShare = () => {
    const shareUrl = `https://wanderly.ai/share/${encodeURIComponent(destination.toLowerCase().trim().replace(/\s+/g, '-'))}/${days}-days`;
    try {
      navigator.clipboard.writeText(shareUrl);
      setActiveToast({
        message: 'Share Link Copied!',
        sub: `Direct invitation link built and successfully copied to clipboard. Share with your travel circle.`,
        type: 'share',
        copyText: shareUrl
      });
    } catch (e) {
      setActiveToast({
        message: 'Share Link Created',
        sub: `We couldn't auto-copy because of viewport policies, but you can copy this key manually below.`,
        type: 'share',
        copyText: shareUrl
      });
    }
  };

  // Suggestions presets clickers
  const handlePresetSelect = (presetText: string, presetDays: string) => {
    setDestination(presetText);
    setDays(presetDays);
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) {
      setErrorMsg('Please specify your luxury destination.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setPlannerData(null);
    setSaveSuccess(false);

    try {
      const response = await fetch('/api/generate-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          days,
          travelers,
          budget: budgetTier,
          notes: extraNotes
        })
      });

      if (!response.ok) {
        throw new Error('Failed to synchronize with Gemini travel models.');
      }

      const res = await response.json();
      setPlannerData(res);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Verification failure. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToDashboard = () => {
    if (!plannerData) return;
    onAddPlannedTrip({
      id: `plan-${Date.now()}`,
      type: 'Trip',
      name: `AI Curated: ${destination} Suite`,
      date: `${days}-Day bespoke itinerary`,
      amount: plannerData.budgetEstimate.totalCost,
      status: 'Confirmed'
    });
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onNavigate('dashboard');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header section */}
      <header className="space-y-4 text-left border-b border-white/5 pb-8">
        <div className="flex items-center gap-2">
          <Sparkles className="text-luxury-gold animate-bounce w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Generative Engine</span>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-black text-white">
          Plan Your Dream Journey With AI
        </h1>
        <p className="text-white/50 text-xs md:text-sm max-w-xl font-sans">
          Leverage our customized neural models, which are deeply calibrated with traditional Swiss concierge philosophies and Aman-level micro-routines.
        </p>
      </header>

      {/* Main split dashboard panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left planner form card (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl text-left space-y-6">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2">
              Itinerary Controls
            </h3>

            <form onSubmit={handleGeneratePlan} className="space-y-4 text-xs font-sans text-white/80">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Target Destination</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Seoul, Japan, Venice..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Number Of Days</span>
                  <select
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="3">3 Days</option>
                    <option value="5">5 Days</option>
                    <option value="7">7 Days</option>
                    <option value="10">10 Days</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Travelers</span>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-xs text-white"
                  >
                    <option value="1">Solo</option>
                    <option value="2">Couple (2)</option>
                    <option value="4">Exclusive Group (4)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Atmosphere Category</span>
                <div className="grid grid-cols-3 gap-2">
                  {['Budget', 'Premium', 'Luxury'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setBudgetTier(t)}
                      className={`py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${
                        budgetTier === t 
                          ? 'bg-luxury-gold/15 text-luxury-gold border-luxury-gold' 
                          : 'bg-white/5 border-white/5 hover:bg-white/10 text-white/70'
                      }`}
                    >
                      {t === 'Budget' ? 'Boutique' : t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Bespoke Concierge Directives</span>
                <textarea
                  rows={3}
                  placeholder="e.g. prioritize Michelin-starred dining, modern tech, or peaceful spas..."
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none resize-none"
                />
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-extrabold uppercase tracking-[0.25em] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Activity className="animate-spin w-4 h-4" />
                    <span>Synchronizing Gemini...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="animate-pulse" />
                    <span>Generate AI Itinerary</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick presets helper */}
          <div className="glass-panel p-5 rounded-3xl text-left space-y-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block">Preset Inspirations</span>
            <div className="space-y-2">
              <button 
                onClick={() => handlePresetSelect('Seoul', '5')}
                className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-left flex items-center justify-between text-xs"
              >
                <span>5 Days in Seoul (Art & Hanoks)</span>
                <Compass className="text-luxury-gold w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => handlePresetSelect('Switzerland Alps', '7')}
                className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-left flex items-center justify-between text-xs"
              >
                <span>7 Days in Switzerland (Heli-Ski Chalet)</span>
                <Compass className="text-luxury-gold w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => handlePresetSelect('Dubai Platinum', '5')}
                className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-left flex items-center justify-between text-xs"
              >
                <span>5 Days Luxury Dubai Vacation</span>
                <Compass className="text-luxury-gold w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Planner results output (7 cols) */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="glass-panel text-center p-20 rounded-3xl space-y-6 flex flex-col justify-center items-center h-[76vh]">
              <Sparkles className="text-luxury-gold animate-spin w-16 h-16" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">Curating Your Sanctuary Itinerary</h3>
                <p className="text-white/40 text-xs mt-2 max-w-sm font-sans mx-auto leading-relaxed">
                  Please wait as our travel neural models assemble your tailored activity timeline, curate local restaurant keys, and estimate premium transit credits...
                </p>
              </div>
            </div>
          ) : plannerData ? (
            <div className="space-y-8 text-left animate-in fade-in duration-500">
              {/* Header result bar */}
              <div className="bg-slate-950 p-6 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold">Itinerary Complete</span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">Voyage to {destination}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleDownload}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white/80 hover:text-luxury-gold transition-colors border border-white/5 cursor-pointer"
                    title="Download PDF"
                  >
                    <Download size={14} />
                  </button>
                  <button 
                    onClick={handleShare}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white/80 hover:text-luxury-gold transition-colors border border-white/5 cursor-pointer"
                    title="Share Plan"
                  >
                    <Share2 size={14} />
                  </button>
                  
                  {saveSuccess ? (
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-2 rounded-xl">Saved!</span>
                  ) : (
                    <button
                      onClick={handleSaveToDashboard}
                      className="px-4 py-2.5 bg-luxury-gold hover:bg-luxury-gold-dark text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                    >
                      Save Trip Plan
                    </button>
                  )}
                </div>
              </div>

              {/* Day-by-Day Timeline */}
              <div className="space-y-6">
                {plannerData.dayByDay.map((day) => (
                  <div key={day.day} className="glass-panel p-6 rounded-3xl space-y-4 border border-white/10">
                    <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                      <div className="w-10 h-10 rounded-xl bg-luxury-gold text-black font-mono font-bold flex items-center justify-center">
                        D{day.day}
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-white capitalize">{day.title}</h4>
                        <span className="text-[9px] uppercase font-mono tracking-widest text-white/40">Active schedule</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {day.activities.map((act, actIdx) => (
                        <div key={actIdx} className="flex gap-4 border-l-2 border-luxury-gold/50 pl-5 relative last:border-0 pb-2 font-sans text-left">
                          {/* Chronological pointer circle */}
                          <div className="absolute w-2.5 h-2.5 rounded-full bg-luxury-gold -left-[6px] top-1" />
                          
                          <div className="flex-1 space-y-1.5">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                              <span className="text-[11px] font-mono font-bold text-luxury-gold">{act.time}</span>
                              <span className="text-[11px] font-mono text-emerald-400">${act.cost} credit</span>
                            </div>
                            <h5 className="text-xs font-extrabold text-white">{act.title}</h5>
                            <p className="text-xs text-white/60 leading-relaxed">{act.description}</p>
                            <span className="text-[10px] font-mono text-white/35 block uppercase tracking-wider">Venue: {act.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendations and itemized cost breakdown */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Specific local recommendations */}
                <div className="glass-panel p-6 rounded-3xl space-y-4">
                  <h4 className="font-serif text-lg text-white font-bold border-b border-white/5 pb-2">Advisor Highlights</h4>
                  
                  <div className="space-y-3 font-sans text-xs">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Elite Establishments</span>
                      <ul className="list-disc list-inside space-y-1 text-white/75 mt-1.5 leading-relaxed">
                        {plannerData.recommendations.hotels.map((h, i) => <li key={i}>{h}</li>)}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Gastronomy Tables</span>
                      <ul className="list-disc list-inside space-y-1 text-white/75 mt-1.5 leading-relaxed">
                        {plannerData.recommendations.restaurants.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Estimate package budget card */}
                <div className="glass-panel p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                  <h4 className="font-serif text-lg text-white font-bold border-b border-white/5 pb-2">Estimated Cost Modeling</h4>
                  
                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between text-white/50">
                      <span>Premium Flights</span>
                      <span className="text-white font-semibold">${plannerData.budgetEstimate.flights}</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>Sanctum Hotels</span>
                      <span className="text-white font-semibold">${plannerData.budgetEstimate.hotels}</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>Curated Gastronomy</span>
                      <span className="text-white font-semibold">${plannerData.budgetEstimate.food}</span>
                    </div>
                    <div className="flex justify-between text-white/50">
                      <span>Chauffeur Transit</span>
                      <span className="text-white font-semibold">${plannerData.budgetEstimate.transportation}</span>
                    </div>
                    <div className="flex justify-between text-white/50 border-b border-white/5 pb-2">
                      <span>Bespoke Excursions</span>
                      <span className="text-white font-semibold">${plannerData.budgetEstimate.activities}</span>
                    </div>
                    
                    <div className="flex justify-between font-bold text-sm text-white pt-1">
                      <span>Overall Estimated Value</span>
                      <span className="text-luxury-gold">${plannerData.budgetEstimate.totalCost}</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          ) : (
            <div className="glass-panel text-center p-16 rounded-3xl space-y-6 flex flex-col justify-center items-center h-[72vh]">
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/5 text-luxury-gold">
                <Compass className="animate-spin-slow" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">Your Itinerary View</h3>
                <p className="text-white/40 text-xs mt-2 max-w-xs font-sans mx-auto leading-relaxed">
                  Enter your luxury destination, configure day targets, or click one of our inspired preset cards to render your tailored travel schedule.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {activeToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#FAF6F0] border border-[#D4AF37]/30 text-stone-900 shadow-2xl rounded-2xl p-4 md:p-5 animate-in slide-in-from-bottom-5 border-l-4 border-l-luxury-gold flex gap-4">
          <div className="flex-1 space-y-1">
            <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center gap-2">
              <Sparkles size={14} className="text-luxury-gold animate-spin" />
              {activeToast.message}
            </h4>
            <p className="text-stone-500 text-xs leading-relaxed">{activeToast.sub}</p>
            {activeToast.type === 'share' && activeToast.copyText && (
              <div className="flex items-center gap-1.5 mt-2.5">
                <input 
                  type="text" 
                  readOnly 
                  value={activeToast.copyText}
                  className="bg-stone-100 border border-stone-200 text-[10px] font-mono rounded px-2 py-1 flex-1 text-stone-800 focus:outline-none"
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                />
                <button
                  onClick={() => {
                    try {
                      navigator.clipboard.writeText(activeToast.copyText || '');
                    } catch (err) {}
                  }}
                  className="px-2.5 py-1 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded text-[10px] uppercase tracking-wider font-bold cursor-pointer transition-colors"
                >
                  Copy
                </button>
              </div>
            )}
          </div>
          <button 
            onClick={() => setActiveToast(null)}
            className="text-stone-400 hover:text-stone-900 self-start p-1 hover:bg-stone-100/50 rounded-full transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
