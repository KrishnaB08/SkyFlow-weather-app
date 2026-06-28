import React from 'react';
import RainScene from './RainScene.jsx';

const StormScene = () => (
  <>
    <RainScene />
    <div className="absolute inset-0 bg-slate-900/20 animate-lightning pointer-events-none" />
    <div className="absolute top-16 left-[20%] w-48 h-16 bg-slate-600/40 rounded-full blur-xl animate-drift-cloud" />
    <div className="absolute top-32 right-[15%] w-56 h-20 bg-slate-700/50 rounded-full blur-xl animate-drift-cloud-slow" />
  </>
);

export default StormScene;
