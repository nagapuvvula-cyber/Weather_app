import React, { useState, useEffect, useCallback } from 'react';
import {
  Loader2,
  AlertCircle,
  CloudSun,
  RefreshCw,
  Globe,
  Sparkles,
  Zap,
  MapPin,
  ChevronUp
} from 'lucide-react';
import {
  GeocodingResult,
  ForecastResponse,
  UnitSystem,
  PlanningRecommendations
} from './types/weather';
import { generatePlanningRecommendations } from './utils/recommendationEngine';
import { Header } from './components/Header';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { PlanningRecommendationsCard } from './components/PlanningRecommendationsCard';
import { HourlyForecastCard } from './components/HourlyForecastCard';
import { DailyForecastCard } from './components/DailyForecastCard';
import { AirQualityCard } from './components/AirQualityCard';
import { AiAdvisorModal } from './components/AiAdvisorModal';
import { FavoriteLocationsModal } from './components/FavoriteLocationsModal';

// Default starter city (London, UK)
const DEFAULT_LOCATION: GeocodingResult = {
  id: 2643743,
  name: 'London',
  latitude: 51.50853,
  longitude: -0.12574,
  country_code: 'GB',
  country: 'United Kingdom',
  admin1: 'England',
  timezone: 'Europe/London',
};

// Quick featured global cities
const POPULAR_CITIES: GeocodingResult[] = [
  { id: 2643743, name: 'London', latitude: 51.50853, longitude: -0.12574, country_code: 'GB', country: 'United Kingdom', admin1: 'England' },
  { id: 5128581, name: 'New York', latitude: 40.71427, longitude: -74.00597, country_code: 'US', country: 'United States', admin1: 'New York' },
  { id: 1850147, name: 'Tokyo', latitude: 35.6895, longitude: 139.69171, country_code: 'JP', country: 'Japan' },
  { id: 2988507, name: 'Paris', latitude: 48.85341, longitude: 2.3488, country_code: 'FR', country: 'France', admin1: 'Île-de-France' },
  { id: 2147714, name: 'Sydney', latitude: -33.86785, longitude: 151.20732, country_code: 'AU', country: 'Australia', admin1: 'New South Wales' },
  { id: 292223, name: 'Dubai', latitude: 25.25817, longitude: 55.30472, country_code: 'AE', country: 'United Arab Emirates' },
];

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<GeocodingResult>(() => {
    const saved = localStorage.getItem('wi_last_location');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return DEFAULT_LOCATION;
  });

  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [recommendations, setRecommendations] = useState<PlanningRecommendations | null>(null);
  const [isLoadingForecast, setIsLoadingForecast] = useState<boolean>(true);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Preference Settings & Modals
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(() => {
    return (localStorage.getItem('wi_unit_system') as UnitSystem) || 'metric';
  });

  const [recentSearches, setRecentSearches] = useState<GeocodingResult[]>(() => {
    const saved = localStorage.getItem('wi_recent_searches');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return [];
  });

  const [favorites, setFavorites] = useState<GeocodingResult[]>(() => {
    const saved = localStorage.getItem('wi_favorites');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return [DEFAULT_LOCATION];
  });

  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

  // Save settings to LocalStorage
  useEffect(() => {
    localStorage.setItem('wi_unit_system', unitSystem);
  }, [unitSystem]);

  useEffect(() => {
    localStorage.setItem('wi_recent_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('wi_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('wi_last_location', JSON.stringify(currentLocation));
  }, [currentLocation]);

  // Fetch Open-Meteo Weather Forecast
  const fetchWeather = useCallback(async (loc: GeocodingResult) => {
    setIsLoadingForecast(true);
    setErrorMsg(null);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${
        loc.longitude
      }&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,pressure_msl,cloud_cover,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,uv_index,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_hours,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant&timezone=auto&forecast_days=7`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`Weather API error (${res.status})`);

      const data: ForecastResponse = await res.json();
      setForecast(data);

      // Generate smart planning recommendations
      const recs = generatePlanningRecommendations(data);
      setRecommendations(recs);
    } catch (err: any) {
      console.error('Failed to fetch weather data:', err);
      setErrorMsg('Unable to retrieve weather data for this location. Please verify network connection or try another city.');
    } finally {
      setIsLoadingForecast(false);
    }
  }, []);

  // Fetch on location change
  useEffect(() => {
    fetchWeather(currentLocation);
  }, [currentLocation, fetchWeather]);

  // Handle Location Selection
  const handleSelectLocation = (loc: GeocodingResult) => {
    setCurrentLocation(loc);

    // Update recent searches
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.id !== loc.id);
      return [loc, ...filtered].slice(0, 10);
    });
  };

  // GPS Current Location Request
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          // Reverse geocoding via Open-Meteo or BigDataCloud
          const revRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${lat.toFixed(2)},${lon.toFixed(2)}&count=1&language=en&format=json`
          );
          const revData = await revRes.json();

          let userLoc: GeocodingResult;
          if (revData.results && revData.results.length > 0) {
            userLoc = revData.results[0];
          } else {
            userLoc = {
              id: Date.now(),
              name: 'My Location',
              latitude: lat,
              longitude: lon,
              country: 'Local Device',
            };
          }

          handleSelectLocation(userLoc);
        } catch (err) {
          // Fallback if reverse lookup fails
          handleSelectLocation({
            id: Date.now(),
            name: 'Current Location',
            latitude: lat,
            longitude: lon,
            country: 'GPS Location',
          });
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (err) => {
        console.error('GPS error:', err);
        setIsLoadingLocation(false);
        setErrorMsg('GPS location access denied or unavailable. Please search for your city manually.');
      },
      { timeout: 10000 }
    );
  };

  // Favorite toggle
  const isCurrentFavorite = favorites.some((f) => f.id === currentLocation.id);
  const handleToggleFavorite = () => {
    if (isCurrentFavorite) {
      setFavorites(favorites.filter((f) => f.id !== currentLocation.id));
    } else {
      setFavorites([...favorites, currentLocation]);
    }
  };

  const handleRemoveFavorite = (id: number) => {
    setFavorites(favorites.filter((f) => f.id !== id));
  };

  const toggleUnitSystem = () => {
    setUnitSystem((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  };

  return (
    <div className="min-h-screen bg-[#F8F9F5] text-stone-800 font-sans selection:bg-[#7A8B7A] selection:text-white flex flex-col antialiased">
      
      {/* Sticky Header */}
      <Header
        currentLocation={currentLocation}
        onSelectLocation={handleSelectLocation}
        onUseCurrentLocation={handleUseCurrentLocation}
        isLoadingLocation={isLoadingLocation}
        unitSystem={unitSystem}
        onToggleUnit={toggleUnitSystem}
        recentSearches={recentSearches}
        favorites={favorites}
        onOpenFavorites={() => setIsFavoritesModalOpen(true)}
        onOpenAiAdvisor={() => setIsAiModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Popular City Shortcuts Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 text-xs">
          <span className="text-stone-500 font-bold shrink-0 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-[#5A6E51]" /> Popular Cities:
          </span>
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSelectLocation(city)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 transition ${
                currentLocation.id === city.id
                  ? 'bg-[#6B7F62] text-white border-transparent font-extrabold shadow-sm'
                  : 'bg-white border-[#E1E5DF] text-stone-700 hover:bg-[#EBF0E8] hover:text-[#2A3528]'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={() => fetchWeather(currentLocation)}
              className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold text-xs transition shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Overlay / Skeleton */}
        {isLoadingForecast ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#6B7F62] to-[#5A6E51] flex items-center justify-center shadow-lg shadow-[#6B7F62]/20 animate-bounce">
                <CloudSun className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-stone-900">Fetching Real-time Weather Intelligence...</p>
              <p className="text-xs text-stone-500 mt-1">Downloading Open-Meteo forecast for {currentLocation.name}</p>
            </div>
          </div>
        ) : forecast ? (
          <div className="space-y-8 animate-fade-in">
            
            {/* Primary Current Weather Card */}
            <CurrentWeatherCard
              location={currentLocation}
              forecast={forecast}
              unitSystem={unitSystem}
              isFavorite={isCurrentFavorite}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* Smart Planning Recommendations Card */}
            {recommendations && (
              <PlanningRecommendationsCard
                recommendations={recommendations}
                unitSystem={unitSystem}
                onOpenAiAdvisor={() => setIsAiModalOpen(true)}
              />
            )}

            {/* 24-Hour Interactive Hourly Breakdown */}
            <HourlyForecastCard
              forecast={forecast}
              unitSystem={unitSystem}
            />

            {/* Air Quality Card */}
            <AirQualityCard
              latitude={currentLocation.latitude}
              longitude={currentLocation.longitude}
            />

            {/* 7-Day Weather Forecast */}
            <DailyForecastCard
              forecast={forecast}
              unitSystem={unitSystem}
            />

          </div>
        ) : null}

      </main>

      {/* Footer */}
      <footer className="border-t border-[#E1E5DF] bg-[#F4F6F2] py-6 mt-12 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-[#5A6E51]" />
            <span className="font-bold text-stone-700">Weather Intelligence App</span>
          </div>
          <div>
            Powered by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="text-[#5A6E51] hover:underline font-semibold">Open-Meteo API</a> & Gemini AI
          </div>
        </div>
      </footer>

      {/* Modals */}
      {forecast && (
        <AiAdvisorModal
          isOpen={isAiModalOpen}
          onClose={() => setIsAiModalOpen(false)}
          location={currentLocation}
          forecast={forecast}
        />
      )}

      <FavoriteLocationsModal
        isOpen={isFavoritesModalOpen}
        onClose={() => setIsFavoritesModalOpen(false)}
        favorites={favorites}
        onSelectLocation={handleSelectLocation}
        onRemoveFavorite={handleRemoveFavorite}
      />
    </div>
  );
}
