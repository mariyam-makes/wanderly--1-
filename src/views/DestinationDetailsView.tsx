import { useState, useMemo } from 'react';
import { Heart, Star, MapPin, Calendar, HelpCircle, Thermometer, CloudRain, Wind, Landmark, ArrowRight, Table } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Destination } from '../types';
import InteractiveMap from '../components/InteractiveMap';

interface DestinationDetailsViewProps {
  destinationId: string;
  onNavigate: (view: string, targetId?: string) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onBookTrip: (trip: any) => void;
}

export default function DestinationDetailsView({ destinationId, onNavigate, wishlist, toggleWishlist, onBookTrip }: DestinationDetailsViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const destination = useMemo(() => {
    return DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
  }, [destinationId]);

  const saved = wishlist.includes(destination.id);

  // Gallery slides
  const slides = [
    destination.heroImage,
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
  ];

  // RELATED DESTINATIONS (Filtering out current)
  const relatedDestinations = useMemo(() => {
    return DESTINATIONS.filter((d) => d.id !== destination.id).slice(0, 3);
  }, [destination]);

  // Map marker coordinates matching our Destination
  const mapMarkers = [
    {
      id: `${destination.id}-main`,
      name: destination.name,
      lat: destination.coordinates.lat,
      lng: destination.coordinates.lng,
      type: 'Office' as const
    },
    ...destination.topAttractions.map((att, idx) => ({
      id: att.id,
      name: att.name,
      lat: destination.coordinates.lat + (idx === 0 ? 0.02 : -0.015),
      lng: destination.coordinates.lng + (idx === 0 ? -0.012 : 0.025),
      type: 'Attraction' as const,
      price: `$${att.cost}`
    }))
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Immersive Gallery Slider Hero Banner */}
      <section className="mx-4 relative h-[70vh] rounded-3xl overflow-hidden border border-white/10 group">
        <div className="absolute inset-0">
          <img 
            src={slides[activeSlide]} 
            alt={destination.name} 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-102"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/40 to-transparent" />
        </div>

        {/* Gallery Controls */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-12 h-1.5 rounded-full transition-all ${
                idx === activeSlide ? 'bg-luxury-gold px-4' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Text Float Info overlay */}
        <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-luxury-gold text-black rounded-lg text-[9px] font-extrabold uppercase tracking-widest font-sans">
                {destination.travelStyle} Escape
              </span>
              <span className="flex items-center gap-1 bg-black/60 text-xs text-luxury-gold font-bold px-2 py-0.5 rounded-lg border border-white/5 font-mono">
                <Star size={10} className="fill-luxury-gold text-luxury-gold" /> {destination.rating}
              </span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-6xl font-black text-white leading-none">
              {destination.name}
            </h1>
            <div className="flex items-center gap-1.5 text-white/70 text-xs font-semibold tracking-wider uppercase font-mono">
              <MapPin size={11} className="text-luxury-gold" /> {destination.country}, {destination.region}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => toggleWishlist(destination.id)}
              className={`px-5 py-3 rounded-xl border flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                saved 
                  ? 'bg-rose-500/10 border-rose-500 text-rose-400' 
                  : 'glass-panel text-white hover:border-luxury-gold'
              }`}
            >
              <Heart size={14} className={saved ? 'fill-rose-400' : ''} />
              <span>{saved ? 'Saved' : 'Save To Wishlist'}</span>
            </button>

            <button
              onClick={() => onBookTrip({
                type: 'Trip',
                name: destination.name,
                amount: destination.startingPrice
              })}
              className="px-6 py-3.5 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-extrabold uppercase tracking-[0.15em] transition-all cursor-pointer shadow-lg hover:shadow-luxury-gold/20"
            >
              Reserve Experience
            </button>
          </div>
        </div>
      </section>

      {/* Overview, Travel Tips & Weather Dashboard */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left 2 Columns: Description and Tips */}
        <div className="lg:col-span-2 space-y-10 text-left">
          {/* Destination Description */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-white border-b border-white/5 pb-3">
              Overview
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans">
              {destination.description}
            </p>
          </div>

          {/* Attractions Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
              <Landmark size={20} className="text-luxury-gold" /> Exclusive Attractions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {destination.topAttractions.map((att) => (
                <div key={att.id} className="glass-panel rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300">
                  <div className="h-44 relative">
                    <img src={att.image} alt={att.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-3 right-3 bg-black/70 px-2 py-1 rounded text-[10px] font-mono text-luxury-gold">
                      VIP Access Required
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <h4 className="font-serif text-lg font-bold text-white mb-1">{att.name}</h4>
                    <p className="text-white/60 text-xs leading-relaxed font-sans">{att.description}</p>
                    <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider pt-3 border-t border-white/5 text-white/40">
                      <span>Est: {att.estimatedTime}</span>
                      <span className="text-luxury-gold font-bold">${att.cost} Entry Credit</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Weather & Guide Details */}
        <aside className="space-y-6">
          {/* Quick Guide Card */}
          <div className="glass-panel p-6 rounded-3xl text-left space-y-4">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2">
              Privileged Briefing
            </h3>
            
            <div className="space-y-3.5">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Best Time To Visit</span>
                <p className="text-xs text-white/80 font-medium font-sans mt-0.5">{destination.bestTimeToVisit}</p>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Inclusive Privileges</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {destination.includedServices.map((srv, idx) => (
                    <span key={idx} className="bg-white/5 text-[9px] px-2 py-0.5 rounded text-white/70 uppercase font-mono tracking-wider">
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Private Concierge Tips</span>
                <ul className="space-y-2 mt-2 font-sans text-xs text-white/60 leading-relaxed list-disc list-inside">
                  {destination.travelTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Luxury Weather Dashboard */}
          <div className="glass-panel p-6 rounded-3xl text-left space-y-4">
            <h3 className="font-serif text-lg font-bold text-white flex items-center gap-1.5 border-b border-white/5 pb-2">
              <Thermometer size={16} className="text-luxury-gold animate-bounce" /> Weather Station
            </h3>

            <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
              <div>
                <span className="block text-[10px] uppercase font-mono tracking-wider text-white/40">Current Climate</span>
                <span className="text-3xl font-black font-mono text-white mt-1 block">{destination.weather.temperature}°C</span>
                <span className="text-[10px] text-luxury-gold uppercase tracking-widest font-bold font-mono">{destination.weather.condition}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] uppercase font-mono tracking-wider text-white/40">Active Season</span>
                <span className="text-xs uppercase font-extrabold text-white mt-1.5 block tracking-widest bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 px-2 py-0.5 rounded-md">
                  {destination.weather.season}
                </span>
              </div>
            </div>

            {/* Weather Forecast List */}
            <div className="space-y-2">
              {destination.weather.forecast.map((fc, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs text-white/50 py-1.5 border-b border-white/5 last:border-0 font-sans">
                  <span className="font-semibold uppercase tracking-wider">{fc.day}</span>
                  <div className="flex items-center gap-3 font-mono text-right">
                    <span>{fc.condition}</span>
                    <span className="text-white font-bold">{fc.temp}°C</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Cost Breakdown & Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* Cost breakdown widget */}
        <div className="glass-panel p-8 rounded-3xl text-left space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold flex items-center gap-1">
              <Table size={10} /> Cost Modeling
            </span>
            <h3 className="font-serif text-2xl font-black text-white">Curated Cost Breakdown</h3>
            <p className="text-white/40 text-xs">Estimated budgetary itemization in USD for pristine bookings.</p>
          </div>

          <div className="space-y-4 font-mono">
            {Object.entries(destination.costBreakdown).map(([item, cost]) => {
              const costNum = cost as number;
              return (
                <div key={item} className="space-y-1">
                  <div className="flex justify-between items-end text-xs">
                    <span className="capitalize text-white/60 tracking-wider">{item}</span>
                    <span className="text-white font-bold">${costNum}</span>
                  </div>
                  {/* Visual meter */}
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-luxury-gold h-full" 
                      style={{ width: `${(costNum / 4000) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-white/5 flex items-center justify-between">
            <div>
              <span className="block text-[9px] text-white/30 uppercase tracking-widest font-mono">Total Package Value</span>
              <span className="text-2xl font-bold font-mono text-luxury-gold">
                ${Object.values(destination.costBreakdown).reduce((acc: number, c) => acc + (c as number), 0)}
              </span>
            </div>
            
            <button
              onClick={() => onNavigate('cost-calculator')}
              className="px-4 py-2 bg-white/5 border border-white/10 hover:border-luxury-gold rounded-xl text-[10px] font-bold text-white uppercase tracking-widest transition-all"
            >
              Verify Cost Matrix
            </button>
          </div>
        </div>

        {/* Satellite Map Mockup Component */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="text-left">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Grid Telemetry</span>
            <h3 className="font-serif text-2xl font-black text-white">Bespoke Satellites</h3>
          </div>
          <InteractiveMap 
            center={destination.coordinates} 
            markers={mapMarkers} 
            zoom={12}
          />
        </div>
      </section>

      {/* Related destinations carousel */}
      <section className="bg-slate-950/40 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-8 text-left">
          <h3 className="font-serif text-2xl font-bold text-white">Suggested Alternative Paradises</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedDestinations.map((rel) => (
              <div 
                key={rel.id}
                onClick={() => {
                  onNavigate('destination-details', rel.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-luxury-gold/40 transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <img src={rel.heroImage} alt={rel.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>
                
                <div className="absolute top-4 right-4 bg-black/50 px-2 py-1 rounded text-[10px] text-luxury-gold font-mono uppercase font-bold">
                  {rel.travelStyle}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[9px] uppercase text-white/50 tracking-widest font-mono block">{rel.country}</span>
                  <h4 className="font-serif text-lg font-bold text-white mt-0.5 group-hover:text-luxury-gold transition-all">{rel.name}</h4>
                  <div className="pt-2 mt-2 border-t border-white/10 flex justify-between items-center text-[10px] text-white/50 uppercase tracking-wider">
                    <span>From ${rel.startingPrice}</span>
                    <ArrowRight size={10} className="transform group-hover:translate-x-1 duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
