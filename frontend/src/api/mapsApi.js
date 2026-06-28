import { config } from '../config/config.js';

export const getBaseMapConfig = () => ({
  tileUrl: config.providers.maps.osmTileUrl,
  attribution: config.providers.maps.osmAttribution,
});

export const getWeatherTileLayerUrl = (layer = 'precipitation_new') => {
  if (!config.providers.openWeather.apiKey) return null;
  return `${config.providers.openWeather.mapTileUrl}/${layer}/{z}/{x}/{y}.png?appid=${config.providers.openWeather.apiKey}`;
};

export const supportedWeatherLayers = [
  { key: 'precipitation_new', label: 'Precipitation' },
  { key: 'temp_new', label: 'Temperature' },
  { key: 'wind_new', label: 'Wind' },
  { key: 'clouds_new', label: 'Clouds' },
  { key: 'pressure_new', label: 'Pressure' },
];
