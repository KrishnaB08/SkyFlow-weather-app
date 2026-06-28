import React from 'react';

const TemperatureLegend = () => {
  const stops = [
    { color: '#1E3A5F', label: '< -20°C' },
    { color: '#3B82F6', label: '-10°C' },
    { color: '#67E8F9', label: '0°C' },
    { color: '#4ADE80', label: '10°C' },
    { color: '#FACC15', label: '20°C' },
    { color: '#F97316', label: '30°C' },
    { color: '#EF4444', label: '> 40°C' },
  ];

  return (
    <div className="flex flex-col gap-1">
      <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Temperature</span>
      <div className="flex rounded-lg overflow-hidden h-2.5 w-full" style={{ minWidth: 120 }}>
        {stops.map((s, i) => (
          <div key={i} className="flex-1" style={{ backgroundColor: s.color }} />
        ))}
      </div>
      <div className="flex justify-between">
        <span className="text-[8px] text-text-muted font-semibold">Cold</span>
        <span className="text-[8px] text-text-muted font-semibold">Hot</span>
      </div>
    </div>
  );
};

const AQILegend = () => {
  const levels = [
    { color: '#4ADE80', label: 'Good' },
    { color: '#FACC15', label: 'Moderate' },
    { color: '#F97316', label: 'Poor' },
    { color: '#EF4444', label: 'Unhealthy' },
    { color: '#A855F7', label: 'V. Unhealthy' },
    { color: '#881337', label: 'Hazardous' },
  ];

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-0.5">Air Quality</span>
      {levels.map((lvl, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: lvl.color }} />
          <span className="text-[9px] text-text-secondary font-semibold">{lvl.label}</span>
        </div>
      ))}
    </div>
  );
};

export const MapLegend = ({ activeLayer }) => {
  if (activeLayer === 'none') return null;

  return (
    <div
      className="absolute bottom-3 right-3 z-[1000] px-3 py-2.5 rounded-xl
                  bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm
                  border border-cloud-200/60 dark:border-slate-700/50
                  shadow-lg"
    >
      {activeLayer === 'temp_new' && <TemperatureLegend />}
      {activeLayer === 'aqi' && <AQILegend />}
    </div>
  );
};

export default MapLegend;
