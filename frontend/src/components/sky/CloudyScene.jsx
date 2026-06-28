import React from 'react';

const CloudyScene = () => (
  <>
    <div className="absolute top-12 left-[5%] w-40 h-12 bg-white/50 rounded-full blur-md animate-drift-cloud" />
    <div className="absolute top-28 right-[8%] w-52 h-14 bg-white/45 rounded-full blur-md animate-drift-cloud-slow" />
    <div className="absolute top-44 left-[25%] w-36 h-10 bg-white/40 rounded-full blur-md animate-drift-cloud" style={{ animationDelay: '-8s' }} />
    <div className="absolute top-20 right-[35%] w-28 h-8 bg-white/35 rounded-full blur-sm animate-drift-cloud-slow" style={{ animationDelay: '-3s' }} />
  </>
);

export default CloudyScene;
