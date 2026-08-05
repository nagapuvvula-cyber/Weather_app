export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string; // State / Region
  admin2?: string;
  country?: string;
  timezone?: string;
  population?: number;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
  generationtime_ms?: number;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  surface_pressure: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  dew_point_2m: number[];
  apparent_temperature: number[];
  precipitation_probability: number[];
  precipitation: number[];
  rain: number[];
  showers: number[];
  snowfall: number[];
  weather_code: number[];
  pressure_msl: number[];
  cloud_cover: number[];
  visibility: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  wind_gusts_10m: number[];
  uv_index: number[];
  is_day: number[];
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max: number[];
  apparent_temperature_min: number[];
  sunrise: string[];
  sunset: string[];
  daylight_duration: number[];
  sunshine_duration: number[];
  uv_index_max: number[];
  precipitation_sum: number[];
  rain_sum: number[];
  showers_sum: number[];
  snowfall_sum: number[];
  precipitation_hours: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
  wind_gusts_10m_max: number[];
  wind_direction_10m_dominant: number[];
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: Record<string, string>;
  current: CurrentWeather;
  hourly_units: Record<string, string>;
  hourly: HourlyWeather;
  daily_units: Record<string, string>;
  daily: DailyWeather;
}

export interface AirQualityCurrent {
  time: string;
  us_aqi?: number;
  pm10?: number;
  pm2_5?: number;
  carbon_monoxide?: number;
  nitrogen_dioxide?: number;
  sulphur_dioxide?: number;
  ozone?: number;
  dust?: number;
  uv_index?: number;
}

export interface AirQualityResponse {
  latitude: number;
  longitude: number;
  current?: AirQualityCurrent;
}

export type UnitSystem = 'metric' | 'imperial';

export interface WeatherConditionInfo {
  code: number;
  label: string;
  description: string;
  iconName: string;
  category: 'sunny' | 'clear-night' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'foggy';
  bgGradient: string;
  bgGradientDark: string;
  accentColor: string;
}

export interface ActivityScore {
  name: string;
  icon: string;
  score: number; // 1 to 10
  rating: 'Excellent' | 'Good' | 'Moderate' | 'Poor' | 'Unfavorable';
  reason: string;
  bestHours?: string;
}

export interface PlanningRecommendations {
  umbrella: {
    needed: boolean;
    level: 'High' | 'Moderate' | 'Low' | 'None';
    message: string;
  };
  sunProtection: {
    needed: boolean;
    uvMax: number;
    level: 'Extreme' | 'Very High' | 'High' | 'Moderate' | 'Low';
    message: string;
  };
  clothing: {
    category: 'Heavy Winter Gear' | 'Jacket & Layers' | 'Light Sweater' | 'Comfortable Casual' | 'Light & Breathable';
    message: string;
    items: string[];
  };
  hydration: {
    message: string;
    litersRecommended: string;
  };
  drivingCondition: {
    status: 'Clear' | 'Caution' | 'Hazardous';
    message: string;
  };
  activities: ActivityScore[];
  bestOutdoorWindow?: string;
}
