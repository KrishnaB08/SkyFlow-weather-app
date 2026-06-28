import React, { useContext } from 'react';
import { History, Trash2, ArrowRight } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { AuthContext } from '../../context/AuthContext.jsx';

export const SearchHistoryList = () => {
  const { history, searchCity, wipeHistory } = useContext(WeatherContext);
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2">
        <History className="w-8 h-8 text-slate-400" />
        <h4 className="font-semibold text-slate-800 dark:text-slate-200">Recent Searches</h4>
        <p className="text-xs text-slate-500 max-w-[200px]">Log in to save and view your recent searches.</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2">
        <History className="w-8 h-8 text-slate-300 dark:text-slate-650" />
        <h4 className="font-semibold text-slate-800 dark:text-slate-200">Recent Searches</h4>
        <p className="text-xs text-slate-400">Your search queries will appear here.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-slate-500" />
          <h4 className="font-bold text-slate-800 dark:text-slate-200">Recent Searches</h4>
        </div>
        <button
          onClick={wipeHistory}
          className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-550/10 transition-all"
          title="Clear all history"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto pr-1">
        {history.map((item) => (
          <button
            key={item._id}
            onClick={() => searchCity(item.query)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-350 hover:text-emerald-650 dark:hover:text-emerald-450 transition-all text-left group"
          >
            <span className="text-sm font-medium">{item.query}</span>
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistoryList;
