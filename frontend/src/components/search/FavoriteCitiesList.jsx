import React, { useContext } from 'react';
import { Star, Trash2, ArrowRight } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { AuthContext } from '../../context/AuthContext.jsx';

export const FavoriteCitiesList = () => {
  const { favorites, searchCity, removeFav } = useContext(WeatherContext);
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2">
        <Star className="w-8 h-8 text-slate-400" />
        <h4 className="font-semibold text-slate-800 dark:text-slate-200">Bookmarked Cities</h4>
        <p className="text-xs text-slate-500 max-w-[200px]">Log in to bookmark cities and synchronize locations across devices.</p>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2">
        <Star className="w-8 h-8 text-slate-300 dark:text-slate-650" />
        <h4 className="font-semibold text-slate-800 dark:text-slate-200">Bookmarked Cities</h4>
        <p className="text-xs text-slate-400">Click the star button on any weather card to bookmark it.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <Star className="w-5 h-5 text-amber-500 fill-amber-500/20" />
        <h4 className="font-bold text-slate-800 dark:text-slate-200">Bookmarked Cities</h4>
      </div>

      <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto pr-1">
        {favorites.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/40 group transition-all"
          >
            <button
              onClick={() => searchCity(item.cityName)}
              className="flex-1 text-left flex flex-col"
            >
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-emerald-650 dark:group-hover:text-emerald-450 transition-colors">
                {item.cityName}
              </span>
              <span className="text-[10px] text-slate-400">
                {item.country || 'N/A'} • {item.lat?.toFixed(2)}°, {item.lon?.toFixed(2)}°
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                onClick={() => removeFav(item._id)}
                className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-550/10 transition-all md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                title="Remove bookmark"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => searchCity(item.cityName)}
                className="text-slate-400 hover:text-emerald-655 dark:hover:text-emerald-450 p-1.5"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriteCitiesList;
