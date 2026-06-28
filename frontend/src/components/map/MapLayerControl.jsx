import React, { useState } from 'react';
import { Layers, X } from 'lucide-react';

const LAYERS = [
  { id: 'none', label: 'None' },
  { id: 'temp_new', label: 'Temperature' },
  { id: 'aqi', label: 'AQI' },
];

export const MapLayerControl = ({ activeLayer, onLayerChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute top-3 right-3 z-[1000]">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold
                   bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm
                   text-text-primary border border-cloud-200/60 dark:border-slate-700/50
                   shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Toggle map layers"
      >
        <Layers className="w-3.5 h-3.5" />
        <span>Map Layers</span>
      </button>

      {/* Floating Panel */}
      {open && (
        <div
          className="absolute top-11 right-0 min-w-[160px] p-3 rounded-2xl
                      bg-white/95 dark:bg-slate-800/95 backdrop-blur-md
                      border border-cloud-200/60 dark:border-slate-700/50
                      shadow-xl animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-cloud-200/40 dark:border-slate-700/40">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Layers</span>
            <button onClick={() => setOpen(false)} className="text-text-muted hover:text-text-primary transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {LAYERS.map((layer) => (
              <button
                key={layer.id}
                onClick={() => {
                  onLayerChange(layer.id);
                  setOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeLayer === layer.id
                    ? 'bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400'
                    : 'text-text-secondary hover:bg-cloud-100 dark:hover:bg-slate-700/50'
                }`}
              >
                <span
                  className={`w-3 h-3 rounded-full border-2 flex items-center justify-center transition-all ${
                    activeLayer === layer.id
                      ? 'border-sky-500'
                      : 'border-cloud-300 dark:border-slate-600'
                  }`}
                >
                  {activeLayer === layer.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  )}
                </span>
                {layer.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MapLayerControl;
