import React, { useState } from 'react';
import {
  Clock,
  Thermometer,
  CloudRain,
  Wind,
  Sun,
  ChevronLeft,
  ChevronRight,
  Droplets
} from 'lucide-react';
import { ForecastResponse, UnitSystem } from '../types/weather';
import {
  getWeatherCondition,
  formatTempNum,
  formatSpeed,
  formatHourTime,
  getUvInfo
} from '../utils/weatherUtils';

interface HourlyForecastCardProps {
  forecast: ForecastResponse;
  unitSystem: UnitSystem;
}

type MetricType = 'temp' | 'precip' | 'wind' | 'uv';

export const HourlyForecastCard: React.FC<HourlyForecastCardProps> = ({
  forecast,
  unitSystem,
}) => {
  const [activeMetric, setActiveMetric] = useState<MetricType>('temp');
  const hourly = forecast.hourly;

  if (!hourly || !hourly.time || hourly.time.length === 0) {
    return null;
  }

  // Next 24 hours slice
  const next24 = hourly.time.slice(0, 24);

  // Calculate min & max for temperature visualization bar heights
  const temps24 = next24.map((_, i) => formatTempNum(hourly.temperature_2m[i] ?? 0, unitSystem));
  const minTemp = Math.min(...temps24);
  const maxTemp = Math.max(...temps24);
  const tempRange = maxTemp - minTemp || 1;

  return (
    <div id="hourly-forecast-24h-card" className="rounded-3xl border border-[#E1E5DF] bg-white/90 backdrop-blur-xl p-6 sm:p-8 text-stone-800 shadow-lg space-y-6">
      
      {/* Header & Metric Selector Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E1E5DF] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#7A8B7A]/20 text-[#3E4E38]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-stone-900 tracking-tight">
              24-Hour Forecast
            </h3>
            <p className="text-xs text-stone-500">
              Hourly meteorological progression for today and tomorrow
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-[#F4F6F2] rounded-2xl border border-[#E1E5DF] self-start sm:self-auto overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveMetric('temp')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              activeMetric === 'temp'
                ? 'bg-[#6B7F62] text-white font-bold shadow-md shadow-[#6B7F62]/20'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temp</span>
          </button>

          <button
            onClick={() => setActiveMetric('precip')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              activeMetric === 'precip'
                ? 'bg-[#6B7F62] text-white font-bold shadow-md shadow-[#6B7F62]/20'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rain %</span>
          </button>

          <button
            onClick={() => setActiveMetric('wind')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              activeMetric === 'wind'
                ? 'bg-[#6B7F62] text-white font-bold shadow-md shadow-[#6B7F62]/20'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind</span>
          </button>

          <button
            onClick={() => setActiveMetric('uv')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              activeMetric === 'uv'
                ? 'bg-[#6B7F62] text-white font-bold shadow-md shadow-[#6B7F62]/20'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>UV Index</span>
          </button>
        </div>
      </div>

      {/* Hourly Horizontal Scroll Container */}
      <div className="relative group">
        <div className="flex gap-3 overflow-x-auto pb-4 pt-2 px-1 no-scrollbar scroll-smooth">
          {next24.map((timeIso, idx) => {
            const isDay = hourly.is_day?.[idx] ?? 1;
            const weatherCode = hourly.weather_code?.[idx] ?? 0;
            const cond = getWeatherCondition(weatherCode, isDay);

            const tempVal = temps24[idx];
            const precipProb = hourly.precipitation_probability?.[idx] ?? 0;
            const precipMm = hourly.precipitation?.[idx] ?? 0;
            const windVal = hourly.wind_speed_10m?.[idx] ?? 0;
            const uvVal = hourly.uv_index?.[idx] ?? 0;

            const isCurrentNow = idx === 0;

            // Height % calculation for temp bar graph effect
            const tempHeightPct = Math.max(20, Math.min(100, ((tempVal - minTemp) / tempRange) * 100));

            return (
              <div
                key={timeIso}
                className={`flex-shrink-0 w-24 p-3 rounded-2xl border transition-all flex flex-col items-center justify-between text-center relative ${
                  isCurrentNow
                    ? 'bg-[#7A8B7A]/20 border-[#7A8B7A]/50 shadow-md shadow-[#7A8B7A]/10'
                    : 'bg-[#F4F6F2] border-[#E1E5DF] hover:bg-[#EBF0E8] hover:border-[#7A8B7A]/50'
                }`}
              >
                {/* Now Badge */}
                {isCurrentNow && (
                  <span className="absolute -top-2 px-2 py-0.5 rounded-full bg-[#5A6E51] text-white text-[10px] font-black uppercase tracking-wider">
                    Now
                  </span>
                )}

                {/* Time */}
                <div className="text-xs font-bold text-stone-700 mt-1">
                  {formatHourTime(timeIso)}
                </div>

                {/* Weather Code Icon */}
                <div className="my-2 p-2 rounded-xl bg-white border border-[#E1E5DF] flex items-center justify-center">
                  <span className={`text-xs ${cond.accentColor} font-bold`}>
                    {cond.label.split(' ')[0]}
                  </span>
                </div>

                {/* Metric Display based on Active Tab */}
                {activeMetric === 'temp' && (
                  <div className="w-full space-y-1.5">
                    <div className="text-base font-extrabold text-stone-900">
                      {tempVal}°
                    </div>
                    {/* Visual Bar fill */}
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#6B7F62] to-amber-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${tempHeightPct}%` }}
                      />
                    </div>
                  </div>
                )}

                {activeMetric === 'precip' && (
                  <div className="w-full space-y-1">
                    <div className={`text-sm font-extrabold ${precipProb > 50 ? 'text-blue-700' : 'text-stone-700'}`}>
                      {precipProb}%
                    </div>
                    <div className="text-[10px] text-stone-500">
                      {precipMm > 0 ? `${precipMm.toFixed(1)}mm` : '0 mm'}
                    </div>
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${precipProb}%` }}
                      />
                    </div>
                  </div>
                )}

                {activeMetric === 'wind' && (
                  <div className="w-full space-y-1">
                    <div className="text-sm font-extrabold text-teal-800">
                      {formatSpeed(windVal, unitSystem)}
                    </div>
                    <div className="text-[10px] text-stone-500 flex items-center justify-center gap-0.5">
                      <Wind className="w-3 h-3 text-teal-700" />
                    </div>
                  </div>
                )}

                {activeMetric === 'uv' && (
                  <div className="w-full space-y-1">
                    <div className={`text-sm font-extrabold ${getUvInfo(uvVal).color}`}>
                      {uvVal.toFixed(1)}
                    </div>
                    <div className="text-[10px] text-stone-500 font-semibold">
                      {getUvInfo(uvVal).label}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
