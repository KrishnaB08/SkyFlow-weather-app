export const celsiusToFahrenheit = (celsius) => {
  return parseFloat(((celsius * 9) / 5 + 32).toFixed(1));
};

export const formatTemperature = (tempCelsius, unit = 'C') => {
  if (unit === 'F') {
    return `${Math.round(celsiusToFahrenheit(tempCelsius))}°F`;
  }
  return `${Math.round(tempCelsius)}°C`;
};

export const mpsToKmh = (mps) => {
  return parseFloat((mps * 3.6).toFixed(1));
};

export const formatWindSpeed = (speedMps, unit = 'km/h') => {
  if (unit === 'mph') {
    return `${Math.round(speedMps * 2.23694)} mph`;
  }
  return `${Math.round(mpsToKmh(speedMps))} km/h`;
};
