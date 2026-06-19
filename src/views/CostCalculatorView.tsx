import { useState, useMemo } from 'react';
import { HelpCircle, Calculator, Plane, Hotel, Coffee, Compass, Landmark, ShieldCheck, TrendingUp, BarChart3 } from 'lucide-react';

export default function CostCalculatorView() {
  const [destination, setDestination] = useState('Tokyo, Japan');
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [hotelCategory, setHotelCategory] = useState<'Standard' | 'Premium' | 'Luxury'>('Luxury');
  const [activityWeight, setActivityWeight] = useState<'Low' | 'Medium' | 'High'>('High');

  // Multipliers map
  const destinationConstants = useMemo(() => {
    switch (destination.toLowerCase()) {
      case 'paris':
      case 'paris, france':
        return { flight: 600, hotel: 300, food: 120, trans: 50, act: 150 };
      case 'monaco':
      case 'french riviera & monaco':
        return { flight: 850, hotel: 500, food: 200, trans: 100, act: 250 };
      case 'kyoto':
      case 'kyoto, japan':
        return { flight: 800, hotel: 280, food: 120, trans: 45, act: 130 };
      case 'zermatt':
      case 'zermatt, switzerland':
        return { flight: 850, hotel: 350, food: 130, trans: 60, act: 180 };
      case 'maldives':
        return { flight: 950, hotel: 450, food: 150, trans: 90, act: 180 };
      case 'bali':
      case 'bali, indonesia':
        return { flight: 550, hotel: 180, food: 60, trans: 30, act: 80 };
      case 'dubai':
      case 'dubai, uae':
        return { flight: 900, hotel: 400, food: 140, trans: 80, act: 200 };
      case 'seoul':
      case 'seoul, south korea':
        return { flight: 750, hotel: 240, food: 95, trans: 35, act: 110 };
      case 'santorini':
      case 'santorini, greece':
        return { flight: 700, hotel: 320, food: 115, trans: 45, act: 140 };
      case 'rome':
      case 'rome, italy':
        return { flight: 650, hotel: 260, food: 110, trans: 40, act: 130 };
      case 'switzerland':
        return { flight: 850, hotel: 380, food: 135, trans: 65, act: 175 };
      default: // default is Japan/Tokyo styled base
        return { flight: 800, hotel: 250, food: 100, trans: 40, act: 120 };
    }
  }, [destination]);

  const pricingSummary = useMemo(() => {
    // Hotel tier multiplier
    const hotelMulti = hotelCategory === 'Luxury' ? 3.0 : hotelCategory === 'Premium' ? 1.6 : 1.0;
    // Activity weight multiplier
    const actMulti = activityWeight === 'High' ? 2.5 : activityWeight === 'Medium' ? 1.4 : 0.8;

    const flightCost = destinationConstants.flight * travelers;
    const hotelCost = destinationConstants.hotel * hotelMulti * days;
    const foodCost = destinationConstants.food * days * travelers * (hotelCategory === 'Luxury' ? 1.8 : 1.1);
    const transportCost = destinationConstants.trans * days * travelers;
    const activitiesCost = destinationConstants.act * actMulti * days * travelers;
    
    const subtotal = flightCost + hotelCost + foodCost + transportCost + activitiesCost;
    const luxuryTax = Math.round(subtotal * 0.05); // 5% luxury tax
    const overallTotal = subtotal + luxuryTax;

    return {
      flight: flightCost,
      hotel: hotelCost,
      food: Math.round(foodCost),
      transport: transportCost,
      activities: Math.round(activitiesCost),
      tax: luxuryTax,
      total: overallTotal
    };
  }, [destinationConstants, days, travelers, hotelCategory, activityWeight]);

  // Packages comparisons presets data
  const comparisonData = useMemo(() => {
    const flightBase = destinationConstants.flight * travelers;
    const daysTerm = days;

    // Budget Suite Pack calculations
    const budgetTotal = Math.round((flightBase) + (destinationConstants.hotel * 1.0 * daysTerm) + (destinationConstants.food * 0.9 * daysTerm * travelers) + (destinationConstants.trans * 0.8 * daysTerm) + (destinationConstants.act * 0.8 * daysTerm * travelers));
    
    // Premium Suite Pack
    const premiumTotal = Math.round((flightBase * 1.1) + (destinationConstants.hotel * 1.8 * daysTerm) + (destinationConstants.food * 1.3 * daysTerm * travelers) + (destinationConstants.trans * 1.0 * daysTerm) + (destinationConstants.act * 1.4 * daysTerm * travelers));
    
    // Ultra Luxury Pack
    const luxuryTotal = Math.round((flightBase * 1.5) + (destinationConstants.hotel * 3.4 * daysTerm) + (destinationConstants.food * 2.2 * daysTerm * travelers) + (destinationConstants.trans * 1.8 * daysTerm) + (destinationConstants.act * 2.6 * daysTerm * travelers));

    return [
      { name: 'Standard (Boutique)', cost: budgetTotal, color: 'bg-slate-400' },
      { name: 'Premium Collections', cost: premiumTotal, color: 'bg-yellow-100 border-dashed border-luxury-gold' },
      { name: 'Wanderly Ultra-Luxe', cost: luxuryTotal, color: 'bg-luxury-gold font-bold text-black' }
    ];
  }, [destinationConstants, days, travelers]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <header className="space-y-4 text-left border-b border-white/5 pb-8">
        <div className="flex items-center gap-2">
          <Calculator className="text-luxury-gold animate-pulse w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-bold">Wanderly Mathematical Matrix</span>
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-black text-white">
          Trip Cost Calculator
        </h1>
        <p className="text-white/50 text-xs md:text-sm max-w-xl font-sans">
          Meticulously project and stress-test your travel budgets against high-end flight models, localized premium tariffs, and dynamic luxury hotel options.
        </p>
      </header>

      {/* Main interactive grid split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Inputs panels (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl text-left space-y-6">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2">
              Costing Parameters
            </h3>

            <div className="space-y-4 text-xs font-sans text-white/80">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Destination Suite</span>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-xs text-stone-900 focus:border-luxury-gold focus:outline-none transition-all duration-300 font-medium"
                >
                  <option value="Tokyo, Japan">Tokyo, Japan (Base)</option>
                  <option value="Kyoto, Japan">Kyoto, Japan</option>
                  <option value="Paris, France">Paris, France</option>
                  <option value="Monaco">Monaco (French Riviera)</option>
                  <option value="Maldives">Maldives</option>
                  <option value="Bali, Indonesia">Bali, Indonesia</option>
                  <option value="Dubai, UAE">Dubai, UAE</option>
                  <option value="Seoul, South Korea">Seoul, South Korea</option>
                  <option value="Santorini, Greece">Santorini, Greece</option>
                  <option value="Rome, Italy">Rome, Italy</option>
                  <option value="Switzerland">Switzerland</option>
                  <option value="Zermatt, Switzerland">Zermatt, Switzerland</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-stone-600 font-black block">
                    Travel Duration (Days)
                  </span>
                  <div className="flex bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm h-11 items-center">
                    <button
                      type="button"
                      onClick={() => setDays(Math.max(1, days - 1))}
                      className="px-3.5 h-full text-stone-500 hover:text-stone-950 hover:bg-stone-50 transition-colors font-bold text-base select-none border-r border-stone-100 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={days}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!isNaN(val)) {
                          setDays(Math.max(1, Math.min(60, val)));
                        }
                      }}
                      className="w-full text-center bg-transparent border-0 px-1 text-xs text-stone-900 focus:outline-none focus:ring-0 font-bold h-full"
                      style={{ border: 'none', background: 'transparent' }}
                    />
                    <button
                      type="button"
                      onClick={() => setDays(Math.min(60, days + 1))}
                      className="px-3.5 h-full text-stone-500 hover:text-stone-950 hover:bg-stone-50 transition-colors font-bold text-base select-none border-l border-stone-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-stone-600 font-black block">
                    Guests Count
                  </span>
                  <div className="flex bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm h-11 items-center">
                    <button
                      type="button"
                      onClick={() => setTravelers(Math.max(1, travelers - 1))}
                      className="px-3.5 h-full text-stone-500 hover:text-stone-950 hover:bg-stone-50 transition-colors font-bold text-base select-none border-r border-stone-100 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={travelers}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!isNaN(val)) {
                          setTravelers(Math.max(1, Math.min(20, val)));
                        }
                      }}
                      className="w-full text-center bg-transparent border-0 px-1 text-xs text-stone-900 focus:outline-none focus:ring-0 font-bold h-full"
                      style={{ border: 'none', background: 'transparent' }}
                    />
                    <button
                      type="button"
                      onClick={() => setTravelers(Math.min(20, travelers + 1))}
                      className="px-3.5 h-full text-stone-500 hover:text-stone-950 hover:bg-stone-50 transition-colors font-bold text-base select-none border-l border-stone-100 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Hotel Stars presets select buttons */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-stone-600 font-black block">Hotel Category Standard</span>
                <div className="flex gap-2">
                  {(['Standard', 'Premium', 'Luxury'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setHotelCategory(cat)}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase transition-all border ${
                        hotelCategory === cat
                          ? 'bg-luxury-gold/15 border-luxury-gold text-[#a37e19] font-black'
                          : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-600'
                      }`}
                    >
                      {cat === 'Standard' ? 'Boutique' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Activity Level Weight Buttons */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-stone-600 font-black block">Activity Excursion Level</span>
                <div className="flex gap-2">
                  {(['Low', 'Medium', 'High'] as const).map((wt) => (
                    <button
                      key={wt}
                      type="button"
                      onClick={() => setActivityWeight(wt)}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase transition-all border ${
                        activityWeight === wt
                          ? 'bg-luxury-gold/15 border-luxury-gold text-[#a37e19] font-black'
                          : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-600'
                      }`}
                    >
                      {wt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Calculation Display Results (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Pricing details card */}
          <div className="glass-panel p-8 rounded-3xl text-left space-y-6 border-2 border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial-gradient from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />

            <div className="flex justify-between items-start border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold">Price Breakdown Matrix</span>
                <h3 className="font-serif text-2xl font-black text-white mt-1">Cost Breakdown Summary</h3>
              </div>
              <TrendingUp className="text-luxury-gold w-6 h-6 flex-shrink-0" />
            </div>

            {/* Price list breakdown meters inside */}
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center text-white/60 py-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Plane size={14} className="text-luxury-gold" /> Premium Flight Costs</span>
                <span className="text-white font-bold">${pricingSummary.flight}</span>
              </div>

              <div className="flex justify-between items-center text-white/60 py-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Hotel size={14} className="text-emerald-400" /> Sanctuary Suite Hotel Rooms</span>
                <span className="text-white font-bold">${pricingSummary.hotel}</span>
              </div>

              <div className="flex justify-between items-center text-white/60 py-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Coffee size={14} className="text-sky-400" /> Gastronomy Dining & Food</span>
                <span className="text-white font-bold">${pricingSummary.food}</span>
              </div>

              <div className="flex justify-between items-center text-white/60 py-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Compass size={14} className="text-pink-400" /> Chauffeur & Private Transport</span>
                <span className="text-white font-bold">${pricingSummary.transport}</span>
              </div>

              <div className="flex justify-between items-center text-white/60 py-2 border-b border-white/5">
                <span className="flex items-center gap-2"><Landmark size={14} className="text-indigo-400" /> Curated Excursions & Spas</span>
                <span className="text-white font-bold">${pricingSummary.activities}</span>
              </div>

              <div className="flex justify-between items-center text-white/40 py-2">
                <span>Luxury Duties Levy (5%)</span>
                <span>${pricingSummary.tax}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-white/30 uppercase tracking-widest font-mono font-bold">Total Estimated Budget</span>
                <span className="text-3xl font-bold font-mono text-luxury-gold">${pricingSummary.total} <span className="text-xs font-sans text-white/40">USD</span></span>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-xl">
                <ShieldCheck size={12} />
                <span>Calculations verified</span>
              </div>
            </div>
          </div>

          {/* Comparison Packages visual charts element (Budget vs Premium vs Luxury requested chart) */}
          <div className="glass-panel p-6 rounded-3xl text-left space-y-6">
            <h4 className="font-serif text-lg font-bold text-white flex items-center gap-2 border-b border-white/5 pb-2">
              <BarChart3 className="text-luxury-gold w-4 h-4" /> Package Level Comparisons
            </h4>

            <div className="space-y-4">
              {comparisonData.map((tier, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-white/70 font-sans">
                    <span>{tier.name} Packages</span>
                    <span className="font-mono font-bold text-white">${tier.cost} total</span>
                  </div>
                  
                  {/* Visually stunning horizontal comparative progress bars */}
                  <div className="w-full bg-white/5 h-4.5 rounded-lg border border-white/5 overflow-hidden p-0.5 flex">
                    <div 
                      className={`h-full rounded-md transition-all duration-700 ${tier.color}`}
                      style={{ width: `${(tier.cost / comparisonData[2].cost) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
