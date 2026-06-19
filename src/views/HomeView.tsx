import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Star, MapPin, Calendar, Users, DollarSign, ArrowRight, ArrowLeft, Shield, Sparkles, Award, Headphones } from 'lucide-react';
import { DESTINATIONS, USER_REVIEWS } from '../data';
import { Destination } from '../types';

interface HomeViewProps {
  onNavigate: (view: string, targetId?: string) => void;
  onBookTrip: (trip: any) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
}

export default function HomeView({ onNavigate, onBookTrip, wishlist, toggleWishlist }: HomeViewProps) {
  // Reviews Carousel State
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Search Bar State
  const [searchDest, setSearchDest] = useState('');
  const [searchBudget, setSearchBudget] = useState('Luxury');
  const [searchTravelers, setSearchTravelers] = useState('2');
  const [searchCheckIn, setSearchCheckIn] = useState('');
  const [searchCheckOut, setSearchCheckOut] = useState('');

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % USER_REVIEWS.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + USER_REVIEWS.length) % USER_REVIEWS.length);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to Destinations view and pass search queries
    onNavigate('destinations');
  };

  const floatingDestinations = DESTINATIONS.slice(0, 6);
  const popularGrid = DESTINATIONS;

  const trendingTrips = [
    {
      id: 'trend-1',
      title: 'Monaco Grandeur Escape',
      destination: 'French Riviera & Monaco',
      duration: '4 Days',
      price: 5200,
      image: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=600&q=80',
      included: ['Yacht Charter', 'Michelin Buffet', 'VIP Casino Boarding']
    },
    {
      id: 'trend-2',
      title: 'Kyoto Imperial Serenity',
      destination: 'Kyoto, Japan',
      duration: '6 Days',
      price: 4100,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      included: ['Private Hanok Garden Rest', 'Buddhist Tea Ritual', 'Personal Kimono Tailor']
    },
    {
      id: 'trend-3',
      title: 'Zermatt Peak Heli-Skiing',
      destination: 'Zermatt, Switzerland',
      duration: '5 Days',
      price: 6800,
      image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=600&q=80',
      included: ['Matterhorn Summit Heli-Drop', '5-Star Chalet', 'Wine & Cheese Salon']
    }
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Dynamic Live Water Ripple SVG Filter */}
        <svg className="absolute w-0 h-0 pointer-events-none select-none" aria-hidden="true">
          <defs>
            <filter id="water-ripple-filter" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.015 0.02" 
                numOctaves="2" 
                result="waveNoise animate"
              >
                <animate 
                  attributeName="baseFrequency" 
                  dur="30s" 
                  values="0.015 0.02;0.02 0.04;0.015 0.02" 
                  repeatCount="indefinite" 
                />
              </feTurbulence>
              <feDisplacementMap 
                in="SourceGraphic" 
                in2="waveNoise animate" 
                scale="15" 
                xChannelSelector="R" 
                yChannelSelector="G" 
              />
            </filter>
          </defs>
        </svg>

        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
            alt="Cinematic Luxury Destination" 
            className="w-full h-full object-cover opacity-35 select-none"
            style={{ 
              filter: "url(#water-ripple-filter)" 
            }}
            initial={{ scale: 1.05, x: 0, y: 0 }}
            animate={{ 
              scale: [1.05, 1.12, 1.08, 1.05],
              x: [0, 10, -8, 0],
              y: [0, -5, 8, 0]
            }}
            transition={{ 
              duration: 35, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          {/* Shimmer overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-rich-black/70" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-rich-black/50" />
        </div>

        {/* Layered gentle animated water waves at the page junction */}
        <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none overflow-hidden z-[2]">
          {/* Wave Layer 1: Distant soft swell */}
          <motion.svg
            viewBox="0 0 1440 120"
            className="absolute bottom-0 w-[120%] h-24 fill-[#FAF6F0]/40 opacity-70"
            initial={{ x: "-10%" }}
            animate={{ x: ["-10%", "-2%", "-10%"], y: [6, -4, 6] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            preserveAspectRatio="none"
          >
            <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z" />
          </motion.svg>

          {/* Wave Layer 2: Main tidal wave fusing into cream bg */}
          <motion.svg
            viewBox="0 0 1440 120"
            className="absolute bottom-0 w-[130%] h-20 fill-[#FAF6F0]"
            initial={{ x: "-5%" }}
            animate={{ x: ["-5%", "-15%", "-5%"], y: [-3, 5, -3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            preserveAspectRatio="none"
          >
            <path d="M0,64L120,58.7C240,53,480,43,720,48C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z" />
          </motion.svg>
        </div>

        <div className="relative z-10 max-w-5xl text-center space-y-8 animate-in fade-in duration-1000">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="text-luxury-gold animate-bounce w-5 h-5" />
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-extrabold">Curated Experiences</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight">
            Explore The <span className="text-luxury-gold underline decoration-white/20">World</span>
          </h1>

          <p className="font-serif text-xl md:text-2xl text-white/90 italic tracking-wider">
            Find Your Perfect Adventure
          </p>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-white/70 leading-relaxed font-sans">
            Discover breathtaking global sanctuaries, five-star private villa collections, legendary gastronomy trails, and customized generative AI travel coordination.
          </p>

          {/* Search Widget */}
          <form 
            onSubmit={handleSearchSubmit}
            className="w-full max-w-4xl mx-auto glass-panel p-4 md:p-6 rounded-3xl mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end text-left gold-box-glow hover:border-white/10 transition-all duration-500"
          >
            {/* Input 1: Destination */}
            <div className="col-span-1 md:col-span-2 space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-white/50 font-bold flex items-center gap-1.5">
                <MapPin size={10} className="text-luxury-gold" /> Destination or Country
              </label>
              <input
                type="text"
                placeholder="Where would you like to explore?"
                value={searchDest}
                onChange={(e) => setSearchDest(e.target.value)}
                className="w-full bg-white/5 border border-white/5 hover:border-white/15 focus:border-luxury-gold/50 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
              />
            </div>

            {/* Input 2: Dates */}
            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-white/50 font-bold flex items-center gap-1.5">
                <Calendar size={10} className="text-luxury-gold" /> Check In & Out
              </label>
              <div className="grid grid-cols-2 gap-1">
                <input
                  type="date"
                  value={searchCheckIn}
                  onChange={(e) => setSearchCheckIn(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-2 text-[10px] text-white/80 focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
                />
                <input
                  type="date"
                  value={searchCheckOut}
                  onChange={(e) => setSearchCheckOut(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-2 text-[10px] text-white/80 focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
                />
              </div>
            </div>

            {/* Input 3: Guests & Budget */}
            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-white/50 font-bold flex items-center gap-1.5">
                <Users size={10} className="text-luxury-gold" /> Guests & Tier
              </label>
              <div className="grid grid-cols-2 gap-1">
                <select
                  value={searchTravelers}
                  onChange={(e) => setSearchTravelers(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-2 text-[10px] text-white/80 focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
                <select
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-2 text-[10px] text-white/80 focus:outline-none focus:border-luxury-gold/50 cursor-pointer"
                >
                  <option value="Budget">Standard</option>
                  <option value="Premium">Premium</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>
            </div>

            {/* Premium Gold Search Trigger */}
            <div className="h-full">
              <button
                type="submit"
                className="w-full h-[41px] bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:shadow-luxury-gold/20"
              >
                <Search size={14} />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Floating Destination Cards Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-2 mb-12">
          <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Showcase</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">Floating Destinations</h2>
          <p className="text-white/50 text-xs md:text-sm">Bespoke escapes with direct booking privileges.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {floatingDestinations.map((dest) => (
            <div 
              key={dest.id}
              onClick={() => onNavigate('destination-details', dest.id)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-luxury-gold/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-luxury-gold/10"
            >
              {/* Image with zoom on hover effect */}
              <div className="absolute inset-0">
                <img 
                  src={dest.heroImage} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/20 to-transparent" />
              </div>

              {/* Badges */}
              <div className="absolute top-3 left-3 flex justify-between w-[88%] items-center">
                <span className="px-2 py-1 glass-panel text-[9px] rounded-lg text-white font-mono font-medium tracking-wider">
                  {dest.duration}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-luxury-gold font-bold glass-panel px-1.5 py-0.5 rounded-lg">
                  <Star size={8} className="fill-luxury-gold" /> {dest.rating}
                </span>
              </div>

              {/* Informational Text Bottom */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1 text-left">
                <div className="text-[10px] uppercase tracking-widest text-white/60 font-mono">{dest.country}</div>
                <h4 className="font-serif text-lg font-bold text-white group-hover:text-luxury-gold transition-colors">
                  {dest.name}
                </h4>
                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-white/40 group-hover:text-white transition-colors">
                  <span className="text-[9px] uppercase tracking-wider font-semibold">From ${dest.startingPrice}</span>
                  <ArrowRight size={10} className="transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations Grid (Page 1 requested grid) */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="text-left space-y-1">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">Curated Portfolios</span>
            <h2 className="font-serif text-3xl md:text-5xl font-black text-white">Popular Destinations</h2>
          </div>
          <button 
            onClick={() => onNavigate('destinations')}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-luxury-gold hover:text-white transition-colors"
          >
            <span>Browse Full Catalog</span> <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {popularGrid.map((dest) => (
            <div 
              key={dest.id}
              onClick={() => onNavigate('destination-details', dest.id)}
              className="group bg-slate-950/40 border border-white/5 rounded-3xl overflow-hidden hover:border-white/15 hover:shadow-xl transition-all duration-500 cursor-pointer text-left"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={dest.heroImage} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 glass-panel px-2 py-1 rounded-xl text-[10px] text-white font-mono uppercase tracking-wider">
                  {dest.travelStyle}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">{dest.country}</span>
                    <h3 className="font-serif text-xl font-bold text-white mt-1 group-hover:text-luxury-gold transition-colors">{dest.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-white/5 rounded-lg text-xs font-bold text-luxury-gold">
                    <Star size={12} className="fill-luxury-gold" /> {dest.rating}
                  </div>
                </div>

                <p className="text-white/60 text-xs leading-relaxed font-sans line-clamp-2">
                  {dest.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div>
                    <span className="block text-[8px] uppercase tracking-widest text-white/30 font-mono">Bespoke Starting price</span>
                    <span className="text-sm font-semibold text-white font-mono">${dest.startingPrice} <span className="text-white/40 text-[10px] font-sans">/ Guest</span></span>
                  </div>
                  <div className="px-3.5 py-1.5 bg-white/5 group-hover:bg-luxury-gold group-hover:text-black rounded-xl text-[10px] uppercase tracking-[0.1em] font-extrabold transition-all">
                    Explore Details
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Trips Section */}
      <section className="bg-slate-950/60 py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">Limited Departures</span>
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">Trending Trips</h2>
            <p className="text-white/50 text-xs md:text-sm">Secure reservations immediately for exclusive seasonal packages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trendingTrips.map((trip) => (
              <div 
                key={trip.id}
                className="glass-panel rounded-3xl overflow-hidden hover:border-luxury-gold/30 transition-all duration-500 text-left flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={trip.image} 
                    alt={trip.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="px-3 py-1 bg-black/70 backdrop-blur-md rounded-xl text-[10px] font-mono text-luxury-gold uppercase tracking-wider font-bold">
                      {trip.duration} Package
                    </span>
                    <span className="px-3 py-1 bg-luxury-gold text-black rounded-xl text-[10px] uppercase tracking-widest font-extrabold">
                      Trending
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase tracking-widest font-mono">
                      <MapPin size={10} className="text-luxury-gold" /> {trip.destination}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-luxury-gold transition-colors">
                      {trip.title}
                    </h3>
                  </div>

                  {/* Included Services */}
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">Privileges Included</span>
                    <div className="flex flex-wrap gap-1.5">
                      {trip.included.map((srv, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/5 text-[9px] text-white/70 px-2.5 py-1 rounded-lg uppercase tracking-wider font-mono">
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-white/30 block font-mono">Guaranteed cost</span>
                      <span className="text-xl font-bold text-white font-mono">${trip.price}</span>
                    </div>
                    <button
                      onClick={() => onBookTrip({
                        type: 'Trip',
                        name: trip.title,
                        amount: trip.price
                      })}
                      className="px-5 py-3 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer shadow-md"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Wanderly Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">Unrivaled Excellence</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-white">Why Choose Wanderly</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-white/10 transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-luxury-gold/10 flex items-center justify-center text-luxury-gold border border-luxury-gold/20">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">AI Trip Planning</h3>
            <p className="text-white/60 text-xs leading-relaxed font-sans">
              Dynamic Neural Network recommendation models construct perfectly optimized hourly schedules matching your tempo instantly.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-white/10 transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
              <Shield size={20} />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">Luxury Hotels</h3>
            <p className="text-white/60 text-xs leading-relaxed font-sans">
              Exclusive corporate relationships unlock complimentary upgrades, Michelin breakfasts, and early keys at premium resort collectives.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-white/10 transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 border border-sky-500/20">
              <Award size={20} />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">Best Price Guarantee</h3>
            <p className="text-white/60 text-xs leading-relaxed font-sans">
              We match any luxury itinerary rate while retaining bespoke platinum membership perks and specialized concierge credits.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-white/10 transition-all text-left">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-400 border border-pink-500/20">
              <Headphones size={20} />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">24/7 Support</h3>
            <p className="text-white/60 text-xs leading-relaxed font-sans">
              A designated human hospitality advisor remains active on WhatsApp and Satellite call anytime to solve delays instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="bg-[#0f172a]/20 py-16 border-y border-white/5 relative overflow-hidden">
        {/* Subtle decorative quote marks background */}
        <div className="absolute right-10 bottom-4 font-serif text-[180px] text-white/3 select-none pointer-events-none font-bold italic leading-none">
          ”
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">Trusted Globally</span>
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-white">Guest Reflections</h2>
          </div>

          <div className="glass-panel-light p-8 md:p-12 rounded-3xl space-y-6 relative border border-white/10 gold-box-glow hover:border-white/20 transition-all duration-500">
            {/* User rating stars */}
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="text-luxury-gold fill-luxury-gold" />
              ))}
            </div>

            <p className="font-serif text-lg md:text-xl text-white/90 italic leading-relaxed tracking-wide">
              "{USER_REVIEWS[activeReviewIndex].review}"
            </p>

            <div className="flex flex-col items-center gap-3">
              <img 
                src={USER_REVIEWS[activeReviewIndex].userImage} 
                alt={USER_REVIEWS[activeReviewIndex].name} 
                className="w-16 h-16 rounded-full border-2 border-luxury-gold object-cover shadow-lg"
              />
              <div>
                <h4 className="font-serif text-base font-bold text-white">{USER_REVIEWS[activeReviewIndex].name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] mt-0.5">{USER_REVIEWS[activeReviewIndex].country}</p>
              </div>
            </div>

            {/* Carousel navigation buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none md:-left-8 md:-right-8">
              <button 
                onClick={prevReview}
                className="p-3 bg-slate-950 hover:bg-luxury-gold hover:text-black text-white/80 rounded-full border border-white/10 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <ArrowLeft size={16} />
              </button>
              <button 
                onClick={nextReview}
                className="p-3 bg-slate-950 hover:bg-luxury-gold hover:text-black text-white/80 rounded-full border border-white/10 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
