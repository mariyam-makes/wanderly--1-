import React, { useState } from 'react';
import { Compass, MapPin, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

interface MapMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'Attraction' | 'Hotel' | 'Restaurant' | 'Office';
  price?: string;
}

interface InteractiveMapProps {
  markers: MapMarker[];
  center: { lat: number; lng: number };
  zoom?: number;
  interactive?: boolean;
}

export default function InteractiveMap({ markers, center, zoom = 12, interactive = true }: InteractiveMapProps) {
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState(zoom);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!interactive) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !interactive) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Convert lat/lng to stylized coordinate space
  const getMarkerPosition = (marker: MapMarker) => {
    // Relative to center
    const dx = (marker.lng - center.lng) * 400 * (mapZoom / 12);
    const dy = (center.lat - marker.lat) * 400 * (mapZoom / 12); // Flip y because lat goes positive upwards
    return {
      x: 250 + dx + offset.x,
      y: 180 + dy + offset.y
    };
  };

  const handleReset = () => {
    setOffset({ x: 0, y: 0 });
    setMapZoom(zoom);
    setActiveMarker(null);
  };

  return (
    <div 
      className="relative w-full h-[360px] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden gold-box-glow select-none group"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Topographic Lines Mockup */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <circle cx={`${250 + offset.x}`} cy={`${180 + offset.y}`} r="120" stroke="white" strokeWidth="1" fill="none" strokeDasharray="3 3" />
        <circle cx={`${250 + offset.x}`} cy={`${180 + offset.y}`} r="240" stroke="white" strokeWidth="1" fill="none" />
        <circle cx={`${250 + offset.x}`} cy={`${180 + offset.y}`} r="360" stroke="#D4AF37" strokeWidth="1" fill="none" strokeDasharray="5 5" />
        <path d={`M ${100 + offset.x} ${200 + offset.y} Q ${250 + offset.x} ${50 + offset.y} ${400 + offset.x} ${200 + offset.y}`} stroke="white" strokeWidth="1" fill="none" />
        <path d={`M ${50 + offset.x} ${300 + offset.y} T ${450 + offset.x} ${320 + offset.y}`} stroke="white" strokeWidth="1" fill="none" />
      </svg>

      {/* Grid Coordinates Label */}
      <div className="absolute bottom-4 left-4 font-mono text-[9px] text-white/30 space-y-0.5">
        <div>LAT RANGE: {(center.lat - 0.1).toFixed(4)}N - {(center.lat + 0.1).toFixed(4)}N</div>
        <div>LNG RANGE: {(center.lng - 0.1).toFixed(4)}E - {(center.lng + 0.1).toFixed(4)}E</div>
        <div>RENDER ENGINE: SPECTRAL VECTOR MAPS V3</div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button 
          onClick={handleReset}
          className="p-2 glass-panel hover:bg-white/10 rounded-lg text-white/80 hover:text-luxury-gold transition-all duration-300 pointer-events-auto"
          title="Reset View"
        >
          <RefreshCw size={14} />
        </button>
        <button 
          onClick={() => setMapZoom(prev => Math.min(prev + 2, 20))}
          className="p-2 glass-panel hover:bg-white/10 rounded-lg text-white/80 hover:text-luxury-gold transition-all duration-300 pointer-events-auto"
          title="Zoom In"
        >
          <ZoomIn size={14} />
        </button>
        <button 
          onClick={() => setMapZoom(prev => Math.max(prev - 2, 6))}
          className="p-2 glass-panel hover:bg-white/10 rounded-lg text-white/80 hover:text-luxury-gold transition-all duration-300 pointer-events-auto"
          title="Zoom Out"
        >
          <ZoomOut size={14} />
        </button>
      </div>

      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 glass-panel rounded-full text-xs font-medium text-white/80">
        <Compass size={12} className="text-luxury-gold animate-spin-slow" />
        <span>Wanderly Concierge Satellite Grid</span>
      </div>

      {/* Markers Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {markers.map((marker) => {
          const pos = getMarkerPosition(marker);
          
          if (pos.x < 10 || pos.x > 490 || pos.y < 10 || pos.y > 350) return null; // Simple bounds check

          const isHotel = marker.type === 'Hotel';
          const isAttraction = marker.type === 'Attraction';
          const isRestaurant = marker.type === 'Restaurant';
          
          let markerColor = 'text-luxury-gold bg-luxury-gold/20 border-luxury-gold';
          if (isHotel) markerColor = 'text-emerald-400 bg-emerald-400/20 border-emerald-400';
          if (isRestaurant) markerColor = 'text-sky-400 bg-sky-400/20 border-sky-400';
          if (marker.type === 'Office') markerColor = 'text-indigo-400 bg-indigo-400/20 border-indigo-400';

          return (
            <div 
              key={marker.id}
              className="absolute pointer-events-auto cursor-pointer group/pin"
              style={{ left: `${pos.x}px`, top: `${pos.y}px`, transform: 'translate(-50%, -100%)' }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveMarker(activeMarker === marker.id ? null : marker.id);
              }}
            >
              <div className="relative flex flex-col items-center">
                {/* Marker Card on Hover/Click */}
                {(activeMarker === marker.id || activeMarker === null) && (
                  <div className={`absolute bottom-full mb-2 w-44 p-2 rounded-xl glass-panel text-left pointer-events-auto shadow-2xl transition-all duration-300 z-20 ${
                    activeMarker === marker.id ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-1 scale-95 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-hover/pin:scale-100'
                  }`}>
                    <div className="text-[10px] uppercase tracking-wider text-luxury-gold font-semibold">{marker.type}</div>
                    <div className="text-xs font-bold text-white truncate">{marker.name}</div>
                    {marker.price && <div className="text-[11px] font-mono text-emerald-400 mt-1">Starting {marker.price}</div>}
                  </div>
                )}

                {/* Marker Radial Wave */}
                <div className="absolute w-8 h-8 rounded-full animate-ping opacity-30 bg-current -bottom-1" style={{ color: isHotel ? 'rgb(52,211,153)' : isRestaurant ? 'rgb(56,189,248)' : 'rgb(212,175,55)' }} />

                {/* Pin Shape */}
                <div className={`p-1.5 rounded-full border-2 shadow-lg transition-transform duration-300 group-hover/pin:scale-110 ${markerColor}`}>
                  <MapPin size={14} className="fill-current" />
                </div>
                
                {/* Pin anchor triangle */}
                <div className="w-2 h-2 rotate-45 border-r border-b border-white/10 -mt-1 bg-slate-950" />
              </div>
            </div>
          );
        })}
      </div>

      {interactive && (
        <div className="absolute bottom-4 right-4 px-2 py-1 glass-panel text-[10px] text-white/50 rounded-md font-medium pointer-events-none">
          Drag map to inspect coordinates
        </div>
      )}
    </div>
  );
}
