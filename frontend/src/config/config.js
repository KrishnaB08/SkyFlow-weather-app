const toBoolean = (value, fallback = false) => {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return fallback;
  return value.toLowerCase() === 'true';
};

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const getEnv = (key, fallback = '') => {
  const value = import.meta.env[key];
  return value === undefined || value === null || value === '' ? fallback : value;
};

const appConfig = {
  name: getEnv('VITE_APP_NAME', 'SkyFlow'),
  version: getEnv('VITE_APP_VERSION', '2.0.0'),
  defaultCity: getEnv('VITE_DEFAULT_CITY', 'London'),
  defaultTempUnit: getEnv('VITE_DEFAULT_TEMP_UNIT', 'C'),
  defaultLang: getEnv('VITE_DEFAULT_LANG', 'en'),
  apiTimeout: toNumber(getEnv('VITE_API_TIMEOUT', '15000'), 15000),
};

const backendConfig = {
  baseUrl: getEnv('VITE_BACKEND_BASE_URL', '/api'),
};

const openWeatherConfig = {
  apiKey: getEnv('VITE_OPENWEATHER_API_KEY'),
  baseUrl: getEnv('VITE_OPENWEATHER_BASE_URL', 'https://api.openweathermap.org/data/2.5'),
  geoUrl: getEnv('VITE_OPENWEATHER_GEO_URL', 'https://api.openweathermap.org/geo/1.0'),
  oneCallUrl: getEnv('VITE_OPENWEATHER_ONECALL_URL', 'https://api.openweathermap.org/data/3.0/onecall'),
  airPollutionUrl: getEnv('VITE_OPENWEATHER_AIR_POLLUTION_URL', 'https://api.openweathermap.org/data/2.5/air_pollution'),
  mapTileUrl: getEnv('VITE_OPENWEATHER_MAP_TILE_URL', 'https://tile.openweathermap.org/map'),
};

const weatherApiConfig = {
  apiKey: getEnv('VITE_WEATHERAPI_KEY'),
  baseUrl: getEnv('VITE_WEATHERAPI_BASE_URL', 'https://api.weatherapi.com/v1'),
};

const newsApiConfig = {
  apiKey: getEnv('VITE_NEWSAPI_KEY'),
  baseUrl: getEnv('VITE_NEWSAPI_BASE_URL', 'https://newsapi.org/v2'),
};

const mapsConfig = {
  nominatimBaseUrl: getEnv('VITE_NOMINATIM_BASE_URL', 'https://nominatim.openstreetmap.org'),
  osmTileUrl: getEnv('VITE_OSM_TILE_URL', 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
  osmAttribution: getEnv('VITE_OSM_TILE_ATTRIBUTION', '© OpenStreetMap contributors'),
};

const domainConfig = {
  aqiProvider: getEnv('VITE_AQI_PROVIDER', 'openweather'),
  astronomyProvider: getEnv('VITE_ASTRONOMY_PROVIDER', 'openweather'),
  alertsEnabled: toBoolean(getEnv('VITE_ALERTS_ENABLED', 'true'), true),
};

const featureFlags = {
  useBackendProxy: toBoolean(getEnv('VITE_USE_BACKEND_PROXY', 'true'), true),
  useDirectWeatherApi: toBoolean(getEnv('VITE_USE_DIRECT_WEATHER_API', 'false'), false),
  enableWeatherNews: toBoolean(getEnv('VITE_ENABLE_WEATHER_NEWS', 'true'), true),
  enableLiveMaps: toBoolean(getEnv('VITE_ENABLE_LIVE_MAPS', 'true'), true),
};

export const config = {
  app: appConfig,
  backend: backendConfig,
  providers: {
    openWeather: openWeatherConfig,
    weatherApi: weatherApiConfig,
    newsApi: newsApiConfig,
    maps: mapsConfig,
  },
  domain: domainConfig,
  features: featureFlags,
};

export default config;
