import { useState } from 'react';
import { Menu, X, Heart, Shield, Compass, BarChart3, HelpCircle, PhoneCall, User } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  wishlistCount: number;
}

export default function Navbar({ currentView, onNavigate, wishlistCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'destinations', label: 'Destinations', icon: Compass },
    { id: 'hotels', label: 'Stays', icon: Shield },
    { id: 'ai-planner', label: 'AI Concierge', icon: Compass, special: true },
    { id: 'cost-calculator', label: 'Budget Planner', icon: BarChart3 },
    { id: 'about', label: 'Our Story', icon: HelpCircle },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner (Elegance indicator) */}
      <div className="bg-rich-black/95 text-[10px] text-white/50 tracking-[0.25em] text-center uppercase py-2 border-b border-white/5 font-medium">
        Wanderly Bespoke – Elevating Hospitality to Fine Art
      </div>

      <header className="glass-panel mx-4 my-2 rounded-2xl px-6 py-4 flex items-center justify-between transition-all duration-500 hover:border-white/15">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-luxury-gold to-yellow-600 flex items-center justify-center font-bold text-black font-serif text-lg leading-none shadow-lg shadow-luxury-gold/20 group-hover:scale-105 transition-transform duration-300">
            W
          </div>
          <div>
            <span className="font-serif text-xl tracking-[0.1em] font-extrabold text-white group-hover:text-luxury-gold transition-colors duration-300">WANDERLY</span>
            <span className="block text-[8px] tracking-[0.3em] uppercase text-luxury-gold/80 -mt-1">Luxury Collections</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => {
            const isActive = currentView === item.id || (item.id === 'destinations' && currentView === 'destination-details') || (item.id === 'hotels' && currentView === 'hotel-details');
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMegaMenuOpen(false);
                }}
                className={`relative py-1.5 text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 hover:text-white ${
                  isActive ? 'text-luxury-gold font-bold' : 'text-white/60'
                } ${item.special ? 'text-yellow-200 border-b border-dashed border-luxury-gold/50' : ''}`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Actions Button Panel */}
        <div className="hidden md:flex items-center gap-4">
          {/* Wishlist Icon */}
          <button 
            onClick={() => onNavigate('wishlist')}
            className="p-2.5 rounded-full hover:bg-white/5 border border-white/5 hover:border-white/15 transition-all duration-300 text-white/80 hover:text-rose-400 relative"
            title="My Wishlist"
          >
            <Heart size={16} className={`${currentView === 'wishlist' ? 'fill-rose-400 text-rose-400' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-luxury-gold text-black text-[9px] font-bold rounded-full flex items-center justify-center font-sans tracking-tight">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* User Dashboard Nav */}
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 border rounded-full text-xs uppercase tracking-[0.1em] font-semibold transition-all duration-300 ${
              currentView === 'dashboard'
                ? 'bg-luxury-gold border-luxury-gold text-black'
                : 'border-white/10 hover:border-luxury-gold/60 text-white/90 hover:text-luxury-gold'
            }`}
          >
            <User size={13} />
            <span>Dashboard</span>
          </button>
        </div>

        {/* Mobile Hamburger menu */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => onNavigate('wishlist')}
            className="p-2 rounded-full border border-white/5 text-white/80 relative"
          >
            <Heart size={16} className={`${currentView === 'wishlist' ? 'fill-rose-400 text-rose-400' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-luxury-gold text-black text-[8px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-white/5 text-white/80 hover:text-luxury-gold transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-4 right-4 bg-rich-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 mt-1 flex flex-col gap-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-3">
            {menuItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs uppercase tracking-[0.15em] font-semibold transition-all ${
                    isActive ? 'bg-luxury-gold/10 text-luxury-gold border-l-4 border-luxury-gold' : 'text-white/70 hover:bg-white/5'
                  }`}
                >
                  <item.icon size={14} className="opacity-70" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                onNavigate('dashboard');
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded-xl text-xs uppercase tracking-[0.15em] font-extrabold transition-all"
            >
              <User size={14} />
              <span>User Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
