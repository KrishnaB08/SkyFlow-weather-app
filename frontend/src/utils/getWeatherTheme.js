import { SKY_THEMES } from '../constants/weatherThemes.js';

/**
 * Derives the live sky theme from OpenWeather data + time of day.
 * Priority: weather condition → sunrise/sunset window → night hours.
 */
export const getWeatherTheme = (weatherData) => {
  if (!weatherData?.current) return SKY_THEMES.DEFAULT;

  const { current } = weatherData;
  const weatherId = current.weather?.[0]?.id ?? 800;
  const iconCode = current.weather?.[0]?.icon ?? '01d';
  const isNight = iconCode.endsWith('n');
  const now = current.dt * 1000;
  const sunrise = (current.sys?.sunrise ?? 0) * 1000;
  const sunset = (current.sys?.sunset ?? 0) * 1000;

  const hourMs = 60 * 60 * 1000;
  const isSunrise = now >= sunrise - hourMs && now <= sunrise + hourMs;
  const isSunset = now >= sunset - hourMs && now <= sunset + hourMs;

  if (isSunrise && !isNight) return SKY_THEMES.SUNRISE;
  if (isSunset) return SKY_THEMES.SUNSET;

  if (weatherId >= 200 && weatherId < 300) return SKY_THEMES.STORM;
  if (weatherId >= 300 && weatherId < 600) return SKY_THEMES.RAIN;
  if (weatherId >= 600 && weatherId < 700) return SKY_THEMES.SNOW;
  if (weatherId >= 700 && weatherId < 800) return SKY_THEMES.CLOUDY;
  if (weatherId === 800) return isNight ? SKY_THEMES.NIGHT : SKY_THEMES.SUNNY;
  if (weatherId > 800) return isNight ? SKY_THEMES.NIGHT : SKY_THEMES.CLOUDY;

  return SKY_THEMES.DEFAULT;
};
