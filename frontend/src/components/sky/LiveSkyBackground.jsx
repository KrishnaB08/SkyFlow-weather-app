import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useWeatherTheme } from '../../hooks/useWeatherTheme.js';
import { SKY_THEMES } from '../../constants/weatherThemes.js';
import SunnyScene from './SunnyScene.jsx';
import CloudyScene from './CloudyScene.jsx';
import RainScene from './RainScene.jsx';
import SnowScene from './SnowScene.jsx';
import StormScene from './StormScene.jsx';
import NightScene from './NightScene.jsx';
import SunriseScene from './SunriseScene.jsx';
import SunsetScene from './SunsetScene.jsx';

const SCENES = {
  [SKY_THEMES.DEFAULT]: SunnyScene,
  [SKY_THEMES.SUNNY]: SunnyScene,
  [SKY_THEMES.CLOUDY]: CloudyScene,
  [SKY_THEMES.RAIN]: RainScene,
  [SKY_THEMES.SNOW]: SnowScene,
  [SKY_THEMES.STORM]: StormScene,
  [SKY_THEMES.NIGHT]: NightScene,
  [SKY_THEMES.SUNRISE]: SunriseScene,
  [SKY_THEMES.SUNSET]: SunsetScene,
};

/**
 * Full-viewport live sky background.
 * Smoothly cross-fades between weather scenes — never abrupt color jumps.
 */
const LiveSkyBackground = () => {
  const { skyTheme } = useWeatherTheme();
  const Scene = SCENES[skyTheme] || SunnyScene;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        key={skyTheme}
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background: `linear-gradient(160deg, var(--sky-bg-from) 0%, var(--sky-bg-via) 45%, var(--sky-bg-to) 100%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={`scene-${skyTheme}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Scene />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cloud-50/30 dark:to-slate-950/40" />
    </div>
  );
};

export default LiveSkyBackground;
