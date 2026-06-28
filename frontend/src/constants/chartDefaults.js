/** Shared Chart.js configuration — matches SkyFlow design system */
export const chartFont = {
  family: 'Outfit, system-ui, sans-serif',
  size: 12,
};

export const chartColors = {
  temp: '#F59E0B',
  tempFill: 'rgba(245, 158, 11, 0.15)',
  humidity: '#38BDF8',
  humidityFill: 'rgba(56, 189, 248, 0.15)',
  rain: '#1D4ED8',
  rainFill: 'rgba(29, 78, 216, 0.15)',
  aqi: '#EF4444',
  aqiFill: 'rgba(239, 68, 68, 0.15)',
  wind: '#14B8A6',
  windFill: 'rgba(20, 184, 166, 0.15)',
  pressure: '#A855F7',
  pressureFill: 'rgba(168, 85, 247, 0.15)',
  grid: 'rgba(148, 163, 184, 0.15)',
  text: '#94A3B8',
};

export const getChartOptions = (isDark) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
      titleColor: isDark ? '#F8FAFC' : '#1E293B',
      bodyColor: isDark ? '#E2E8F0' : '#64748B',
      borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(203, 213, 225, 0.5)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 12,
      titleFont: { ...chartFont, weight: '600' },
      bodyFont: chartFont,
    },
  },
  scales: {
    x: {
      grid: { color: chartColors.grid, drawBorder: false },
      ticks: { color: chartColors.text, font: chartFont, maxRotation: 0 },
    },
    y: {
      grid: { color: chartColors.grid, drawBorder: false },
      ticks: { color: chartColors.text, font: chartFont },
    },
  },
});

export const baseChartOptions = getChartOptions(false);
