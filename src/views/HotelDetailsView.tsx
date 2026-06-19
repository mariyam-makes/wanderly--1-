import React, { useState, useMemo } from 'react';
import { Star, MapPin, Calendar, Heart, ShieldAlert, CheckCircle, Wifi, Users, Compass, ShieldCheck } from 'lucide-react';
import { HOTELS } from '../data';
import { Hotel, RoomType } from '../types';

interface HotelDetailsViewProps {
  hotelId: string;
  onNavigate: (view: string, targetId?: string) => void;
  onBookHotel: (booking: any) => void;
}

export default function HotelDetailsView({ hotelId, onNavigate, onBookHotel }: HotelDetailsViewProps) {
  const hotel = useMemo(() => {
    return HOTELS.find((h) => h.id === hotelId) || HOTELS[0];
  }, [hotelId]);

  // States
  const [selectedRoom, setSelectedRoom] = useState<RoomType>(hotel.roomTypes[0]);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [checkIn, setCheckIn] = useState('2026-06-20');
  const [checkOut, setCheckOut] = useState('2026-06-25');
  const [guestsCount, setGuestsCount] = useState(2);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Nightly calculations count helper
  const bookingNights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  }, [checkIn, checkOut]);

  // Pricing breakdown calculations
  const priceBreakdown = useMemo(() => {
    const subtotal = selectedRoom.price * bookingNights;
    const taxes = Math.round(subtotal * 0.08); // 8% luxury resort levy
    const serviceFee = 150 * bookingNights; // custom hospitality service fee
    const total = subtotal + taxes + serviceFee;
    return { subtotal, taxes, serviceFee, total };
  }, [selectedRoom, bookingNights]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
    
    // Save to global history state
    onBookHotel({
      type: 'Hotel',
      name: `${hotel.name} – ${selectedRoom.name}`,
      date: `${checkIn} to ${checkOut}`,
      amount: priceBreakdown.total,
      status: 'Confirmed'
    });

    // Reset status after delay
    setTimeout(() => {
      setBookingConfirmed(false);
      onNavigate('dashboard');
    }, 4500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Photo Gallery Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[50vh]">
        {/* Main large visual */}
        <div className="md:col-span-2 rounded-3xl overflow-hidden relative group h-full">
          <img 
            src={hotel.gallery[activeGalleryIdx]} 
            alt={hotel.name} 
            className="w-full h-full object-cover transition-all duration-700 hover:scale-101"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-6 left-6 text-left space-y-1 z-10">
            <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-gold font-bold">Wanderly Exquisite Stays</span>
            <h1 className="font-serif text-3xl md:text-5xl font-black text-white">{hotel.name}</h1>
          </div>
        </div>

        {/* Small stack select thumbnails */}
        <div className="grid grid-cols-3 md:grid-cols-1 gap-4 h-full">
          {hotel.gallery.map((img, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveGalleryIdx(idx)}
              className={`rounded-2xl overflow-hidden h-full relative cursor-pointer border-2 transition-all ${
                activeGalleryIdx === idx 
                  ? 'border-luxury-gold' 
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <img src={img} alt="Thumbnail representation" className="w-full h-full object-cover pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* Hotel Description, Amenities & Booking Columns split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 font-sans">
        {/* Main Hotel descriptions left */}
        <div className="lg:col-span-2 space-y-12 text-left">
          {/* Header information */}
          <div className="space-y-4 border-b border-white/5 pb-6">
            <div className="flex items-center gap-1.5 text-xs text-white/50 uppercase font-mono tracking-wider">
              <MapPin size={12} className="text-luxury-gold" /> {hotel.address}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5 text-luxury-gold">
                {[...Array(hotel.starRating)].map((_, idx) => (
                  <Star key={idx} size={13} className="fill-current text-luxury-gold" />
                ))}
              </div>
              <span className="text-white/40 text-[11px] uppercase tracking-wider font-semibold">| Verified Wanderly partner</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">{hotel.description}</p>
          </div>

          {/* Luxury Amenities Icon Grid */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Exclusive Sanctuary Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {hotel.amenities.map((ame, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3.5 bg-white/5 border border-white/5 rounded-xl text-xs font-semibold text-white/90">
                  <span className="p-1.5 bg-luxury-gold/15 text-luxury-gold rounded-lg">
                    <Wifi size={13} />
                  </span>
                  <span>{ame}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Room Categories */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Unparalleled Room Collections</h3>
            <div className="space-y-6">
              {hotel.roomTypes.map((room) => {
                const isActive = selectedRoom.id === room.id;
                return (
                  <div 
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-5 rounded-2xl glass-panel text-left flex flex-col md:flex-row gap-6 cursor-pointer border transition-all ${
                      isActive 
                        ? 'border-luxury-gold gold-box-glow bg-luxury-gold/5' 
                        : 'border-white/5 hover:border-white/10'
                    }`}
                  >
                    <img 
                      src={room.image} 
                      alt={room.name} 
                      className="w-full md:w-48 h-32 rounded-xl object-cover pointer-events-none"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h4 className="font-serif text-lg font-bold text-white group-hover:text-luxury-gold transition-colors">{room.name}</h4>
                          <span className="flex items-center gap-1.5 text-xs text-white/50 uppercase font-mono">
                            <Users size={12} /> {room.capacity} Guests
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {room.features.map((ft, idx) => (
                            <span key={idx} className="bg-white/5 border border-white/5 text-[9px] text-white/50 px-2 py-0.5 rounded uppercase font-mono">
                              {ft}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-end mt-4 pt-3 border-t border-white/5">
                        <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Nightly credit value</span>
                        <div className="text-right">
                          <span className="text-base font-bold text-white font-mono">${room.price}</span>
                          <span className="text-[11px] text-white/40 font-sans ml-1">USD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Availability Calendar (Mock Picker element) */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Availability Calendar</h3>
            <div className="glass-panel p-6 rounded-2xl grid grid-cols-7 gap-2 text-center text-xs font-mono">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="font-bold text-luxury-gold uppercase tracking-wider py-1.5">{d}</div>
              ))}
              {[...Array(30)].map((_, idx) => {
                const dayNum = idx + 1;
                // mock reserve status
                const isBooked = dayNum % 7 === 0 || dayNum % 13 === 0;
                return (
                  <div 
                    key={idx}
                    className={`py-3.5 rounded-xl font-bold transition-all ${
                      isBooked
                        ? 'bg-red-500/10 text-red-400 opacity-30 cursor-not-allowed select-none'
                        : 'bg-white/5 text-white/80 hover:bg-luxury-gold hover:text-black cursor-pointer'
                    }`}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Guest Reviews Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Resort Testimonials</h3>
            <div className="space-y-4">
              {hotel.reviews.map((rev) => (
                <div key={rev.id} className="p-5 bg-white/5 rounded-2xl space-y-3.5 border border-white/5">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img src={rev.userImage} alt={rev.userName} className="w-10 h-10 rounded-full object-cover border border-luxury-gold" />
                      <div>
                        <h4 className="font-serif text-sm font-bold text-white">{rev.userName}</h4>
                        <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">{rev.country} • {rev.date}</span>
                      </div>
                    </div>
                    
                    <span className="flex items-center gap-1 bg-luxury-gold/5 px-2 py-0.5 rounded text-xs text-luxury-gold font-bold">
                      <Star size={10} className="fill-[#D4AF37]" /> {rev.rating}
                    </span>
                  </div>

                  <p className="text-xs text-white/75 font-sans leading-relaxed">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Reservation Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 glass-panel p-6 rounded-3xl space-y-6 text-left border-2 border-white/5 shadow-2xl">
            <div className="border-b border-white/5 pb-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold">Live Reservation Desk</span>
              <h3 className="font-serif text-xl font-black text-white mt-1">Book Your Sanctum</h3>
            </div>

            {/* Form */}
            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs font-sans">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold">Check-In Date</span>
                <input 
                  type="date" 
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold">Check-Out Date</span>
                <input 
                  type="date" 
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold">Guests Occupancy</span>
                <input 
                  type="number" 
                  min={1} 
                  max={selectedRoom.capacity}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                />
              </div>

              {/* Package category select */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">Selected Sanctum style</span>
                <p className="text-xs text-white font-bold">{selectedRoom.name}</p>
                <span className="text-[11px] block text-white/50 font-mono mt-1">${selectedRoom.price} USD / Night</span>
              </div>

              {/* Dynamic calculations display */}
              <div className="space-y-2 border-t border-white/5 pt-4 text-xs font-mono">
                <div className="flex justify-between text-white/50">
                  <span>Room rate subtotal ({bookingNights} nights)</span>
                  <span className="text-white">${priceBreakdown.subtotal}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Luxury Resort Duty (8%)</span>
                  <span className="text-white">${priceBreakdown.taxes}</span>
                </div>
                <div className="flex justify-between text-white/50 text-[11px]">
                  <span>Concierge Coordination levy</span>
                  <span className="text-white">${priceBreakdown.serviceFee}</span>
                </div>
                
                <div className="flex justify-between text-sm font-bold border-t border-white/5 pt-3 mt-1 font-sans text-white">
                  <span>Estimated Total</span>
                  <span className="text-luxury-gold font-mono">${priceBreakdown.total}</span>
                </div>
              </div>

              {/* Confirmed booking state notification */}
              {bookingConfirmed ? (
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                  <ShieldCheck size={16} className="animate-pulse" />
                  <span>Suite Reserved. Moving to your Dashboard...</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-4 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs font-extrabold uppercase tracking-[0.25em] transition-all cursor-pointer shadow-lg hover:shadow-luxury-gold/15"
                >
                  Verify Reserve
                </button>
              )}
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
