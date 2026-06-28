import React, { useContext, useState, useEffect, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { reverseGeocode } from '../../api/geocodingApi.js';
import { fetchWeatherForBoundingBox, fetchAQIForBoundingBox } from '../../api/mapWeatherApi.js';
import MapLayerControl from './MapLayerControl.jsx';
import MapLegend from './MapLegend.jsx';

/* ───────── Tile URLs ───────── */
const TILES = {
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
  },
};


/* ───────── AQI marker color helper ───────── */
const getAqiColor = (aqi) => {
  const colors = { 1: '#4ADE80', 2: '#FACC15', 3: '#F97316', 4: '#EF4444', 5: '#A855F7' };
  return colors[aqi] || '#94A3B8';
};

/* ───────── Temperature marker color helper ───────── */
const getTempColor = (tempC) => {
  if (tempC <= -10) return '#1E3A5F';
  if (tempC <= 0)   return '#3B82F6';
  if (tempC <= 10)  return '#67E8F9';
  if (tempC <= 20)  return '#4ADE80';
  if (tempC <= 30)  return '#FACC15';
  if (tempC <= 40)  return '#F97316';
  return '#EF4444';
};

/* ───────── Custom circle marker icon ───────── */
const createCircleIcon = (color = '#3B82F6', size = 14) =>
  L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `<div style="
      width:${size}px; height:${size}px; border-radius:50%;
      background:${color}; border:2.5px solid white;
      box-shadow:0 0 8px ${color}88, 0 2px 8px rgba(0,0,0,0.3);
      transition: background 0.4s ease;
    "></div>`,
  });

/* ═══════════════════════════════════════════
   Inner component: handles all map interactions
   (must be a child of <MapContainer>)
   ═══════════════════════════════════════════ */
const MapController = ({ activeLayer }) => {
  const map = useMap();
  const { weatherData, searchCoords, loading } = useContext(WeatherContext);
  const [marker, setMarker] = useState(null); // { lat, lon, name, temp, desc, humidity, wind, aqi }
  const [layerMarkers, setLayerMarkers] = useState([]); // Array of markers for layer visualization
  const prevCoordsRef = useRef(null);
  const isClickFetchingRef = useRef(false);

  /* ── Feature 4 & 5: FlyTo on weatherData change ── */
  useEffect(() => {
    if (!weatherData) return;

    const lat = weatherData.lat ?? weatherData.current?.coord?.lat;
    const lon = weatherData.lon ?? weatherData.current?.coord?.lon;
    if (!lat || !lon) return;

    const key = `${lat.toFixed(3)}_${lon.toFixed(3)}`;
    if (prevCoordsRef.current === key) return;
    prevCoordsRef.current = key;

    // Determine marker color based on active layer
    let markerColor = '#3B82F6'; // default blue
    if (activeLayer === 'temp_new' && weatherData.current?.main?.temp != null) {
      markerColor = getTempColor(weatherData.current.main.temp);
    } else if (activeLayer === 'aqi' && weatherData.airQuality?.list?.[0]) {
      markerColor = getAqiColor(weatherData.airQuality.list[0].main.aqi);
    }

    const aqiVal = weatherData.airQuality?.list?.[0]?.main?.aqi ?? '—';

    setMarker({
      lat,
      lon,
      name: weatherData.cityName || weatherData.current?.name || 'Unknown',
      temp: weatherData.current?.main?.temp,
      desc: weatherData.current?.weather?.[0]?.description,
      humidity: weatherData.current?.main?.humidity,
      wind: weatherData.current?.wind?.speed,
      aqi: aqiVal,
      color: markerColor,
    });

    // Smooth FlyTo animation
    map.flyTo([lat, lon], 11, { duration: 1.8, easeLinearity: 0.25 });
  }, [weatherData, map, activeLayer]);

  /* ── Fetch layer data when map bounds or zoom changes ── */
  const layerDataRef = useRef(null);
  const prevBoundsRef = useRef(null);

  useEffect(() => {
    if (activeLayer === 'none') {
      setLayerMarkers([]);
      return;
    }

    const bounds = map.getBounds();
    const zoom = map.getZoom();
    const boundsKey = `${bounds.getNorth().toFixed(2)}_${bounds.getSouth().toFixed(2)}_${bounds.getEast().toFixed(2)}_${bounds.getWest().toFixed(2)}_${zoom}`;

    // Skip if bounds haven't changed significantly
    if (prevBoundsRef.current === boundsKey) return;
    prevBoundsRef.current = boundsKey;

    // Skip if zoom is too low (too much area to cover)
    if (zoom < 4) {
      setLayerMarkers([]);
      return;
    }

    const fetchLayerData = async () => {
      try {
        let data;
        if (activeLayer === 'temp_new') {
          const res = await fetchWeatherForBoundingBox(
            {
              north: bounds.getNorth(),
              south: bounds.getSouth(),
              east: bounds.getEast(),
              west: bounds.getWest()
            },
            zoom
          );
          data = res.data || [];
        } else if (activeLayer === 'aqi') {
          const res = await fetchAQIForBoundingBox(
            {
              north: bounds.getNorth(),
              south: bounds.getSouth(),
              east: bounds.getEast(),
              west: bounds.getWest()
            },
            zoom
          );
          data = res.data || [];
        }

        if (data && data.length > 0) {
          const markers = data.map(item => {
            let color = '#3B82F6';
            if (activeLayer === 'temp_new' && item.temp != null) {
              color = getTempColor(item.temp);
            } else if (activeLayer === 'aqi' && item.aqi != null) {
              color = getAqiColor(item.aqi);
            }
            return {
              lat: item.lat,
              lon: item.lon,
              name: item.name || `${item.lat.toFixed(1)}, ${item.lon.toFixed(1)}`,
              temp: item.temp,
              aqi: item.aqi,
              color
            };
          });
          setLayerMarkers(markers);
        }
      } catch (error) {
        console.error('Failed to fetch layer data:', error);
      }
    };

    // Debounce the fetch to avoid too many requests
    const timeoutId = setTimeout(fetchLayerData, 500);
    return () => clearTimeout(timeoutId);
  }, [activeLayer, map]);

  /* ── Update marker color when layer changes ── */
  useEffect(() => {
    if (!marker || !weatherData) return;
    let newColor = '#3B82F6';
    if (activeLayer === 'temp_new' && weatherData.current?.main?.temp != null) {
      newColor = getTempColor(weatherData.current.main.temp);
    } else if (activeLayer === 'aqi' && weatherData.airQuality?.list?.[0]) {
      newColor = getAqiColor(weatherData.airQuality.list[0].main.aqi);
    }
    setMarker((prev) => (prev ? { ...prev, color: newColor } : prev));
  }, [activeLayer]);

  /* ── Feature 1: Click anywhere to fetch weather ── */
  const handleMapClick = useCallback(
    async (e) => {
      if (loading || isClickFetchingRef.current) return;
      isClickFetchingRef.current = true;

      const { lat, lng: lon } = e.latlng;

      // Immediately place a "loading" marker
      setMarker({
        lat,
        lon,
        name: 'Loading…',
        temp: null,
        desc: null,
        humidity: null,
        wind: null,
        aqi: null,
        color: '#94A3B8',
      });

      try {
        // 1) Reverse geocode for city name
        let locationName = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
        try {
          const geoRes = await reverseGeocode(lat, lon);
          if (geoRes?.success && geoRes.data) {
            const d = geoRes.data;
            const addr = d.address || {};
            locationName =
              addr.city || addr.town || addr.village || addr.county || d.display_name?.split(',')[0] || locationName;
          }
        } catch {
          /* keep fallback name */
        }

        // 2) Fetch full weather bundle (updates entire dashboard)
        await searchCoords(lat, lon);
      } finally {
        isClickFetchingRef.current = false;
      }
    },
    [searchCoords, loading]
  );

  useMapEvents({ click: handleMapClick });

  /* ── Render layer markers (for Temperature/AQI visualization) ── */
  const renderLayerMarkers = () => {
    if (activeLayer === 'none' || layerMarkers.length === 0) return null;

    return layerMarkers.map((m, index) => {
      const icon = createCircleIcon(m.color, 10);
      return (
        <Marker key={`layer-${index}`} position={[m.lat, m.lon]} icon={icon}>
          <Popup
            className="weather-popup"
            closeButton={true}
            autoPan={true}
            maxWidth={220}
          >
            <div className="text-sm leading-relaxed" style={{ minWidth: 160 }}>
              <p className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-1">
                📍 {m.name}
              </p>
              {activeLayer === 'temp_new' && m.temp != null && (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  🌡 {m.temp.toFixed(1)} °C
                </p>
              )}
              {activeLayer === 'aqi' && m.aqi != null && (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  🌫 AQI: {m.aqi}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      );
    });
  };

  /* ── Render main marker + popup ── */
  if (!marker) {
    // Only render layer markers if no main marker
    return <>{renderLayerMarkers()}</>;
  }

  const icon = createCircleIcon(marker.color, 16);

  return (
    <>
      {renderLayerMarkers()}
      <Marker position={[marker.lat, marker.lon]} icon={icon}>
        <Popup
          className="weather-popup"
          closeButton={true}
          autoPan={true}
          maxWidth={260}
        >
          <div className="text-sm leading-relaxed" style={{ minWidth: 180 }}>
            <p className="font-bold text-base text-slate-800 dark:text-slate-100 mb-1.5 border-b border-slate-200 dark:border-slate-700 pb-1.5">
              📍 {marker.name}
            </p>
            {marker.temp != null ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <span className="text-slate-500">🌡 Temp</span>
                <span className="font-semibold text-slate-700">{marker.temp.toFixed(1)} °C</span>
                <span className="text-slate-500">☁ Condition</span>
                <span className="font-semibold text-slate-700 capitalize">{marker.desc || '—'}</span>
                <span className="text-slate-500">💧 Humidity</span>
                <span className="font-semibold text-slate-700">{marker.humidity ?? '—'} %</span>
                <span className="text-slate-500">💨 Wind</span>
                <span className="font-semibold text-slate-700">{marker.wind?.toFixed(1) ?? '—'} m/s</span>
                <span className="text-slate-500">🌫 AQI</span>
                <span className="font-semibold text-slate-700">{marker.aqi}</span>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Fetching data…</p>
            )}
          </div>
        </Popup>
      </Marker>
    </>
  );
};

/* ═══════════════════════════════════════════
   Main WeatherMap Component
   ═══════════════════════════════════════════ */
export const WeatherMap = () => {
  const { weatherData } = useContext(WeatherContext);
  const [activeLayer, setActiveLayer] = useState('none');
  const [isDark, setIsDark] = useState(false);

  /* ── Feature 3: Detect dark mode for night tiles ── */
  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const center = weatherData
    ? [weatherData.lat ?? weatherData.current?.coord?.lat ?? 20, weatherData.lon ?? weatherData.current?.coord?.lon ?? 0]
    : [20, 0];

  const zoom = weatherData ? 11 : 3;

  const baseTile = isDark ? TILES.dark : TILES.light;

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-glass-border pb-3">
        <h3 className="section-title">Weather Map</h3>
      </div>

      <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ width: '100%', height: '100%' }}
          zoomControl={true}
          scrollWheelZoom={true}
        >
          {/* Base map tiles — switches between light (Voyager) and dark (Dark Matter) */}
          <TileLayer
            key={isDark ? 'dark' : 'light'}
            url={baseTile.url}
            attribution={baseTile.attribution}
          />

          {/* Map interaction controller */}
          <MapController activeLayer={activeLayer} />
        </MapContainer>

        {/* Floating Layer Control (top-right inside map) */}
        <MapLayerControl activeLayer={activeLayer} onLayerChange={setActiveLayer} />

        {/* Dynamic Legend (bottom-right inside map) */}
        <MapLegend activeLayer={activeLayer} />
      </div>
    </div>
  );
};

export default WeatherMap;
