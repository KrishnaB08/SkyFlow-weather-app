import React from 'react';

const SunsetScene = () => (
  <>
    <div className="absolute inset-0 bg-gradient-to-b from-purple-400/20 via-orange-300/25 to-sunny-400/15 animate-gradient-shift" />
    <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-40 h-20 rounded-full bg-sunny-500/35 blur-3xl" />
    <div className="absolute top-20 left-[15%] w-36 h-10 bg-white/25 rounded-full blur-md animate-drift-cloud-slow" />
    <div className="absolute top-36 right-[10%] w-44 h-12 bg-white/20 rounded-full blur-md animate-drift-cloud" />
  </>
);

export default SunsetScene;
