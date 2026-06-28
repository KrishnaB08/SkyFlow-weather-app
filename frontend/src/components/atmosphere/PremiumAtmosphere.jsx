import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { getCityLandmark } from '../../constants/cityLandmarks.js';
import { SKY_THEMES } from '../../constants/weatherThemes.js';

/* ═══════════════════════════════════════════
   Weather-specific gradient configurations
   ═══════════════════════════════════════════ */
const WEATHER_GRADIENTS = {
  [SKY_THEMES.SUNNY]: {
    day: {
      from: '#0EA5E9',
      via: '#38BDF8',
      to: '#7DD3FC'
    },
    night: {
      from: '#0F172A',
      via: '#1E293B',
      to: '#334155'
    }
  },
  [SKY_THEMES.CLOUDY]: {
    day: {
      from: '#64748B',
      via: '#94A3B8',
      to: '#CBD5E1'
    },
    night: {
      from: '#1E293B',
      via: '#334155',
      to: '#475569'
    }
  },
  [SKY_THEMES.RAIN]: {
    day: {
      from: '#475569',
      via: '#64748B',
      to: '#94A3B8'
    },
    night: {
      from: '#0F172A',
      via: '#1E293B',
      to: '#334155'
    }
  },
  [SKY_THEMES.SNOW]: {
    day: {
      from: '#E0F2FE',
      via: '#F0F9FF',
      to: '#FFFFFF'
    },
    night: {
      from: '#1E3A5F',
      via: '#2563EB',
      to: '#3B82F6'
    }
  },
  [SKY_THEMES.STORM]: {
    day: {
      from: '#1E293B',
      via: '#334155',
      to: '#475569'
    },
    night: {
      from: '#020617',
      via: '#0F172A',
      to: '#1E293B'
    }
  },
  [SKY_THEMES.NIGHT]: {
    day: {
      from: '#0F172A',
      via: '#1E293B',
      to: '#334155'
    },
    night: {
      from: '#020617',
      via: '#0F172A',
      to: '#1E293B'
    }
  },
  [SKY_THEMES.SUNRISE]: {
    day: {
      from: '#F97316',
      via: '#FBBF24',
      to: '#FCD34D'
    },
    night: {
      from: '#1E3A5F',
      via: '#2563EB',
      to: '#3B82F6'
    }
  },
  [SKY_THEMES.SUNSET]: {
    day: {
      from: '#DC2626',
      via: '#F97316',
      to: '#FBBF24'
    },
    night: {
      from: '#1E3A5F',
      via: '#7C3AED',
      to: '#A855F7'
    }
  },
  [SKY_THEMES.DEFAULT]: {
    day: {
      from: '#0EA5E9',
      via: '#38BDF8',
      to: '#7DD3FC'
    },
    night: {
      from: '#0F172A',
      via: '#1E293B',
      to: '#334155'
    }
  }
};

/* ═══════════════════════════════════════════
   City Lights Component
   ═══════════════════════════════════════════ */
const CityLights = ({ intensity = 'medium' }) => {
  const lightCount = intensity === 'very-high' ? 120 : intensity === 'high' ? 80 : intensity === 'medium' ? 50 : 25;
  
  const lights = Array.from({ length: lightCount }, (_, i) => ({
    id: i,
    top: `${15 + Math.random() * 70}%`,
    left: `${Math.random() * 100}%`,
    size: 3 + Math.random() * 6,
    delay: `${Math.random() * 4}s`,
    duration: 2 + Math.random() * 3,
    opacity: 0.5 + Math.random() * 0.5
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {lights.map(light => (
        <motion.div
          key={light.id}
          className="absolute rounded-full"
          style={{
            top: light.top,
            left: light.left,
            width: light.size,
            height: light.size,
            backgroundColor: intensity === 'very-high' ? '#FCD34D' : intensity === 'high' ? '#FBBF24' : '#FEF3C7',
            boxShadow: `0 0 ${light.size * 2}px ${intensity === 'very-high' ? '#FCD34D' : intensity === 'high' ? '#FBBF24' : '#FEF3C7'}`
          }}
          animate={{
            opacity: [light.opacity * 0.6, light.opacity, light.opacity * 0.6],
            scale: [1, 1.15, 1]
          }}
          transition={{
            duration: light.duration,
            repeat: Infinity,
            delay: parseFloat(light.delay)
          }}
        />
      ))}
    </div>
  );
};

/* ═══════════════════════════════════════════
   Landmark Silhouette Component
   ═══════════════════════════════════════════ */
const LandmarkSilhouette = ({ svgContent, isNight }) => {
  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div
        className="w-full h-full"
        style={{
          color: isNight ? '#1E293B' : '#475569',
          opacity: isNight ? 0.8 : 0.6
        }}
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
    </motion.div>
  );
};

/* ═══════════════════════════════════════════
   Atmospheric Mist Layer
   ═══════════════════════════════════════════ */
const AtmosphericMist = ({ isNight }) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <motion.div
        className="absolute inset-0"
        style={{
          background: isNight
            ? 'linear-gradient(to top, rgba(15, 23, 42, 0.4) 0%, transparent 50%)'
            : 'linear-gradient(to top, rgba(255, 255, 255, 0.3) 0%, transparent 50%)'
        }}
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

/* ═══════════════════════════════════════════
   Parallax Layer Component
   ═══════════════════════════════════════════ */
const ParallaxLayer = ({ children, speed = 0.5, className = '' }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, speed * 100]);

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

/* ═══════════════════════════════════════════
   Main Premium Atmosphere Component
   ═══════════════════════════════════════════ */
const PremiumAtmosphere = () => {
  const { weatherData } = React.useContext(WeatherContext);
  const [isNight, setIsNight] = useState(false);
  const [skyTheme, setSkyTheme] = useState(SKY_THEMES.DEFAULT);
  const [cityName, setCityName] = useState('');
  const landmarkRef = useRef(null);
  const prevCityRef = useRef('');

  // Determine if it's night based on weather data or system time
  useEffect(() => {
    let night = false;
    
    if (weatherData) {
      const currentTime = Date.now() / 1000;
      const sunrise = weatherData.current?.sys?.sunrise || currentTime - 3600;
      const sunset = weatherData.current?.sys?.sunset || currentTime + 3600;
      night = currentTime < sunrise || currentTime > sunset;
      
      // Set sky theme based on weather
      const condition = weatherData.current?.weather?.[0]?.main?.toLowerCase() || '';
      const description = weatherData.current?.weather?.[0]?.description?.toLowerCase() || '';

      let theme = SKY_THEMES.DEFAULT;
      if (night) {
        theme = SKY_THEMES.NIGHT;
      } else if (description.includes('rain') || condition === 'rain') {
        theme = SKY_THEMES.RAIN;
      } else if (description.includes('snow') || condition === 'snow') {
        theme = SKY_THEMES.SNOW;
      } else if (description.includes('thunder') || description.includes('storm')) {
        theme = SKY_THEMES.STORM;
      } else if (description.includes('cloud')) {
        theme = SKY_THEMES.CLOUDY;
      } else if (description.includes('clear') || condition === 'clear') {
        theme = SKY_THEMES.SUNNY;
      }

      setSkyTheme(theme);
      setCityName(weatherData.cityName || '');
    } else {
      // Default to day time when no weather data
      const hour = new Date().getHours();
      night = hour < 6 || hour >= 20;
      setSkyTheme(night ? SKY_THEMES.NIGHT : SKY_THEMES.DEFAULT);
      setCityName('');
    }
    
    setIsNight(night);
  }, [weatherData]);

  const landmarkData = getCityLandmark(cityName || 'default');
  const gradients = WEATHER_GRADIENTS[skyTheme] || WEATHER_GRADIENTS[SKY_THEMES.DEFAULT];
  const currentGradient = isNight ? gradients.night : gradients.day;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base Gradient Layer */}
      <motion.div
        key={`gradient-${skyTheme}-${isNight}`}
        className="absolute inset-0"
        style={{
          background: `linear-gradient(160deg, ${currentGradient.from} 0%, ${currentGradient.via} 45%, ${currentGradient.to} 100%)`
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Parallax Clouds Layer */}
      <ParallaxLayer speed={0.3} className="absolute inset-0">
        <motion.div
          className="absolute top-[10%] left-[5%] w-64 h-24 bg-white/30 rounded-full blur-2xl"
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[20%] right-[10%] w-80 h-32 bg-white/20 rounded-full blur-3xl"
          animate={{ x: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[15%] left-[40%] w-48 h-20 bg-white/25 rounded-full blur-xl"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </ParallaxLayer>

      {/* Sun/Moon Glow */}
      <ParallaxLayer speed={0.5} className="absolute inset-0">
        {isNight ? (
          <motion.div
            className="absolute top-[15%] right-[20%] w-24 h-24 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 50%, transparent 70%)'
            }}
            animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.05, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        ) : (
          <motion.div
            className="absolute -top-20 -right-20 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, rgba(251,191,36,0.1) 50%, transparent 70%)'
            }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </ParallaxLayer>

      {/* City Lights (Night Only) */}
      <AnimatePresence mode="wait">
        {isNight && (
          <motion.div
            key="city-lights"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
          >
            <CityLights intensity={landmarkData.nightLights} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Landmark Silhouette - Always visible */}
      <motion.div
        key={`landmark-${cityName || 'default'}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
      >
        <LandmarkSilhouette
          svgContent={landmarkData.silhouette}
          isNight={isNight}
        />
      </motion.div>

      {/* Atmospheric Mist */}
      <AtmosphericMist isNight={isNight} />

      {/* Bottom Gradient for Glass Card Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent dark:from-slate-950/30" />
    </div>
  );
};

export default PremiumAtmosphere;
