import { WeatherConditionInfo, UnitSystem } from '../types/weather';

/**
 * WMO Weather Interpretation Codes (WW) mapping according to Open-Meteo guidelines
 */
export function getWeatherCondition(code: number, isDay: number = 1): WeatherConditionInfo {
  switch (code) {
    case 0:
      return isDay
        ? {
            code,
            label: 'Clear Sky',
            description: 'Bright and clear sunshine with optimal visibility.',
            iconName: 'Sun',
            category: 'sunny',
            bgGradient: 'from-[#F7FAF4] via-[#EEF3EA] to-[#E3EDE0]',
            bgGradientDark: 'from-[#2D362C] via-[#20271F] to-[#161C15]',
            accentColor: 'text-amber-600',
          }
        : {
            code,
            label: 'Clear Night',
            description: 'Clear starlit night skies with calm conditions.',
            iconName: 'Moon',
            category: 'clear-night',
            bgGradient: 'from-[#2D362C] via-[#20271F] to-[#161C15]',
            bgGradientDark: 'from-[#20271F] via-[#161C15] to-[#0F140E]',
            accentColor: 'text-emerald-400',
          };
    case 1:
      return isDay
        ? {
            code,
            label: 'Mainly Clear',
            description: 'Mostly sunny with faint lingering cloud wisps.',
            iconName: 'SunMedium',
            category: 'sunny',
            bgGradient: 'from-[#F6FABF]/20 via-[#EEF3EA] to-[#E3EDE0]',
            bgGradientDark: 'from-[#2D362C] via-[#20271F] to-[#161C15]',
            accentColor: 'text-amber-600',
          }
        : {
            code,
            label: 'Mostly Clear',
            description: 'Night sky with scattered light cloud formations.',
            iconName: 'MoonStar',
            category: 'clear-night',
            bgGradient: 'from-[#2D362C] via-[#232C22] to-[#181F17]',
            bgGradientDark: 'from-[#20271F] via-[#161C15] to-[#0F140E]',
            accentColor: 'text-emerald-300',
          };
    case 2:
      return {
        code,
        label: 'Partly Cloudy',
        description: 'Intermittent sunshine mixed with passing clouds.',
        iconName: 'CloudSun',
        category: 'cloudy',
        bgGradient: 'from-[#F2F6EF] via-[#E8EFE5] to-[#DDD7CE]',
        bgGradientDark: 'from-[#2C352B] via-[#222A21] to-[#192018]',
        accentColor: 'text-[#5A6E51]',
      };
    case 3:
      return {
        code,
        label: 'Overcast',
        description: 'Dense cloud cover shrouding the sky.',
        iconName: 'Cloud',
        category: 'cloudy',
        bgGradient: 'from-[#ECEFE9] via-[#E2E6DF] to-[#D6DBD3]',
        bgGradientDark: 'from-[#273026] via-[#1E251D] to-[#151B14]',
        accentColor: 'text-stone-600',
      };
    case 45:
    case 48:
      return {
        code,
        label: code === 48 ? 'Depositing Rime Fog' : 'Foggy',
        description: 'Reduced horizontal visibility due to moisture fog.',
        iconName: 'CloudFog',
        category: 'foggy',
        bgGradient: 'from-[#EBF2EE] via-[#DFE8E3] to-[#D4DFD8]',
        bgGradientDark: 'from-[#222E28] via-[#1A241F] to-[#121A16]',
        accentColor: 'text-teal-700',
      };
    case 51:
    case 53:
    case 55:
      return {
        code,
        label: code === 51 ? 'Light Drizzle' : code === 53 ? 'Moderate Drizzle' : 'Dense Drizzle',
        description: 'Fine, mist-like precipitation falling consistently.',
        iconName: 'CloudDrizzle',
        category: 'rainy',
        bgGradient: 'from-[#E9F0EE] via-[#DEE7E5] to-[#D3DDDB]',
        bgGradientDark: 'from-[#202C29] via-[#182321] to-[#101A18]',
        accentColor: 'text-emerald-700',
      };
    case 56:
    case 57:
      return {
        code,
        label: 'Freezing Drizzle',
        description: 'Cold drizzle freezing on contact with cold surfaces.',
        iconName: 'CloudHail',
        category: 'rainy',
        bgGradient: 'from-[#E7EFEF] via-[#DCE6E7] to-[#D1DCDE]',
        bgGradientDark: 'from-[#1F2B2C] via-[#162223] to-[#0E1819]',
        accentColor: 'text-teal-700',
      };
    case 61:
      return {
        code,
        label: 'Slight Rain',
        description: 'Gentle rain showers with occasional damp spells.',
        iconName: 'CloudRain',
        category: 'rainy',
        bgGradient: 'from-[#E8F0EC] via-[#DDE7E2] to-[#D2DDD7]',
        bgGradientDark: 'from-[#1E2A25] via-[#16221D] to-[#0E1814]',
        accentColor: 'text-emerald-700',
      };
    case 63:
      return {
        code,
        label: 'Moderate Rain',
        description: 'Steady rainfall requiring waterproof outerwear.',
        iconName: 'CloudRainWind',
        category: 'rainy',
        bgGradient: 'from-[#E2ECE7] via-[#D5E3DC] to-[#C9D9D1]',
        bgGradientDark: 'from-[#1B2722] via-[#131F1A] to-[#0C1612]',
        accentColor: 'text-[#4A5D43]',
      };
    case 65:
      return {
        code,
        label: 'Heavy Rain',
        description: 'Torrential downpours with heavy water accumulation.',
        iconName: 'CloudRainWind',
        category: 'rainy',
        bgGradient: 'from-[#DCE7E1] via-[#CEDDD6] to-[#C0D3CB]',
        bgGradientDark: 'from-[#17241F] via-[#101C17] to-[#09130F]',
        accentColor: 'text-[#3E4E38]',
      };
    case 66:
    case 67:
      return {
        code,
        label: 'Freezing Rain',
        description: 'Rain drops freezing instantly on roads and surfaces.',
        iconName: 'CloudHail',
        category: 'rainy',
        bgGradient: 'from-[#E5EEEE] via-[#D8E4E5] to-[#CBDCDC]',
        bgGradientDark: 'from-[#1D292A] via-[#142021] to-[#0C1617]',
        accentColor: 'text-teal-800',
      };
    case 71:
      return {
        code,
        label: 'Slight Snowfall',
        description: 'Light snow flurries floating gently from clouds.',
        iconName: 'CloudSnow',
        category: 'snowy',
        bgGradient: 'from-[#F3F6F2] via-[#E9ECE7] to-[#DFE3DC]',
        bgGradientDark: 'from-[#283127] via-[#1E261D] to-[#151C14]',
        accentColor: 'text-stone-600',
      };
    case 73:
      return {
        code,
        label: 'Moderate Snowfall',
        description: 'Steady snow creating crisp white ground cover.',
        iconName: 'Snowflake',
        category: 'snowy',
        bgGradient: 'from-[#EFF3EE] via-[#E4E8E3] to-[#DADDD8]',
        bgGradientDark: 'from-[#242C23] via-[#1A221A] to-[#111710]',
        accentColor: 'text-stone-700',
      };
    case 75:
      return {
        code,
        label: 'Heavy Snowfall',
        description: 'Dense snowfall with reduced visibility and accumulation.',
        iconName: 'Snowflake',
        category: 'snowy',
        bgGradient: 'from-[#EBF0EA] via-[#DFE4DE] to-[#D4D9D2]',
        bgGradientDark: 'from-[#20281F] via-[#171E16] to-[#0E130D]',
        accentColor: 'text-stone-800',
      };
    case 77:
      return {
        code,
        label: 'Snow Grains',
        description: 'Tiny ice pellets and crisp snow grains falling.',
        iconName: 'CloudSnow',
        category: 'snowy',
        bgGradient: 'from-[#F1F4EF] via-[#E6EAE4] to-[#DBDFD9]',
        bgGradientDark: 'from-[#252D24] via-[#1B231A] to-[#121811]',
        accentColor: 'text-stone-600',
      };
    case 80:
    case 81:
    case 82:
      return {
        code,
        label: code === 82 ? 'Violent Rain Showers' : 'Rain Showers',
        description: 'Passing rain showers with rapid intensity shifts.',
        iconName: 'CloudRain',
        category: 'rainy',
        bgGradient: 'from-[#E4ECE7] via-[#D8E4DD] to-[#CCDCD3]',
        bgGradientDark: 'from-[#1A2721] via-[#121F1A] to-[#0A1510]',
        accentColor: 'text-emerald-700',
      };
    case 85:
    case 86:
      return {
        code,
        label: 'Snow Showers',
        description: 'Intermittent snow showers driven by gusts.',
        iconName: 'CloudSnow',
        category: 'snowy',
        bgGradient: 'from-[#EEF2EC] via-[#E2E6E0] to-[#D7DBD5]',
        bgGradientDark: 'from-[#222A21] via-[#182017] to-[#0F150E]',
        accentColor: 'text-stone-600',
      };
    case 95:
      return {
        code,
        label: 'Thunderstorm',
        description: 'Lightning strikes and thunder rumbles nearby.',
        iconName: 'CloudLightning',
        category: 'stormy',
        bgGradient: 'from-[#3A4538] via-[#2D362B] to-[#20271E]',
        bgGradientDark: 'from-[#2D362B] via-[#20271E] to-[#141A13]',
        accentColor: 'text-amber-500',
      };
    case 96:
    case 99:
      return {
        code,
        label: 'Thunderstorm with Hail',
        description: 'Severe thunderstorm producing hail stones.',
        iconName: 'CloudLightning',
        category: 'stormy',
        bgGradient: 'from-[#364234] via-[#293327] to-[#1C231A]',
        bgGradientDark: 'from-[#293327] via-[#1C231A] to-[#10150E]',
        accentColor: 'text-amber-400',
      };
    default:
      return {
        code,
        label: 'Atmospheric Conditions',
        description: 'Current local weather conditions.',
        iconName: 'Cloud',
        category: 'cloudy',
        bgGradient: 'from-[#ECEFE9] via-[#E2E6DF] to-[#D6DBD3]',
        bgGradientDark: 'from-[#273026] via-[#1E251D] to-[#151B14]',
        accentColor: 'text-[#5A6E51]',
      };
  }
}

/**
 * Temperature Unit Conversions
 */
export function formatTemp(celsius: number, system: UnitSystem = 'metric'): string {
  if (system === 'imperial') {
    const f = (celsius * 9) / 5 + 32;
    return `${Math.round(f)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function formatTempNum(celsius: number, system: UnitSystem = 'metric'): number {
  if (system === 'imperial') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

/**
 * Speed Unit Conversions (Open-Meteo provides km/h by default)
 */
export function formatSpeed(kmh: number, system: UnitSystem = 'metric'): string {
  if (system === 'imperial') {
    const mph = kmh * 0.621371;
    return `${Math.round(mph)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

/**
 * Precipitation Unit Conversions (mm to inches if imperial)
 */
export function formatPrecip(mm: number, system: UnitSystem = 'metric'): string {
  if (system === 'imperial') {
    const inches = mm * 0.0393701;
    return inches === 0 ? '0 in' : `${inches.toFixed(2)} in`;
  }
  return mm === 0 ? '0 mm' : `${mm.toFixed(1)} mm`;
}

/**
 * Converts degree (0-360) to Cardinal Direction
 */
export function getWindDirection(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degrees % 360) / 22.5);
  return directions[index % 16];
}

/**
 * Calculates UV level badge text and color
 */
export function getUvInfo(uv: number): { label: string; color: string; badgeBg: string } {
  if (uv >= 11) return { label: 'Extreme', color: 'text-purple-500', badgeBg: 'bg-purple-500/10 text-purple-600 border-purple-500/20' };
  if (uv >= 8) return { label: 'Very High', color: 'text-red-500', badgeBg: 'bg-red-500/10 text-red-600 border-red-500/20' };
  if (uv >= 6) return { label: 'High', color: 'text-orange-500', badgeBg: 'bg-orange-500/10 text-orange-600 border-orange-500/20' };
  if (uv >= 3) return { label: 'Moderate', color: 'text-amber-500', badgeBg: 'bg-amber-500/10 text-amber-600 border-amber-500/20' };
  return { label: 'Low', color: 'text-emerald-500', badgeBg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' };
}

/**
 * Formats time string (e.g. 2026-08-05T14:00) into short hour e.g., "2 PM" or "14:00"
 */
export function formatHourTime(isoString: string, use24Hour: boolean = false): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;
    return date.toLocaleTimeString([], {
      hour: 'numeric',
      hour12: !use24Hour,
    });
  } catch {
    return isoString;
  }
}

/**
 * Formats date into Day of week e.g. "Wed, Aug 5"
 */
export function formatDayName(isoDate: string, index: number = 0): string {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  try {
    const date = new Date(isoDate + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  } catch {
    return isoDate;
  }
}

/**
 * Formats ISO sunrise/sunset time e.g., "06:14 AM"
 */
export function formatSunTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  } catch {
    return isoString;
  }
}

/**
 * Format local time string in city timezone
 */
export function getCityFormattedTime(timezone: string): string {
  try {
    const now = new Date();
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now);
  } catch {
    return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
}
