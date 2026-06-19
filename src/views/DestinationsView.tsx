import { useState, useMemo } from 'react';
import { Search, Heart, Star, SlidersHorizontal, ArrowUpRight, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Destination } from '../types';

interface DestinationsViewProps {
  onNavigate: (view: string, targetId?: string) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
}

export default function DestinationsView({ onNavigate, wishlist, toggleWishlist }: DestinationsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyles, setSelectedStyles] = useState<Destination['travelStyle'][]>([]);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState(7000); // Max starting cost filter
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Toggle travel style filters
  const toggleStyle = (style: Destination['travelStyle']) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter((s) => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
    setCurrentPage(1);
  };

  const regions = ['All', 'Europe', 'Asia', 'Middle East'];
  const styles: Destination['travelStyle'][] = ['Family', 'Solo', 'Adventure', 'Luxury', 'Beach', 'Mountains'];

  // Client-side filtration logic
  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      // Search matches country or destination name
      const matchesSearch = 
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Region match
      const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;

      // Budget limit match
      const matchesBudget = dest.startingPrice <= selectedBudget;

      // Travel Styles filters
      const matchesStyle = selectedStyles.length === 0 || selectedStyles.includes(dest.travelStyle);

      return matchesSearch && matchesRegion && matchesBudget && matchesStyle;
    });
  }, [searchQuery, selectedStyles, selectedRegion, selectedBudget]);

  // Paginated elements
  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage) || 1;
  const paginatedDestinations = useMemo(() => {
    const begin = (currentPage - 1) * itemsPerPage;
    return filteredDestinations.slice(begin, begin + itemsPerPage);
  }, [filteredDestinations, currentPage]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedStyles([]);
    setSelectedRegion('All');
    setSelectedBudget(7000);
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header Panel */}
      <header className="space-y-4 text-left border-b border-white/5 pb-8">
        <div className="flex items-center gap-2">
          <Compass className="text-luxury-gold animate-bounce w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Discovery</span>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-black text-white">
          Discover Amazing Destinations
        </h1>
        <p className="text-white/50 text-sm max-w-xl font-sans">
          Filter through our elite private catalog of global retreats and boutique getaways designed for absolute refinement.
        </p>
      </header>

      {/* Main Structural Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-8 glass-panel p-6 rounded-3xl h-fit">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-luxury-gold" /> Filter Collection
            </h3>
            <button 
              onClick={handleResetFilters}
              className="text-[10px] uppercase tracking-widest text-[#D4AF37] hover:text-white font-bold transition-all"
            >
              Reset
            </button>
          </div>

          {/* Filter 1: Search */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold block">Keywords Search</span>
            <div className="relative">
              <input
                type="text"
                placeholder="Search places..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-luxury-gold rounded-xl text-xs text-white placeholder-white/30 focus:outline-none"
              />
              <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-white/30" />
            </div>
          </div>

          {/* Filter 2: Region */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold block">Continental Region</span>
            <div className="flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => {
                    setSelectedRegion(reg);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all uppercase ${
                    selectedRegion === reg
                      ? 'bg-luxury-gold text-black border border-luxury-gold'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 3: Budget Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-white/50 font-mono">
              <span className="font-bold">Max Starting Package</span>
              <span className="text-luxury-gold font-bold font-sans">${selectedBudget}</span>
            </div>
            <input
              type="range"
              min={2000}
              max={7000}
              step={200}
              value={selectedBudget}
              onChange={(e) => {
                setSelectedBudget(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full accent-luxury-gold h-1 bg-white/10 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono">
              <span>$2,000</span>
              <span>$7,000</span>
            </div>
          </div>

          {/* Filter 4: Travel Style */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold block">Travel Style</span>
            <div className="grid grid-cols-2 gap-2">
              {styles.map((style) => {
                const checked = selectedStyles.includes(style);
                return (
                  <button
                    key={style}
                    onClick={() => toggleStyle(style)}
                    className={`px-3 py-2 rounded-xl text-[11px] font-semibold text-left transition-all flex items-center gap-2 border ${
                      checked 
                        ? 'bg-luxury-gold/10 text-luxury-gold border-luxury-gold/50' 
                        : 'bg-white/5 text-white/70 hover:bg-white/10 border-white/5'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${checked ? 'bg-luxury-gold' : 'bg-white/20'}`} />
                    <span>{style}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Discovery Grid */}
        <main className="lg:col-span-3 space-y-12">
          {filteredDestinations.length === 0 ? (
            <div className="glass-panel text-center p-16 rounded-3xl space-y-4">
              <div className="text-luxury-gold text-4xl font-serif">?</div>
              <h3 className="font-serif text-2xl font-bold text-white">No Venues Match Your Filters</h3>
              <p className="text-white/40 text-xs max-w-sm mx-auto font-sans">
                Try widening your budget limits, resetting style tags, or clearing your keywords.
              </p>
              <button 
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-luxury-gold text-black hover:bg-[#B59023] rounded-xl text-xs uppercase tracking-widest font-bold font-sans transition-all"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {paginatedDestinations.map((dest) => {
                  const saved = wishlist.includes(dest.id);
                  return (
                    <div 
                      key={dest.id}
                      className="group bg-slate-950/40 border border-white/5 rounded-3xl overflow-hidden hover:border-white/15 hover:shadow-2xl transition-all duration-500 text-left flex flex-col justify-between"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={dest.heroImage} 
                          alt={dest.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                        {/* Top float indicators */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                          <span className="glass-panel px-3 py-1 text-[10px] text-white font-mono font-medium tracking-wider uppercase rounded-xl">
                            {dest.duration} Package
                          </span>
                          
                          {/* Saved Wishlist Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(dest.id);
                            }}
                            className={`p-2 rounded-full glass-panel border hover:border-rose-400 transition-all ${
                              saved 
                                ? 'text-rose-400 border-rose-400 bg-rose-400/10' 
                                : 'text-white/80 border-white/10 hover:text-rose-400'
                            }`}
                            title={saved ? "Saved in wish list" : "Save to wishlist"}
                          >
                            <Heart size={14} className={saved ? 'fill-rose-400' : ''} />
                          </button>
                        </div>

                        {/* Style indicator bottom float */}
                        <div className="absolute bottom-4 left-4 flex gap-2">
                          <span className="px-2.5 py-1 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-widest rounded-lg">
                            {dest.travelStyle} Style
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">{dest.country}</span>
                            <span className="flex items-center gap-1 text-xs font-bold text-luxury-gold">
                              <Star size={12} className="fill-luxury-gold" /> {dest.rating}
                            </span>
                          </div>
                          
                          <h2 className="font-serif text-2xl font-bold text-white group-hover:text-luxury-gold transition-colors">
                            {dest.name}
                          </h2>
                          <p className="text-white/60 text-xs leading-relaxed font-sans line-clamp-2">
                            {dest.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-white/5">
                          <div>
                            <span className="text-[9px] uppercase tracking-widest text-white/30 block font-mono">Bespoke Price</span>
                            <span className="text-base font-bold text-white font-mono">${dest.startingPrice} <span className="text-white/40 text-[10px] font-sans">/ guest</span></span>
                          </div>
                          
                          <button
                            onClick={() => onNavigate('destination-details', dest.id)}
                            className="px-5 py-2.5 bg-white/5 border border-white/10 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:text-black rounded-xl text-[10px] uppercase tracking-[0.15em] font-extrabold transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <span>Explore Suite</span>
                            <ArrowUpRight size={11} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Modern Pagination Component Widget */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-white/5 pt-6 select-none font-sans">
                  <div className="text-xs text-white/40">
                    Showing <span className="text-white font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-white font-medium">{Math.min(currentPage * itemsPerPage, filteredDestinations.length)}</span> of <span className="text-white font-medium">{filteredDestinations.length}</span> curated portfolios
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                      disabled={currentPage === 1}
                      className="p-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 border border-white/5 rounded-xl text-white transition-all cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-9 h-9 rounded-xl text-xs font-bold transition-all border ${
                            currentPage === pageNum
                              ? 'bg-luxury-gold border-luxury-gold text-black'
                              : 'bg-white/5 border-white/5 text-white/70 hover:bg-white/10'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="p-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 border border-white/5 rounded-xl text-white transition-all cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
