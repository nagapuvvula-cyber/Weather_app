import React, { useEffect, useState } from 'react';
import { ShieldAlert, Wind, Activity, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import { AirQualityResponse } from '../types/weather';

interface AirQualityCardProps {
  latitude: number;
  longitude: number;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ latitude, longitude }) => {
  const [aqiData, setAqiData] = useState<AirQualityResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    async function fetchAqi() {
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`
        );
        const data = await res.json();
        if (isMounted) {
          setAqiData(data);
        }
      } catch (err) {
        console.error('Failed to fetch Air Quality data:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchAqi();
    return () => {
      isMounted = false;
    };
  }, [latitude, longitude]);

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-[#E1E5DF] bg-white/90 p-6 text-stone-500 text-sm animate-pulse flex items-center justify-between">
        <span className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-[#5A6E51]" /> Loading Air Quality Index...
        </span>
      </div>
    );
  }

  const current = aqiData?.current;
  const usAqi = current?.us_aqi ?? null;

  if (usAqi === null) {
    return null;
  }

  // Interpret US AQI scale
  let aqiCategory = 'Good';
  let aqiColor = 'text-emerald-800';
  let aqiBg = 'bg-emerald-100/80 border-emerald-300';
  let advice = 'Air quality is satisfactory, and air pollution poses little or no risk.';

  if (usAqi > 300) {
    aqiCategory = 'Hazardous';
    aqiColor = 'text-purple-900';
    aqiBg = 'bg-purple-100/80 border-purple-300';
    advice = 'Health warning of emergency conditions. Everyone should remain indoors.';
  } else if (usAqi > 200) {
    aqiCategory = 'Very Unhealthy';
    aqiColor = 'text-rose-900';
    aqiBg = 'bg-rose-100/80 border-rose-300';
    advice = 'Health alert: everyone may experience more serious health effects.';
  } else if (usAqi > 150) {
    aqiCategory = 'Unhealthy';
    aqiColor = 'text-rose-800';
    aqiBg = 'bg-rose-100/80 border-rose-300';
    advice = 'Everyone may begin to experience health effects. Limit prolonged outdoor exertion.';
  } else if (usAqi > 100) {
    aqiCategory = 'Unhealthy for Sensitive Groups';
    aqiColor = 'text-amber-800';
    aqiBg = 'bg-amber-100/80 border-amber-300';
    advice = 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.';
  } else if (usAqi > 50) {
    aqiCategory = 'Moderate';
    aqiColor = 'text-amber-800';
    aqiBg = 'bg-amber-50 border-amber-200';
    advice = 'Air quality is acceptable. Unusually sensitive people should consider reducing prolonged outdoor exertion.';
  }

  return (
    <div id="air-quality-card" className="rounded-3xl border border-[#E1E5DF] bg-white/90 backdrop-blur-xl p-6 sm:p-8 text-stone-800 shadow-lg space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E1E5DF] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-teal-100 text-teal-800">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-stone-900 tracking-tight">
              Air Quality Index (AQI)
            </h3>
            <p className="text-xs text-stone-500">
              Live atmospheric pollutant density & respiratory safety
            </p>
          </div>
        </div>

        {/* AQI Badge */}
        <div className={`px-4 py-2 rounded-2xl border flex items-center gap-3 ${aqiBg}`}>
          <div className="text-2xl font-black text-stone-900">{usAqi}</div>
          <div className="text-right">
            <span className={`text-xs font-bold block ${aqiColor}`}>{aqiCategory}</span>
            <span className="text-[10px] text-stone-500 font-medium">US AQI Standard</span>
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
        {advice}
      </p>

      {/* Grid of Key Pollutants */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        {current?.pm2_5 !== undefined && (
          <div className="p-3 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF]">
            <div className="text-[11px] text-stone-500 font-semibold mb-1">PM2.5 (Fine Particles)</div>
            <div className="text-sm font-extrabold text-stone-900">{current.pm2_5.toFixed(1)} <span className="text-[10px] font-normal text-stone-500">µg/m³</span></div>
          </div>
        )}

        {current?.pm10 !== undefined && (
          <div className="p-3 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF]">
            <div className="text-[11px] text-stone-500 font-semibold mb-1">PM10 (Coarse Dust)</div>
            <div className="text-sm font-extrabold text-stone-900">{current.pm10.toFixed(1)} <span className="text-[10px] font-normal text-stone-500">µg/m³</span></div>
          </div>
        )}

        {current?.ozone !== undefined && (
          <div className="p-3 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF]">
            <div className="text-[11px] text-stone-500 font-semibold mb-1">O3 (Ozone)</div>
            <div className="text-sm font-extrabold text-stone-900">{current.ozone.toFixed(1)} <span className="text-[10px] font-normal text-stone-500">µg/m³</span></div>
          </div>
        )}

        {current?.nitrogen_dioxide !== undefined && (
          <div className="p-3 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF]">
            <div className="text-[11px] text-stone-500 font-semibold mb-1">NO2 (Nitrogen Dioxide)</div>
            <div className="text-sm font-extrabold text-stone-900">{current.nitrogen_dioxide.toFixed(1)} <span className="text-[10px] font-normal text-stone-500">µg/m³</span></div>
          </div>
        )}
      </div>
    </div>
  );
};
