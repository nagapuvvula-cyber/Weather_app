import React from 'react';
import {
  Umbrella,
  Sun,
  Shirt,
  Droplets,
  Activity,
  Bike,
  Utensils,
  Camera,
  Car,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { PlanningRecommendations, UnitSystem } from '../types/weather';

interface PlanningRecommendationsCardProps {
  recommendations: PlanningRecommendations;
  unitSystem: UnitSystem;
  onOpenAiAdvisor: () => void;
}

export const PlanningRecommendationsCard: React.FC<PlanningRecommendationsCardProps> = ({
  recommendations,
  unitSystem,
  onOpenAiAdvisor,
}) => {
  const { umbrella, sunProtection, clothing, hydration, drivingCondition, activities, bestOutdoorWindow } = recommendations;

  const getActivityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-4 h-4 text-[#5A6E51]" />;
      case 'Bike': return <Bike className="w-4 h-4 text-emerald-700" />;
      case 'Utensils': return <Utensils className="w-4 h-4 text-amber-700" />;
      case 'Camera': return <Camera className="w-4 h-4 text-stone-700" />;
      default: return <Activity className="w-4 h-4 text-[#5A6E51]" />;
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 8) return 'bg-[#7A8B7A]/20 text-[#3E4E38] border-[#7A8B7A]/40';
    if (score >= 6) return 'bg-emerald-100/80 text-emerald-800 border-emerald-300';
    if (score >= 4) return 'bg-amber-100/80 text-amber-800 border-amber-300';
    return 'bg-rose-100/80 text-rose-800 border-rose-300';
  };

  return (
    <div id="weather-planning-recommendations-card" className="rounded-3xl border border-[#E1E5DF] bg-white/90 backdrop-blur-xl p-6 sm:p-8 text-stone-800 shadow-lg space-y-6">
      
      {/* Title & AI Trigger Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E1E5DF] pb-5">
        <div>
          <div className="flex items-center gap-2 text-[#5A6E51] text-xs font-bold uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4" />
            <span>Weather Intelligence Engine</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Daily Planning & Activity Guide
          </h3>
          <p className="text-xs sm:text-sm text-stone-500">
            Automated gear, clothing, hydration, and outdoor activity recommendations based on live metrics.
          </p>
        </div>

        <button
          onClick={onOpenAiAdvisor}
          className="self-start sm:self-auto px-4 py-2.5 rounded-2xl bg-[#7A8B7A]/15 border border-[#7A8B7A]/30 text-[#3E4E38] hover:bg-[#7A8B7A]/25 text-xs font-semibold flex items-center gap-2 transition group"
        >
          <Sparkles className="w-4 h-4 text-[#5A6E51] group-hover:rotate-12 transition-transform" />
          <span>Ask Custom AI Query</span>
        </button>
      </div>

      {/* Top Grid: Umbrella & Sun Protection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Umbrella & Rain Status */}
        <div className={`p-5 rounded-2xl border transition-all ${
          umbrella.needed 
            ? 'bg-[#EFF5FA] border-[#C8DCF0] text-slate-800' 
            : 'bg-[#F4F6F2] border-[#E1E5DF] text-stone-800'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className={`p-2.5 rounded-xl ${umbrella.needed ? 'bg-blue-100 text-blue-700' : 'bg-stone-200/60 text-stone-600'}`}>
                <Umbrella className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm sm:text-base text-stone-900">Rain & Umbrella Status</span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${
              umbrella.needed ? 'bg-blue-100 text-blue-800 border-blue-300' : 'bg-stone-200/80 text-stone-600 border-stone-300'
            }`}>
              {umbrella.needed ? `Umbrella Recommended (${umbrella.level})` : 'No Umbrella Needed'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {umbrella.message}
          </p>
        </div>

        {/* UV & Sun Protection Status */}
        <div className={`p-5 rounded-2xl border transition-all ${
          sunProtection.needed && sunProtection.uvMax >= 6
            ? 'bg-[#FAFAF0] border-[#F0EAC8] text-amber-900'
            : 'bg-[#F4F6F2] border-[#E1E5DF] text-stone-800'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className={`p-2.5 rounded-xl ${sunProtection.uvMax >= 6 ? 'bg-amber-100 text-amber-700' : 'bg-stone-200/60 text-stone-600'}`}>
                <Sun className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm sm:text-base text-stone-900">Sun & UV Protection</span>
            </div>
            <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${
              sunProtection.uvMax >= 6 ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-stone-200/80 text-stone-600 border-stone-300'
            }`}>
              Max UV: {sunProtection.uvMax.toFixed(1)} ({sunProtection.level})
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {sunProtection.message}
          </p>
        </div>

      </div>

      {/* Middle Grid: Clothing & Outfit Assistant + Hydration Goal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Outfit Recommendation (Spans 2 Cols) */}
        <div className="md:col-span-2 p-5 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF] space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700">
              <Shirt className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-stone-900">Outfit & Layering Recommendation</h4>
              <p className="text-xs text-purple-800 font-semibold">{clothing.category}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {clothing.message}
          </p>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E1E5DF]">
            {clothing.items.map((item, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-[#E1E5DF] text-stone-700 text-xs font-medium flex items-center gap-1.5 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Hydration Goal */}
        <div className="p-5 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF] space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-stone-900">Hydration Target</h4>
              <p className="text-xs text-teal-800 font-bold">{hydration.litersRecommended}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {hydration.message}
          </p>
        </div>

      </div>

      {/* Best Outdoor Time Window Alert */}
      {bestOutdoorWindow && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#EBF2EA] to-[#E5EFE7] border border-[#C5D8C3] flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#7A8B7A]/20 text-[#3E4E38] shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#3E4E38] uppercase tracking-wide block">Optimal Outdoor Activity Window Today</span>
            <p className="text-sm font-semibold text-stone-900">
              {bestOutdoorWindow} <span className="text-xs font-normal text-stone-600">— Lowest rain chance, optimal temperature, and balanced UV.</span>
            </p>
          </div>
        </div>
      )}

      {/* Outdoor Activity Suitability Grid */}
      <div className="space-y-3 pt-2">
        <h4 className="text-sm font-bold text-stone-800 flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#5A6E51]" />
          <span>Outdoor Activity Suitability Matrix</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {activities.map((act, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF] hover:border-[#7A8B7A]/50 transition space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-white border border-[#E1E5DF]">
                    {getActivityIcon(act.icon)}
                  </div>
                  <span className="text-xs font-bold text-stone-800">{act.name}</span>
                </div>
                <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${getScoreBadge(act.score)}`}>
                  {act.score}/10 {act.rating}
                </span>
              </div>

              <p className="text-[11px] text-stone-500 leading-snug">
                {act.reason}
              </p>

              {act.bestHours && (
                <div className="text-[10px] text-[#3E4E38] font-semibold pt-1 border-t border-[#E1E5DF] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#5A6E51]" /> {act.bestHours}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
