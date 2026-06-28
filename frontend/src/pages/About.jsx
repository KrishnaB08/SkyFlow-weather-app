import React from 'react';
import { CloudSun, Map, BarChart2, Mic } from 'lucide-react';

const features = [
  { icon: CloudSun, title: 'Live Forecasts', description: 'Current conditions, hourly updates, and 5-day forecasts with animated weather backgrounds.' },
  { icon: Map, title: 'Interactive Maps', description: 'Leaflet-powered maps with precipitation, wind, and temperature overlays.' },
  { icon: BarChart2, title: 'Analytics Dashboard', description: 'Temperature, humidity, and wind trend charts powered by Recharts.' },
  { icon: Mic, title: 'Voice Search', description: 'Hands-free city lookup using the Web Speech API.' },
];

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      <section className="text-center flex flex-col items-center gap-4">
        <CloudSun className="w-14 h-14 text-emerald-600 dark:text-emerald-400" />
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">About SkyFlow</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
          SkyFlow is a premium weather dashboard built with React, Tailwind CSS, and Node.js.
          It combines real-time OpenWeather data with a polished glassmorphism UI, dark mode support,
          and user accounts for saving favorite cities and search history.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="glass-card p-6 flex flex-col gap-3">
            <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">{title}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
