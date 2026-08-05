import React from 'react';
import {
  Sun,
  SunMedium,
  Moon,
  Cloud,
  CloudSun,
  CloudRain,
  CloudRainWind,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Snowflake,
  Wind,
  Droplets,
  Gauge,
  Eye,
  Bookmark,
  BookmarkCheck,
  Compass,
  Sunrise,
  Sunset,
  ArrowUp,
  ArrowDown,
  Clock,
  MapPin,
  Sparkles
} from 'lucide-react';
import {
  ForecastResponse,
  GeocodingResult,
  UnitSystem
} from '../types/weather';
import {
  getWeatherCondition,
  formatTemp,
  formatSpeed,
  getWindDirection,
  getUvInfo,
  formatSunTime,
  getCityFormattedTime
} from '../utils/weatherUtils';

interface CurrentWeatherCardProps {
  location: GeocodingResult;
  forecast: ForecastResponse;
  unitSystem: UnitSystem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  location,
  forecast,
  unitSystem,
  isFavorite,
  onToggleFavorite,
}) => {
  const current = forecast.current;
  const daily = forecast.daily;
  const isDay = current.is_day ?? 1;

  const condition = getWeatherCondition(current.weather_code, isDay);
  const uvMaxToday = daily?.uv_index_max?.[0] ?? 0;
  const uvInfo = getUvInfo(uvMaxToday);
  const windDir = getWindDirection(current.wind_direction_10m);

  const maxTempToday = daily?.temperature_2m_max?.[0] ?? current.temperature_2m;
  const minTempToday = daily?.temperature_2m_min?.[0] ?? current.temperature_2m;

  const sunrise = daily?.sunrise?.[0] ? formatSunTime(daily.sunrise[0]) : '--:--';
  const sunset = daily?.sunset?.[0] ? formatSunTime(daily.sunset[0]) : '--:--';

  const localTime = getCityFormattedTime(forecast.timezone || 'UTC');

  // Dynamic Icon Selection
  const renderIcon = (iconName: string) => {
    const props = { className: `w-16 h-16 sm:w-20 sm:h-20 ${condition.accentColor} drop-shadow-md transition-transform hover:scale-105 duration-300` };
    switch (iconName) {
      case 'Sun': return <Sun {...props} />;
      case 'SunMedium': return <SunMedium {...props} />;
      case 'Moon': return <Moon {...props} />;
      case 'CloudSun': return <CloudSun {...props} />;
      case 'CloudRain': return <CloudRain {...props} />;
      case 'CloudRainWind': return <CloudRainWind {...props} />;
      case 'CloudDrizzle': return <CloudDrizzle {...props} />;
      case 'CloudSnow': return <CloudSnow {...props} />;
      case 'Snowflake': return <Snowflake {...props} />;
      case 'CloudLightning': return <CloudLightning {...props} />;
      case 'CloudFog': return <CloudFog {...props} />;
      default: return <Cloud {...props} />;
    }
  };

  return (
    <div
      id="primary-current-weather-card"
      className={`relative overflow-hidden rounded-3xl border border-[#E1E5DF] bg-gradient-to-br ${
        isDay ? condition.bgGradient : condition.bgGradientDark
      } backdrop-blur-xl shadow-lg p-6 sm:p-8 ${isDay ? 'text-stone-800' : 'text-stone-100'} transition-all duration-500`}
    >
      {/* Subtle Background Atmospheric Glow Circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#7A8B7A]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#5A6E51]/10 blur-3xl pointer-events-none" />

      {/* Top Header Row: Location Title & Bookmark */}
      <div className="relative z-10 flex items-start justify-between gap-4 mb-6">
        <div>
          <div className={`flex items-center gap-2 ${isDay ? 'text-[#4A5D43]' : 'text-[#8A9B8A]'} font-semibold text-xs sm:text-sm tracking-wide uppercase mb-1`}>
            <MapPin className="w-4 h-4 text-[#5A6E51]" />
            <span>{[location.admin1, location.country].filter(Boolean).join(', ')}</span>
          </div>
          <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${isDay ? 'text-stone-900' : 'text-white'} flex items-center gap-3`}>
            <span>{location.name}</span>
          </h2>
          <div className={`flex items-center gap-2 text-xs sm:text-sm ${isDay ? 'text-stone-600' : 'text-stone-300'} mt-1`}>
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>Local Time: {localTime}</span>
          </div>
        </div>

        {/* Favorite Bookmark Button */}
        <button
          id="favorite-toggle-btn"
          onClick={onToggleFavorite}
          className={`p-3 rounded-2xl border transition-all duration-200 flex items-center justify-center ${
            isFavorite
              ? 'bg-amber-500/20 border-amber-500/50 text-amber-600 shadow-sm'
              : isDay
              ? 'bg-white/80 border-[#E1E5DF] text-stone-500 hover:text-amber-600 hover:bg-stone-100'
              : 'bg-stone-800/60 border-stone-700/60 text-stone-400 hover:text-amber-400 hover:bg-stone-700/80'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Save to favorite cities'}
        >
          {isFavorite ? <BookmarkCheck className="w-5 h-5 fill-amber-500 text-amber-600" /> : <Bookmark className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Temperature & Weather State Display */}
      <div className={`relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center py-4 my-2 border-y ${isDay ? 'border-[#E1E5DF]' : 'border-stone-700/50'}`}>
        
        {/* Left Column: Big Temp & Condition */}
        <div className="flex items-center gap-6">
          <div className="shrink-0 p-2">
            {renderIcon(condition.iconName)}
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className={`text-5xl sm:text-7xl font-black tracking-tighter ${isDay ? 'text-stone-900' : 'text-white'}`}>
                {formatTemp(current.temperature_2m, unitSystem)}
              </span>
            </div>
            <div className={`text-lg sm:text-xl font-bold ${isDay ? 'text-stone-800' : 'text-stone-100'} mt-0.5`}>
              {condition.label}
            </div>
            <div className={`text-xs sm:text-sm ${isDay ? 'text-stone-600' : 'text-stone-300'} font-medium`}>
              Feels like <span className={`${isDay ? 'text-stone-900' : 'text-white'} font-semibold`}>{formatTemp(current.apparent_temperature, unitSystem)}</span>
            </div>
          </div>
        </div>

        {/* Right Column: High/Low & Atmospheric Brief */}
        <div className={`flex flex-col justify-center space-y-3 md:border-l ${isDay ? 'md:border-[#E1E5DF]' : 'md:border-stone-700/50'} md:pl-6`}>
          <p className={`text-xs sm:text-sm ${isDay ? 'text-stone-700' : 'text-stone-200'} leading-relaxed font-medium`}>
            {condition.description}
          </p>

          <div className="flex items-center gap-4 text-xs sm:text-sm pt-1">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl ${isDay ? 'bg-white/90 border border-[#E1E5DF]' : 'bg-stone-800/60 border border-stone-700/50'}`}>
              <ArrowUp className="w-4 h-4 text-rose-500" />
              <span className={isDay ? 'text-stone-500' : 'text-stone-400'}>High:</span>
              <span className={`font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>{formatTemp(maxTempToday, unitSystem)}</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl ${isDay ? 'bg-white/90 border border-[#E1E5DF]' : 'bg-stone-800/60 border border-stone-700/50'}`}>
              <ArrowDown className="w-4 h-4 text-emerald-600" />
              <span className={isDay ? 'text-stone-500' : 'text-stone-400'}>Low:</span>
              <span className={`font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>{formatTemp(minTempToday, unitSystem)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of 6 Key Atmospheric Indicators */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mt-6">
        
        {/* Humidity */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center gap-2 ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <Droplets className="w-4 h-4 text-[#5A6E51]" />
            <span>Humidity</span>
          </div>
          <div className={`text-lg font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>
            {current.relative_humidity_2m}%
          </div>
          <div className={`text-[11px] ${isDay ? 'text-stone-500' : 'text-stone-400'} mt-0.5`}>
            {current.relative_humidity_2m > 70 ? 'Moist & Humid' : current.relative_humidity_2m < 30 ? 'Dry Air' : 'Comfortable'}
          </div>
        </div>

        {/* Wind */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center gap-2 ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <Wind className="w-4 h-4 text-teal-700" />
            <span>Wind</span>
          </div>
          <div className={`text-lg font-bold ${isDay ? 'text-stone-900' : 'text-white'} flex items-center gap-1`}>
            <span>{formatSpeed(current.wind_speed_10m, unitSystem)}</span>
          </div>
          <div className={`text-[11px] ${isDay ? 'text-stone-500' : 'text-stone-400'} mt-0.5 flex items-center gap-1`}>
            <Compass className="w-3 h-3 text-teal-700" />
            <span>{windDir} ({current.wind_direction_10m}°)</span>
          </div>
        </div>

        {/* UV Index */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center justify-between ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <div className="flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-600" />
              <span>UV Index</span>
            </div>
          </div>
          <div className={`text-lg font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>
            {uvMaxToday.toFixed(1)}
          </div>
          <span className={`inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded border mt-0.5 ${uvInfo.badgeBg}`}>
            {uvInfo.label}
          </span>
        </div>

        {/* Pressure */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center gap-2 ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <Gauge className="w-4 h-4 text-indigo-600" />
            <span>Pressure</span>
          </div>
          <div className={`text-lg font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>
            {Math.round(current.pressure_msl)} <span className={`text-xs font-normal ${isDay ? 'text-stone-500' : 'text-stone-400'}`}>hPa</span>
          </div>
          <div className={`text-[11px] ${isDay ? 'text-stone-500' : 'text-stone-400'} mt-0.5`}>
            {current.pressure_msl > 1013 ? 'High Pressure' : 'Low Pressure'}
          </div>
        </div>

        {/* Precipitation */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center gap-2 ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <CloudRain className="w-4 h-4 text-[#5A6E51]" />
            <span>Rainfall</span>
          </div>
          <div className={`text-lg font-bold ${isDay ? 'text-stone-900' : 'text-white'}`}>
            {current.precipitation} <span className={`text-xs font-normal ${isDay ? 'text-stone-500' : 'text-stone-400'}`}>mm</span>
          </div>
          <div className={`text-[11px] ${isDay ? 'text-stone-500' : 'text-stone-400'} mt-0.5`}>
            Cloud: {current.cloud_cover}%
          </div>
        </div>

        {/* Sunrise / Sunset */}
        <div className={`p-3.5 rounded-2xl ${isDay ? 'bg-white/80 border border-[#E1E5DF] hover:border-[#7A8B7A]/50' : 'bg-stone-900/50 border border-stone-800 hover:border-stone-700'} transition`}>
          <div className={`flex items-center gap-2 ${isDay ? 'text-stone-500' : 'text-stone-400'} text-xs font-semibold mb-1`}>
            <Sunrise className="w-4 h-4 text-amber-600" />
            <span>Sun Schedule</span>
          </div>
          <div className="text-xs font-bold space-y-0.5">
            <div className={`flex items-center gap-1 ${isDay ? 'text-stone-800' : 'text-stone-200'}`}>
              <Sunrise className="w-3 h-3 text-amber-600" /> {sunrise}
            </div>
            <div className={`flex items-center gap-1 ${isDay ? 'text-stone-700' : 'text-stone-300'}`}>
              <Sunset className="w-3 h-3 text-orange-600" /> {sunset}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
