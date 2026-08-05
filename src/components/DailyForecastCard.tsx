import React, { useState } from 'react';
import {
  Calendar,
  CloudRain,
  Wind,
  Sun,
  Sunrise,
  Sunset,
  ChevronDown,
  ChevronUp,
  Droplets,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { ForecastResponse, UnitSystem } from '../types/weather';
import {
  getWeatherCondition,
  formatTemp,
  formatTempNum,
  formatSpeed,
  formatDayName,
  getUvInfo,
  formatSunTime
} from '../utils/weatherUtils';

interface DailyForecastCardProps {
  forecast: ForecastResponse;
  unitSystem: UnitSystem;
}

export const DailyForecastCard: React.FC<DailyForecastCardProps> = ({
  forecast,
  unitSystem,
}) => {
  const [expandedDayIndex, setExpandedDayIndex] = useState<number | null>(null);
  const daily = forecast.daily;

  if (!daily || !daily.time || daily.time.length === 0) {
    return null;
  }

  // Calculate week's min & max temperatures to scale relative bars
  const weekMinTemps = daily.temperature_2m_min.map((t) => formatTempNum(t, unitSystem));
  const weekMaxTemps = daily.temperature_2m_max.map((t) => formatTempNum(t, unitSystem));

  const weekMin = Math.min(...weekMinTemps);
  const weekMax = Math.max(...weekMaxTemps);
  const weekRange = weekMax - weekMin || 1;

  const toggleExpand = (idx: number) => {
    setExpandedDayIndex(expandedDayIndex === idx ? null : idx);
  };

  return (
    <div id="daily-forecast-7day-card" className="rounded-3xl border border-[#E1E5DF] bg-white/90 backdrop-blur-xl p-6 sm:p-8 text-stone-800 shadow-lg space-y-6">
      
      {/* Title */}
      <div className="flex items-center gap-2.5 border-b border-[#E1E5DF] pb-4">
        <div className="p-2.5 rounded-xl bg-[#7A8B7A]/20 text-[#3E4E38]">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-stone-900 tracking-tight">
            7-Day Weather Forecast
          </h3>
          <p className="text-xs text-stone-500">
            Click any day for expanded astronomical & precipitation insights
          </p>
        </div>
      </div>

      {/* Daily Rows */}
      <div className="space-y-3">
        {daily.time.slice(0, 7).map((dateIso, idx) => {
          const weatherCode = daily.weather_code[idx] ?? 0;
          const condition = getWeatherCondition(weatherCode, 1);

          const minT = weekMinTemps[idx];
          const maxT = weekMaxTemps[idx];

          // Calculate left % offset & width % for relative temperature range bar
          const leftOffsetPct = ((minT - weekMin) / weekRange) * 100;
          const barWidthPct = Math.max(8, ((maxT - minT) / weekRange) * 100);

          const rainProb = daily.precipitation_probability_max?.[idx] ?? 0;
          const rainSum = daily.precipitation_sum?.[idx] ?? 0;
          const windMax = daily.wind_speed_10m_max?.[idx] ?? 0;
          const uvMax = daily.uv_index_max?.[idx] ?? 0;

          const sunrise = daily.sunrise?.[idx] ? formatSunTime(daily.sunrise[idx]) : '--:--';
          const sunset = daily.sunset?.[idx] ? formatSunTime(daily.sunset[idx]) : '--:--';
          const daylightHours = daily.daylight_duration?.[idx]
            ? (daily.daylight_duration[idx] / 3600).toFixed(1)
            : null;

          const isExpanded = expandedDayIndex === idx;

          return (
            <div
              key={dateIso}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? 'bg-[#F4F6F2] border-[#7A8B7A] ring-1 ring-[#7A8B7A]/30'
                  : 'bg-[#F4F6F2]/80 border-[#E1E5DF] hover:bg-[#EBF0E8] hover:border-[#7A8B7A]/50'
              }`}
            >
              {/* Row Header */}
              <div
                onClick={() => toggleExpand(idx)}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                {/* Date & Weather Condition */}
                <div className="flex items-center gap-4 min-w-[200px]">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E1E5DF] flex items-center justify-center shrink-0">
                    <span className={`text-xs font-bold ${condition.accentColor}`}>
                      {condition.label.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-stone-900">
                      {formatDayName(dateIso, idx)}
                    </div>
                    <div className="text-xs text-stone-500 font-medium">
                      {condition.label}
                    </div>
                  </div>
                </div>

                {/* Rain Probability Badge */}
                <div className="flex items-center gap-3 text-xs shrink-0">
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold ${
                    rainProb > 40
                      ? 'bg-blue-100/80 border-blue-300 text-blue-800'
                      : 'bg-stone-200/60 border-stone-300 text-stone-600'
                  }`}>
                    <CloudRain className="w-3.5 h-3.5 text-blue-600" />
                    <span>{rainProb}%</span>
                  </div>

                  <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-200/60 border border-stone-300 text-stone-700">
                    <Wind className="w-3.5 h-3.5 text-teal-700" />
                    <span>{formatSpeed(windMax, unitSystem)}</span>
                  </div>
                </div>

                {/* Relative Temperature Range Bar */}
                <div className="flex items-center gap-3 flex-1 max-w-xs">
                  <span className="text-xs font-bold text-stone-600 w-8 text-right">
                    {minT}°
                  </span>

                  {/* Range Track */}
                  <div className="relative flex-1 bg-stone-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full rounded-full bg-gradient-to-r from-[#6B7F62] via-amber-400 to-rose-500"
                      style={{
                        left: `${leftOffsetPct}%`,
                        width: `${barWidthPct}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-extrabold text-stone-900 w-8">
                    {maxT}°
                  </span>
                </div>

                {/* Expand Toggle Chevron */}
                <div className="text-stone-400 hover:text-stone-800 shrink-0">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Expanded Insights Panel */}
              {isExpanded && (
                <div className="px-4 pb-4 sm:px-6 pt-2 border-t border-[#E1E5DF] bg-white/70 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  
                  {/* Sunrise & Sunset */}
                  <div className="p-3 rounded-xl bg-[#F4F6F2] border border-[#E1E5DF]">
                    <div className="text-stone-500 font-medium mb-1 flex items-center gap-1">
                      <Sunrise className="w-3.5 h-3.5 text-amber-600" /> Sun Schedule
                    </div>
                    <div className="text-stone-800 font-semibold">
                      🌅 {sunrise}
                    </div>
                    <div className="text-stone-700 font-semibold mt-0.5">
                      🌇 {sunset}
                    </div>
                  </div>

                  {/* UV Max */}
                  <div className="p-3 rounded-xl bg-[#F4F6F2] border border-[#E1E5DF]">
                    <div className="text-stone-500 font-medium mb-1 flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-amber-600" /> UV Index Max
                    </div>
                    <div className="text-sm font-bold text-stone-900">
                      {uvMax.toFixed(1)}
                    </div>
                    <span className={`inline-block text-[10px] font-bold mt-0.5 px-1.5 py-0.5 rounded ${getUvInfo(uvMax).badgeBg}`}>
                      {getUvInfo(uvMax).label}
                    </span>
                  </div>

                  {/* Expected Rain Sum */}
                  <div className="p-3 rounded-xl bg-[#F4F6F2] border border-[#E1E5DF]">
                    <div className="text-stone-500 font-medium mb-1 flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-blue-600" /> Total Rain
                    </div>
                    <div className="text-sm font-bold text-stone-900">
                      {rainSum.toFixed(1)} mm
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5">
                      Prob: {rainProb}%
                    </div>
                  </div>

                  {/* Daylight Duration */}
                  <div className="p-3 rounded-xl bg-[#F4F6F2] border border-[#E1E5DF]">
                    <div className="text-stone-500 font-medium mb-1 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#5A6E51]" /> Daylight Duration
                    </div>
                    <div className="text-sm font-bold text-stone-900">
                      {daylightHours ? `${daylightHours} Hours` : 'N/A'}
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5">
                      Peak daylight
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
