/**
 * City landmark data for atmospheric backgrounds
 * Each city has a silhouette type and optional specific landmark
 */

export const CITY_LANDMARKS = {
  // Europe
  paris: {
    name: 'Paris',
    country: 'FR',
    landmark: 'eiffel-tower',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,120 L20,120 L20,100 L30,100 L30,80 L35,80 L35,60 L40,60 L40,40 L45,40 L45,60 L50,60 L50,80 L55,80 L55,100 L65,100 L65,120 L85,120 L85,200 Z" opacity="0.3"/>
        <path d="M100,200 L100,140 L120,140 L120,100 L130,100 L130,80 L140,80 L140,60 L150,60 L150,80 L160,80 L160,100 L170,100 L170,140 L190,140 L190,200 Z" opacity="0.25"/>
        <path d="M200,200 L200,130 L230,130 L230,90 L250,90 L250,50 L260,50 L260,30 L270,30 L270,50 L280,50 L280,90 L300,90 L300,130 L330,130 L330,200 Z" opacity="0.35"/>
        <path d="M350,200 L350,150 L370,150 L370,110 L380,110 L380,80 L390,80 L390,110 L400,110 L400,150 L400,200 Z" opacity="0.2"/>
      </svg>
    `,
    nightLights: 'high'
  },
  london: {
    name: 'London',
    country: 'GB',
    landmark: 'big-ben',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 L30,140 L30,100 L40,100 L40,60 L45,60 L45,40 L50,40 L50,60 L55,60 L55,100 L65,100 L65,140 L95,140 L95,200 Z" opacity="0.3"/>
        <path d="M120,200 L120,130 L150,130 L150,80 L160,80 L160,50 L170,50 L170,80 L180,80 L180,130 L210,130 L210,200 Z" opacity="0.35"/>
        <path d="M240,200 L240,120 L260,120 L260,90 L280,90 L280,60 L300,60 L300,90 L320,90 L320,120 L340,120 L340,200 Z" opacity="0.25"/>
        <path d="M360,200 L360,150 L380,150 L380,110 L400,110 L400,150 L400,200 Z" opacity="0.2"/>
      </svg>
    `,
    nightLights: 'high'
  },
  rome: {
    name: 'Rome',
    country: 'IT',
    landmark: 'colosseum',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,160 L40,160 L40,120 L80,120 L80,80 L120,80 L120,120 L160,120 L160,160 L200,160 L200,200 Z" opacity="0.35"/>
        <path d="M220,200 L220,140 L250,140 L250,100 L280,100 L280,60 L310,60 L310,100 L340,100 L340,140 L370,140 L370,200 Z" opacity="0.3"/>
      </svg>
    `,
    nightLights: 'medium'
  },
  barcelona: {
    name: 'Barcelona',
    country: 'ES',
    landmark: 'sagrada-familia',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,150 L30,150 L30,100 L50,100 L50,50 L70,50 L70,100 L90,100 L90,150 L120,150 L120,200 Z" opacity="0.3"/>
        <path d="M150,200 L150,130 L180,130 L180,80 L200,80 L200,40 L220,40 L220,80 L240,80 L240,130 L270,130 L270,200 Z" opacity="0.35"/>
        <path d="M300,200 L300,140 L330,140 L330,90 L350,90 L350,50 L370,50 L370,90 L390,90 L390,140 L400,140 L400,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'medium'
  },

  // North America
  'new york': {
    name: 'New York',
    country: 'US',
    landmark: 'skyscrapers',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,120 L20,120 L20,80 L40,80 L40,40 L60,40 L60,80 L80,80 L80,120 L100,120 L100,200 Z" opacity="0.3"/>
        <path d="M120,200 L120,100 L140,100 L140,60 L160,60 L160,20 L180,20 L180,60 L200,60 L200,100 L220,100 L220,200 Z" opacity="0.35"/>
        <path d="M240,200 L240,110 L270,110 L270,70 L290,70 L290,30 L310,30 L310,70 L330,70 L330,110 L360,110 L360,200 Z" opacity="0.4"/>
        <path d="M380,200 L380,130 L400,130 L400,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'very-high'
  },
  los_angeles: {
    name: 'Los Angeles',
    country: 'US',
    landmark: 'hollywood-sign',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,160 L50,160 L50,120 L100,120 L100,80 L150,80 L150,120 L200,120 L200,160 L250,160 L250,200 Z" opacity="0.25"/>
        <path d="M280,200 L280,140 L320,140 L320,100 L360,100 L360,60 L400,60 L400,140 L400,200 Z" opacity="0.3"/>
      </svg>
    `,
    nightLights: 'high'
  },
  chicago: {
    name: 'Chicago',
    country: 'US',
    landmark: 'skyscrapers',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,130 L30,130 L30,90 L60,90 L60,50 L90,50 L90,90 L120,90 L120,130 L150,130 L150,200 Z" opacity="0.3"/>
        <path d="M180,200 L180,110 L210,110 L210,70 L240,70 L240,30 L270,30 L270,70 L300,70 L300,110 L330,110 L330,200 Z" opacity="0.35"/>
        <path d="M360,200 L360,140 L400,140 L400,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'high'
  },

  // Asia
  tokyo: {
    name: 'Tokyo',
    country: 'JP',
    landmark: 'tokyo-tower',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 L30,140 L30,100 L45,100 L45,60 L60,60 L60,20 L75,20 L75,60 L90,60 L90,100 L105,100 L105,140 L135,140 L135,200 Z" opacity="0.35"/>
        <path d="M160,200 L160,120 L190,120 L190,80 L220,80 L220,40 L250,40 L250,80 L280,80 L280,120 L310,120 L310,200 Z" opacity="0.3"/>
        <path d="M340,200 L340,130 L370,130 L370,90 L400,90 L400,130 L400,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'very-high'
  },
  shanghai: {
    name: 'Shanghai',
    country: 'CN',
    landmark: 'skyscrapers',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,110 L30,110 L30,70 L60,70 L60,30 L90,30 L90,70 L120,70 L120,110 L150,110 L150,200 Z" opacity="0.35"/>
        <path d="M180,200 L180,100 L210,100 L210,60 L240,60 L240,20 L270,20 L270,60 L300,60 L300,100 L330,100 L330,200 Z" opacity="0.4"/>
        <path d="M360,200 L360,120 L400,120 L400,200 Z" opacity="0.3"/>
      </svg>
    `,
    nightLights: 'very-high'
  },
  dubai: {
    name: 'Dubai',
    country: 'AE',
    landmark: 'burj-khalifa',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,150 L40,150 L40,100 L80,100 L80,50 L120,50 L120,100 L160,100 L160,150 L200,150 L200,200 Z" opacity="0.25"/>
        <path d="M220,200 L220,120 L250,120 L250,80 L280,80 L280,40 L310,40 L310,80 L340,80 L340,120 L370,120 L370,200 Z" opacity="0.3"/>
        <path d="M185,200 L185,20 L195,20 L195,40 L200,40 L200,20 L205,20 L205,40 L210,40 L210,20 L215,20 L215,200 Z" opacity="0.4"/>
      </svg>
    `,
    nightLights: 'high'
  },
  singapore: {
    name: 'Singapore',
    country: 'SG',
    landmark: 'marina-bay',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 L30,140 L30,100 L60,100 L60,60 L90,60 L90,100 L120,100 L120,140 L150,140 L150,200 Z" opacity="0.3"/>
        <path d="M180,200 L180,110 L210,110 L210,70 L240,70 L240,30 L270,30 L270,70 L300,70 L300,110 L330,110 L330,200 Z" opacity="0.35"/>
        <path d="M360,200 L360,130 L400,130 L400,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'very-high'
  },

  // Australia
  sydney: {
    name: 'Sydney',
    country: 'AU',
    landmark: 'opera-house',
    landscape: 'coastal',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,160 Q50,140 100,160 Q150,180 200,160 Q250,140 300,160 Q350,180 400,160 L400,200 Z" opacity="0.3"/>
        <path d="M120,200 L120,140 L150,140 Q170,100 190,140 Q210,100 230,140 L260,140 L260,200 Z" opacity="0.35"/>
      </svg>
    `,
    nightLights: 'medium'
  },

  // South America
  rio_de_janeiro: {
    name: 'Rio de Janeiro',
    country: 'BR',
    landmark: 'christ-statue',
    landscape: 'mountainous',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 Q50,100 100,140 Q150,180 200,140 Q250,100 300,140 Q350,180 400,140 L400,200 Z" opacity="0.3"/>
        <path d="M150,200 L150,120 L180,120 L180,80 L200,80 L200,40 L220,40 L220,80 L240,80 L240,120 L270,120 L270,200 Z" opacity="0.35"/>
      </svg>
    `,
    nightLights: 'medium'
  },

  // Africa
  cairo: {
    name: 'Cairo',
    country: 'EG',
    landmark: 'pyramids',
    landscape: 'desert',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,160 L60,160 L60,120 L120,120 L120,160 L180,160 L180,200 Z" opacity="0.35"/>
        <path d="M200,200 L200,140 L260,140 L260,100 L320,100 L320,100 L320,140 L380,140 L380,200 Z" opacity="0.3"/>
        <path d="M100,200 L100,130 L150,130 L150,90 L200,90 L200,130 L250,130 L250,200 Z" opacity="0.25"/>
      </svg>
    `,
    nightLights: 'low'
  },
  cape_town: {
    name: 'Cape Town',
    country: 'ZA',
    landmark: 'table-mountain',
    landscape: 'mountainous',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,120 Q80,80 160,120 Q240,80 320,120 Q360,100 400,120 L400,200 Z" opacity="0.35"/>
      </svg>
    `,
    nightLights: 'medium'
  },

  // India
  mumbai: {
    name: 'Mumbai',
    country: 'IN',
    landmark: 'gateway',
    landscape: 'coastal',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,150 Q50,130 100,150 Q150,170 200,150 Q250,130 300,150 Q350,170 400,150 L400,200 Z" opacity="0.3"/>
        <path d="M150,200 L150,130 L180,130 L180,90 L200,90 L200,50 L220,50 L220,90 L240,90 L240,130 L270,130 L270,200 Z" opacity="0.35"/>
      </svg>
    `,
    nightLights: 'high'
  },
  delhi: {
    name: 'Delhi',
    country: 'IN',
    landmark: 'india-gate',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 L40,140 L40,100 L80,100 L80,60 L120,60 L120,100 L160,100 L160,140 L200,140 L200,200 Z" opacity="0.3"/>
        <path d="M220,200 L220,130 L260,130 L260,90 L300,90 L300,50 L340,50 L340,90 L380,90 L380,130 L400,130 L400,200 Z" opacity="0.35"/>
      </svg>
    `,
    nightLights: 'high'
  },
  jaipur: {
    name: 'Jaipur',
    country: 'IN',
    landmark: 'fort',
    landscape: 'desert',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,160 Q40,120 80,160 Q120,200 160,160 Q200,120 240,160 Q280,200 320,160 Q360,120 400,160 L400,200 Z" opacity="0.35"/>
        <path d="M100,200 L100,100 L150,100 L150,60 L200,60 L200,100 L250,100 L250,200 Z" opacity="0.4"/>
      </svg>
    `,
    nightLights: 'medium'
  },
  leh: {
    name: 'Leh',
    country: 'IN',
    landmark: 'mountains',
    landscape: 'mountainous',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,80 Q60,40 120,80 Q180,120 240,80 Q300,40 360,80 Q380,60 400,80 L400,200 Z" opacity="0.4"/>
      </svg>
    `,
    nightLights: 'low'
  },

  // Default landscapes for cities without specific landmarks
  default: {
    name: 'Default',
    landscape: 'urban',
    silhouette: `
      <svg viewBox="0 0 400 200" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,200 L0,140 L30,140 L30,100 L60,100 L60,60 L90,60 L90,100 L120,100 L120,140 L150,140 L150,200 Z" opacity="0.25"/>
        <path d="M180,200 L180,120 L210,120 L210,80 L240,80 L240,40 L270,40 L270,80 L300,80 L300,120 L330,120 L330,200 Z" opacity="0.3"/>
        <path d="M360,200 L360,130 L400,130 L400,200 Z" opacity="0.2"/>
      </svg>
    `,
    nightLights: 'medium'
  }
};

/**
 * Get landmark data for a city
 * @param {string} cityName - Lowercase city name
 * @returns {Object} Landmark data
 */
export const getCityLandmark = (cityName) => {
  if (!cityName) return CITY_LANDMARKS.default;
  
  const normalized = cityName.toLowerCase().replace(/\s+/g, '_');
  return CITY_LANDMARKS[normalized] || CITY_LANDMARKS.default;
};

/**
 * Get landscape type for a city
 * @param {string} cityName - Lowercase city name
 * @returns {string} Landscape type (urban, coastal, mountainous, desert, forest)
 */
export const getCityLandscape = (cityName) => {
  const landmark = getCityLandmark(cityName);
  return landmark.landscape || 'urban';
};
