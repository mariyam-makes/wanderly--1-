import { useState, useMemo } from 'react';
import { Search, Star, MapPin, Grid, Map, Wifi, Coffee, Dumbbell, Compass, HelpCircle } from 'lucide-react';
import { HOTELS } from '../data';
import { Hotel } from '../types';
import InteractiveMap from '../components/InteractiveMap';

interface HotelsViewProps {
  onNavigate: (view: string, targetId?: string) => void;
  onBookHotel: (hotel: any) => void;
}

export default function HotelsView({ onNavigate, onBookHotel }: HotelsViewProps) {
  const [viewMode, setViewMode] = useState<'List' | 'Map'>('List');
  const [searchDest, setSearchDest] = useState('');
  const [roomType, setRoomType] = useState('All');
  const [guestCount, setGuestCount] = useState('2');
  
  // Sidebar states
  const [selectedStars, setSelectedStars] = useState<number | null>(null);
  const [selectedPrice, setSelectedPrice] = useState(2500); // max price per night
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const toggleAmenity = (ame: string) => {
    if (selectedAmenities.includes(ame)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== ame));
    } else {
      setSelectedAmenities([...selectedAmenities, ame]);
    }
  };

  const amenitiesOptions = ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Breakfast', 'Pet Friendly', '24/7 Concierge'];

  // Filters calculation
  const filteredHotels = useMemo(() => {
    return HOTELS.filter((hotel) => {
      // Destination filter
      const matchesDest = hotel.name.toLowerCase().includes(searchDest.toLowerCase()) || 
                          hotel.address.toLowerCase().includes(searchDest.toLowerCase());
      
      // Star Rating filter
      const matchesStars = selectedStars === null || hotel.starRating === selectedStars;

      // Price limit filter
      const matchesPrice = hotel.pricePerNight <= selectedPrice;

      // Amenities validation
      const matchesAmenities = selectedAmenities.every((ame) => 
        hotel.amenities.includes(ame)
      );

      return matchesDest && matchesStars && matchesPrice && matchesAmenities;
    });
  }, [searchDest, selectedStars, selectedPrice, selectedAmenities]);

  // Center coordinate calculating for our hotels
  const mapCenter = useMemo(() => {
    if (filteredHotels.length > 0) {
      return filteredHotels[0].coordinates;
    }
    return { lat: 35.6854, lng: 139.7634 }; // Tokyo center default
  }, [filteredHotels]);

  // Map markers mapping
  const mapMarkers = useMemo(() => {
    return filteredHotels.map((h) => ({
      id: h.id,
      name: h.name,
      lat: h.coordinates.lat,
      lng: h.coordinates.lng,
      type: 'Hotel' as const,
      price: `$${h.pricePerNight} / night`
    }));
  }, [filteredHotels]);

  const AmenityIcon = ({ name }: { name: string }) => {
    switch (name) {
      case 'Free WiFi': return <Wifi size={13} />;
      case 'Breakfast': return <Coffee size={13} />;
      case 'Pool': return <Compass size={13} />; // using valid lucide Icons
      case 'Spa': return <Compass size={13} className="text-pink-400" />;
      case 'Gym': return <Dumbbell size={13} />;
      default: return <Compass size={13} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header with Listing view togglers */}
      <header className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-white/5 pb-8 text-left">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="text-luxury-gold animate-spin-slow w-5 h-5" />
            <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Sanctuary Hotels</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-black text-white">
            Luxury Hotel Collections
          </h1>
          <p className="text-white/50 text-xs md:text-sm font-sans max-w-lg">
            Experience world-class architectural sanctuaries, Michelin gastronomy lounges, and premium private wellness suites.
          </p>
        </div>

        {/* List View / Map View Dual Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-xl border border-white/5 font-mono select-none self-start md:self-auto">
          <button
            onClick={() => setViewMode('List')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all ${
              viewMode === 'List'
                ? 'bg-luxury-gold text-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Grid size={13} />
            <span>List Grid</span>
          </button>
          
          <button
            onClick={() => setViewMode('Map')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all ${
              viewMode === 'Map'
                ? 'bg-luxury-gold text-black'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Map size={13} />
            <span>Satellite Map</span>
          </button>
        </div>
      </header>

      {/* Hero Interactive Search Section */}
      <form 
        onSubmit={(e) => e.preventDefault()}
        className="glass-panel p-5 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4 text-left font-sans shadow-lg"
      >
        <div className="space-y-1">
          <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Destination Search</label>
          <input
            type="text"
            placeholder="Aman Tokyo, Paris..."
            value={searchDest}
            onChange={(e) => setSearchDest(e.target.value)}
            className="w-full bg-white/5 border border-white/5 hover:border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Travel Dates</label>
          <input
            type="text"
            placeholder="Flexible"
            className="w-full bg-white/5 border border-white/5 hover:border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Guests Capacity</label>
          <select
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white/80 focus:outline-none"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="4">4 Guests</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Suite Selection</label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white/80 focus:outline-none"
          >
            <option value="All">All Suites & Villas</option>
            <option value="Penthouse">Grand Penthouse</option>
            <option value="Overwater">Ocean Overwater</option>
          </select>
        </div>
      </form>

      {/* Main Filter Sidebar + Hotel Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar Filters panel */}
        <aside className="lg:col-span-1 space-y-8 glass-panel p-6 rounded-2xl h-fit">
          <div className="border-b border-white/5 pb-4">
            <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
              Filter Selection
            </h3>
          </div>

          {/* Pricing slider */}
          <div className="space-y-3 text-left">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-white/55">
              <span>Max Nightly Budget</span>
              <span className="text-luxury-gold font-bold font-sans">${selectedPrice} / Night</span>
            </div>
            <input
              type="range"
              min={500}
              max={2500}
              step={100}
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(Number(e.target.value))}
              className="w-full accent-luxury-gold h-1 bg-white/10 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono">
              <span>$500</span>
              <span>$2,500</span>
            </div>
          </div>

          {/* Star filtering */}
          <div className="space-y-3 text-left">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold block">Star rating</span>
            <div className="flex flex-col gap-2">
              {[5, 4].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setSelectedStars(selectedStars === stars ? null : stars)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold text-left flex items-center justify-between border ${
                    selectedStars === stars 
                      ? 'bg-luxury-gold/10 text-luxury-gold border-luxury-gold' 
                      : 'bg-white/5 border-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {[...Array(stars)].map((_, idx) => (
                      <Star key={idx} size={11} className="fill-current text-luxury-gold" />
                    ))}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-white/40">{stars} Stars</span>
                </button>
              ))}
            </div>
          </div>

          {/* Amenities selections */}
          <div className="space-y-3 text-left">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold block">Hotel Amenities</span>
            <div className="flex flex-col gap-2">
              {amenitiesOptions.map((ame) => {
                const checked = selectedAmenities.includes(ame);
                return (
                  <button
                    key={ame}
                    onClick={() => toggleAmenity(ame)}
                    className={`px-3.5 py-2.5 rounded-xl text-left text-xs transition-all border ${
                      checked 
                        ? 'bg-luxury-gold/10 text-luxury-gold border-luxury-gold/50' 
                        : 'bg-white/5 text-white/80 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        readOnly 
                        checked={checked} 
                        className="accent-luxury-gold rounded" 
                      />
                      <span>{ame}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Listing results panel */}
        <div className="lg:col-span-3">
          {viewMode === 'Map' ? (
            <div className="space-y-6">
              <div className="text-left bg-slate-950 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold">Active telemetry</span>
                  <p className="text-xs text-white/80 mt-1 font-sans font-medium">Displaying {filteredHotels.length} luxury developments on private grid.</p>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/30">SAT CAP: HIGH</span>
              </div>
              <InteractiveMap 
                center={mapCenter} 
                markers={mapMarkers} 
                zoom={10} 
              />
            </div>
          ) : (
            <>
              {filteredHotels.length === 0 ? (
                <div className="glass-panel text-center p-16 rounded-3xl space-y-4 text-left">
                  <div className="text-luxury-gold text-4xl font-serif">?</div>
                  <h3 className="font-serif text-2xl font-bold text-white">No Resorts Selected</h3>
                  <p className="text-white/40 text-xs font-sans max-w-sm mx-auto">
                    No establishments matching your specific configuration criteria are currently registered with this station. Try reducing filter weights.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredHotels.map((hot) => (
                    <div 
                      key={hot.id}
                      onClick={() => onNavigate('hotel-details', hot.id)}
                      className="group bg-slate-950/40 border border-white/5 hover:border-white/15 rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer flex flex-col justify-between text-left"
                    >
                      {/* Image panel */}
                      <div className="h-64 relative overflow-hidden">
                        <img 
                          src={hot.heroImage} 
                          alt={hot.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        
                        <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-xl text-[10px] uppercase font-mono text-luxury-gold font-bold tracking-widest border border-white/5">
                          {hot.starRating}-Star Sanctuary
                        </div>

                        <div className="absolute bottom-4 left-4 flex gap-1 bg-black/40 p-2 rounded-xl backdrop-blur-md">
                          {hot.amenities.slice(0, 4).map((ame, idx) => (
                            <span 
                              key={idx} 
                              className="text-white text-[10px] p-1 border border-white/10 bg-white/5 rounded-lg block"
                              title={ame}
                            >
                              <AmenityIcon name={ame} />
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Info Panel */}
                      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase truncate max-w-[180px]">
                              {hot.address}
                            </span>
                            <span className="flex items-center gap-1 text-xs font-bold text-luxury-gold">
                              <Star size={11} className="fill-luxury-gold" /> {hot.rating}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl font-bold text-white group-hover:text-luxury-gold transition-colors">
                            {hot.name}
                          </h3>
                          <p className="text-white/60 text-xs font-sans line-clamp-2 leading-relaxed">
                            {hot.description}
                          </p>
                        </div>

                        {/* Cost & Booking bottom panel */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                          <div>
                            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] block font-mono">Bespoke Rate</span>
                            <span className="text-base font-bold text-white font-mono">${hot.pricePerNight} <span className="text-white/40 text-[10px] font-sans">/ Night</span></span>
                          </div>

                          <div className="px-5 py-2.5 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-[10px] uppercase tracking-[0.2em] font-extrabold transition-all group-hover:translate-x-1 duration-300">
                            Book Suite
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
