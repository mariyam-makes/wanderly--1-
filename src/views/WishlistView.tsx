import { Star, Trash2, ArrowRight, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Destination } from '../types';

interface WishlistViewProps {
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  onNavigate: (view: string, targetId?: string) => void;
}

export default function WishlistView({ wishlist, toggleWishlist, onNavigate }: WishlistViewProps) {
  // Mapping current saved items IDs into high-fidelity destinations list
  const savedDestinations = DESTINATIONS.filter((d) => wishlist.includes(d.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header section */}
      <header className="space-y-4 text-left border-b border-white/5 pb-8">
        <div className="flex items-center gap-2">
          <Compass className="text-luxury-gold animate-bounce w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Collection Vault</span>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-black text-white">
          My Saved Wishlist
        </h1>
        <p className="text-white/50 text-xs md:text-sm max-w-xl font-sans">
          Contemplate, secure quotes, or execute immediate priority bookings of your curated luxury getaways.
        </p>
      </header>

      {/* Main Grid display area */}
      {savedDestinations.length === 0 ? (
        /* Majestic Illustration Empty State */
        <div className="glass-panel text-center py-24 px-6 rounded-3xl space-y-6 max-w-xl mx-auto gold-box-glow">
          <div className="relative w-32 h-32 mx-auto flex items-center justify-center rounded-full bg-white/5 border border-white/5">
            <Compass className="text-[#D4AF37] animate-spin-slow w-16 h-16 opacity-35" />
            <div className="absolute w-20 h-20 border border-dashed border-luxury-gold/20 rounded-full animate-ping opacity-20" />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-white">Your Collection is Empty</h3>
            <p className="text-white/50 text-xs leading-relaxed max-w-xs mx-auto">
              Browse through our exclusive suite selections, and click the delicate heart emblem on cards to save destinations here.
            </p>
          </div>

          <button
            onClick={() => onNavigate('destinations')}
            className="px-6 py-3.5 bg-luxury-gold hover:bg-[#B59023] text-black text-xs font-bold uppercase tracking-[0.2em] rounded-xl transition-all font-sans cursor-pointer shadow-lg hover:shadow-luxury-gold/15"
          >
            Discover Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {savedDestinations.map((dest) => (
            <div 
              key={dest.id}
              className="group bg-slate-950/50 border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all duration-500 flex flex-col justify-between text-left"
            >
              <div className="h-56 relative overflow-hidden">
                <img src={dest.heroImage} alt={dest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                {/* Trash Deletion float trigger on top right */}
                <button
                  onClick={() => toggleWishlist(dest.id)}
                  className="absolute top-4 right-4 p-2.5 bg-black/60 backdrop-blur-md rounded-full text-white/70 hover:text-rose-400 border border-white/5 transition-colors cursor-pointer"
                  title="Remove from wishlist"
                >
                  <Trash2 size={13} />
                </button>

                <div className="absolute top-4 left-4 bg-luxury-gold text-black text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg shadow-md font-mono">
                  {dest.travelStyle} Style
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
                    <span>{dest.country}</span>
                    <span className="flex items-center gap-0.5"><Star size={10} className="fill-luxury-gold text-luxury-gold" /> {dest.rating}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-luxury-gold transition-colors">{dest.name}</h3>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                  <div>
                    <span className="block text-[8px] uppercase tracking-widest text-white/30 font-mono">Bespoke Suite rate</span>
                    <span className="text-sm font-bold text-white font-mono">${dest.startingPrice} <span className="text-white/40 text-[9px] font-sans">/ Guest</span></span>
                  </div>

                  <button
                    onClick={() => onNavigate('destination-details', dest.id)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-luxury-gold hover:text-black rounded-xl text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <span>Reserve</span>
                    <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
