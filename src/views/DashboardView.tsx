import React, { useState } from 'react';
import { Compass, Calendar, Table, Heart, User, Settings, ShoppingBag, ShieldCheck, Award, ArrowUpRight, CheckCircle, Activity, Sparkles, MapPin } from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (view: string, targetId?: string) => void;
  bookingHistory: any[];
  userProfile: { name: string; email: string; tier: string; points: number };
  onUpdateProfile: (profile: any) => void;
  user: any;
  onSignIn: () => void;
  onSignOut: () => void;
}

export default function DashboardView({ onNavigate, bookingHistory, userProfile, onUpdateProfile, user, onSignIn, onSignOut }: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<'Overview' | 'Trips' | 'History' | 'Saved' | 'Settings'>('Overview');
  
  // Profile settings state
  const [tempName, setTempName] = useState(userProfile.name);
  const [tempEmail, setTempEmail] = useState(userProfile.email);
  const [tempTier, setTempTier] = useState(userProfile.tier);
  const [saveNotify, setSaveNotify] = useState(false);

  // Sync state variables when user changes
  React.useEffect(() => {
    setTempName(userProfile.name);
    setTempEmail(userProfile.email);
    setTempTier(userProfile.tier);
  }, [userProfile]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: tempName,
      email: tempEmail,
      tier: tempTier,
      points: userProfile.points
    });
    setSaveNotify(true);
    setTimeout(() => setSaveNotify(false), 4000);
  };

  const navTabs = [
    { id: 'Overview', label: 'Overview', icon: Compass },
    { id: 'Trips', label: 'Upcoming Trips', icon: Calendar },
    { id: 'History', label: 'Booking History', icon: Table },
    { id: 'Saved', label: 'Wishlist Shortcut', icon: Heart },
    { id: 'Settings', label: 'Account Profile', icon: User },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Upper Account Welcome Bar */}
      <section className="glass-panel p-6 rounded-3xl text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-2 border-white/5 relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <Award className="text-luxury-gold animate-bounce w-5 h-5" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-bold">{userProfile.tier} Member</span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-black text-white">Welcome Back, {userProfile.name}</h1>
          <p className="text-white/40 text-xs font-sans">Bespoke luxury travels managed through a singular, digital satellite interface.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center z-10 w-full md:w-auto">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center w-full sm:w-auto min-w-[150px]">
            <span className="block text-[8px] uppercase tracking-widest text-white/30 font-mono">Bespoke Reward Credits</span>
            <span className="text-xl font-bold text-luxury-gold font-mono">{userProfile.points} <span className="text-[9px] text-white/50">pts</span></span>
          </div>

          {!user ? (
            <button
              onClick={onSignIn}
              className="w-full sm:w-auto px-5 py-3.5 bg-luxury-gold hover:bg-[#B59023] text-stone-950 rounded-2xl text-[10px] tracking-widest uppercase font-black transition-all shadow-lg hover:shadow-luxury-gold/20 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Connect Cloud DB</span>
              <ArrowUpRight size={13} />
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 items-center w-full sm:w-auto">
              <div className="hidden sm:flex items-center gap-2.5 bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-2xl">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-5 h-5 rounded-full ring-1 ring-luxury-gold" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-5 h-5 rounded-full bg-luxury-gold text-black text-[9px] font-black flex items-center justify-center">U</div>
                )}
                <span className="text-[10px] tracking-wider text-stone-300 font-mono truncate max-w-[120px]">{user.displayName || 'Online'}</span>
              </div>
              <button
                onClick={onSignOut}
                className="w-full sm:w-auto px-4 py-3 border border-stone-600 hover:border-rose-500/50 hover:bg-rose-950/20 text-stone-400 hover:text-rose-400 rounded-2xl text-[10px] tracking-widest uppercase font-black transition-all cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main split navigation drawer and tabs display panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Left Drawer Navigation (1 col) */}
        <aside className="lg:col-span-1 space-y-4">
          <div className="glass-panel p-4 rounded-2xl flex flex-col gap-1.5 text-left">
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer ${
                    active 
                      ? 'bg-luxury-gold text-black font-extrabold shadow-md' 
                      : 'text-white/70 hover:bg-white/5'
                  }`}
                >
                  <tab.icon size={13} className="opacity-70" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Tab Output Window (3 cols) */}
        <main className="lg:col-span-3 min-h-[50vh]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'Overview' && (
            <div className="space-y-8 animate-in fade-in duration-300 text-left">
              {/* Cloud Sync Invitation banner */}
              {!user && (
                <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-900 to-amber-950/20 border border-luxury-gold/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
                  <div className="space-y-1.5 z-10">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-luxury-gold uppercase block">Enterprise Cloud Sync</span>
                    <h4 className="font-serif text-lg font-bold text-white leading-tight">Secure your luxury itineraries & travel wishlists to the cloud</h4>
                    <p className="text-white/50 text-xs">A real-time database connection automatically persists your bookings and preferences across your elite travel stack.</p>
                  </div>
                  <button
                    onClick={onSignIn}
                    className="w-full md:w-auto px-5 py-3 bg-luxury-gold hover:bg-luxury-gold-dark text-stone-950 rounded-xl text-[10px] tracking-widest uppercase font-black transition-all cursor-pointer shadow-md shadow-luxury-gold/10 whitespace-nowrap"
                  >
                    Sync Google Account
                  </button>
                </div>
              )}

              {/* Widgets cards rows */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="p-5 glass-panel rounded-2xl space-y-4">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-white/40">Total Voyages</div>
                  <div className="text-3xl font-bold text-white font-mono">{bookingHistory.length}</div>
                </div>
                <div className="p-5 glass-panel rounded-2xl space-y-4">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-white/40">Upcoming Tours</div>
                  <div className="text-3xl font-bold text-emerald-400 font-mono">
                    {bookingHistory.filter(b => b.status === 'Confirmed').length}
                  </div>
                </div>
                <div className="p-5 glass-panel rounded-2xl space-y-4">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[#D4AF37]">Membership Tier</div>
                  <div className="text-lg font-bold text-luxury-gold font-serif truncate">{userProfile.tier}</div>
                </div>
                <div className="p-5 glass-panel rounded-2xl space-y-4">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-white/40">Reward Points</div>
                  <div className="text-3xl font-bold text-white font-mono">{userProfile.points}</div>
                </div>
              </div>

              {/* Upcoming Trip timeline wrapper */}
              <div className="glass-panel p-6 rounded-3xl space-y-6">
                <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Upcoming Satellite Timeline</h3>

                {bookingHistory.filter(b => b.status === 'Confirmed').length === 0 ? (
                  <div className="text-center py-10 space-y-4">
                    <p className="text-white/40 text-xs font-sans">No upcoming satellite trips are currently logged on this server.</p>
                    <button 
                      onClick={() => onNavigate('destinations')}
                      className="px-4.5 py-2.5 bg-luxury-gold text-black rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                    >
                      Browse Safaris
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {bookingHistory.filter(b => b.status === 'Confirmed').map((bk, idx) => (
                      <div key={idx} className="flex gap-4 border-l-2 border-luxury-gold pl-5 relative last:border-0 pb-4 font-sans text-xs">
                        {/* Timeline nodes */}
                        <div className="absolute w-2.5 h-2.5 rounded-full bg-luxury-gold -left-[6px] top-1" />
                        
                        <div className="flex-1 flex justify-between items-start gap-4">
                          <div className="space-y-1 text-left">
                            <span className="text-[10px] font-mono text-luxury-gold font-bold uppercase tracking-wider">{bk.type} Reservation</span>
                            <h4 className="text-sm font-bold text-white">{bk.name}</h4>
                            <span className="text-white/40 block text-[10px] font-mono">Service Dates: {bk.date || 'To Be Scheduled'}</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold uppercase text-[9px] rounded-lg tracking-wider">
                              Confirmed Check
                            </span>
                            <span className="block mt-2 font-mono font-bold text-white text-xs">${bk.amount}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: UPCOMING TRIPS */}
          {activeTab === 'Trips' && (
            <div className="glass-panel p-6 rounded-3xl text-left space-y-6 animate-in fade-in duration-300">
              <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Active Tailored Timeline</h3>
              
              {bookingHistory.filter(b => b.status === 'Confirmed').length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <p className="text-white/40 text-xs">You have no upcoming departures scheduled at the moment.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookingHistory.filter(b => b.status === 'Confirmed').map((bk, idx) => (
                    <div key={idx} className="p-5 bg-white/5 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="space-y-2">
                        <span className="px-2.5 py-0.5 bg-luxury-gold/10 text-luxury-gold text-[9px] rounded uppercase font-bold tracking-widest border border-luxury-gold/20">
                          {bk.type} Voucher
                        </span>
                        <h4 className="font-serif text-lg font-bold text-white">{bk.name}</h4>
                        <div className="flex items-center gap-4 text-white/40 text-[11px] font-mono mt-2">
                          <span className="flex items-center gap-1"><Calendar size={11} /> {bk.date || 'Flexible'}</span>
                          <span className="flex items-center gap-1"><MapPin size={11} className="text-luxury-gold" /> Satellite link global</span>
                        </div>
                      </div>

                      <div className="text-left md:text-right space-y-3 w-full md:w-auto">
                        <span className="text-lg font-bold font-mono text-white block">${bk.amount}</span>
                        <button 
                          onClick={() => alert(`Showing boarding voucher details. Reservation reference: WND-${idx}-772A`)}
                          className="px-4 py-2 bg-white/5 border border-white/10 hover:border-luxury-gold rounded-xl text-[10px] font-bold text-white uppercase tracking-wider transition-all"
                        >
                          Show Voucher
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: BOOKING HISTORY TABLE */}
          {activeTab === 'History' && (
            <div className="glass-panel p-6 rounded-3xl text-left space-y-6 animate-in fade-in duration-300">
              <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Archived Travel Records</h3>

              {bookingHistory.length === 0 ? (
                <p className="text-white/40 text-xs font-sans text-center py-10">Historical boarding summaries are currently empty.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 uppercase tracking-widest text-white/40 text-[9px] font-mono">
                        <th className="pb-3.5 font-bold">Category</th>
                        <th className="pb-3.5 font-bold">Description</th>
                        <th className="pb-3.5 font-bold">Booking Date</th>
                        <th className="pb-3.5 font-bold">Overall Paid</th>
                        <th className="pb-3.5 font-bold text-right">Verification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-white/80">
                      {bookingHistory.map((bk, idx) => (
                        <tr key={idx} className="hover:bg-white/3 transition-colors">
                          <td className="py-4 font-mono font-bold text-luxury-gold uppercase tracking-wider">{bk.type}</td>
                          <td className="py-4 font-semibold text-white truncate max-w-xs">{bk.name}</td>
                          <td className="py-4 text-white/60 font-mono text-[11px]">{bk.date || 'Flexible'}</td>
                          <td className="py-4 font-mono font-bold text-white">${bk.amount}</td>
                          <td className="py-4 text-right">
                            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-bold uppercase font-sans text-[8px] tracking-wider">
                              {bk.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SAVED MINI CARDS */}
          {activeTab === 'Saved' && (
            <div className="glass-panel p-6 rounded-3xl text-left space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h3 className="font-serif text-xl font-bold text-white">Saved Vault Shortcuts</h3>
                <button 
                  onClick={() => onNavigate('wishlist')}
                  className="text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white font-bold transition-all"
                >
                  Manage Wishlist
                </button>
              </div>

              <p className="text-white/55 text-xs">
                To view or delete saved items completely, navigate onto your private collection wishing deck.
              </p>
            </div>
          )}

          {/* TAB 5: ACCOUNT PROFILE SETTINGS */}
          {activeTab === 'Settings' && (
            <div className="glass-panel p-6 rounded-3xl text-left space-y-6 animate-in fade-in duration-300">
              <h3 className="font-serif text-xl font-bold text-white border-b border-white/5 pb-2">Credentials Profile settings</h3>
              
              <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs font-sans text-white/85">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Full Identity Name</span>
                    <input
                      type="text"
                      required
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Email Coordinate Address</span>
                    <input
                      type="email"
                      required
                      value={tempEmail}
                      onChange={(e) => setTempEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Account Subject Level</span>
                  <select
                    value={tempTier}
                    onChange={(e) => setTempTier(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="Bespoke Gold VIP">Bespoke Gold VIP</option>
                    <option value="Platinum Centurion Elite">Platinum Centurion Elite</option>
                    <option value="Aman Collective Guest">Aman Collective Guest</option>
                  </select>
                </div>

                {saveNotify && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-1.5">
                    <CheckCircle size={14} className="animate-pulse" />
                    <span>Profile settings successfully saved into memory.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 bg-luxury-gold hover:bg-[#B59023] text-black rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer shadow-md"
                >
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
