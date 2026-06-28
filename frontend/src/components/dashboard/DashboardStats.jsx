import React, { useContext } from 'react';
import { BarChart2, Star, History } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { AuthContext } from '../../context/AuthContext.jsx';

export const DashboardStats = () => {
  const { favorites, history } = useContext(WeatherContext);
  const { user } = useContext(AuthContext);

  const stats = [
    { label: 'Bookmarked Cities', value: favorites.length, icon: Star, color: 'text-amber-500' },
    { label: 'Total Searches', value: history.length, icon: History, color: 'text-blue-500' },
    { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).getFullYear() : new Date().getFullYear(), icon: BarChart2, color: 'text-emerald-500' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="glass-card p-6 flex items-center gap-4">
          <div className={`p-3 rounded-2xl bg-white/30 dark:bg-slate-900/30 border border-white/20 dark:border-slate-800/20`}>
            <Icon className={`w-7 h-7 ${color}`} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-50">{value}</span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-450">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
export default DashboardStats;
