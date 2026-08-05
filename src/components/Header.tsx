import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Sparkles,
  Bookmark,
  Thermometer,
  CloudSun,
  Loader2,
  X,
  History,
  Navigation
} from 'lucide-react';
import { GeocodingResult, UnitSystem } from '../types/weather';

interface HeaderProps {
  currentLocation: GeocodingResult | null;
  onSelectLocation: (loc: GeocodingResult) => void;
  onUseCurrentLocation: () => void;
  isLoadingLocation: boolean;
  unitSystem: UnitSystem;
  onToggleUnit: () => void;
  recentSearches: GeocodingResult[];
  favorites: GeocodingResult[];
  onOpenFavorites: () => void;
  onOpenAiAdvisor: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLocation,
  onSelectLocation,
  onUseCurrentLocation,
  isLoadingLocation,
  unitSystem,
  onToggleUnit,
  recentSearches,
  favorites,
  onOpenFavorites,
  onOpenAiAdvisor,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search for city autocomplete
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            searchQuery.trim()
          )}&count=8&language=en&format=json`
        );
        const data = await res.json();
        if (data.results && Array.isArray(data.results)) {
          setSuggestions(data.results);
          setIsDropdownOpen(true);
        } else {
          setSuggestions([]);
        }
      } catch (err) {
        console.error('Geocoding search error:', err);
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 280);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSelect = (loc: GeocodingResult) => {
    onSelectLocation(loc);
    setSearchQuery('');
    setSuggestions([]);
    setIsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F8F9F5]/90 border-b border-[#E1E5DF] text-stone-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6B7F62] to-[#5A6E51] flex items-center justify-center shadow-md shadow-[#6B7F62]/20 group-hover:scale-105 transition-transform duration-200">
                <CloudSun className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-stone-900 tracking-tight">
                  Weather Intelligence
                </h1>
                <p className="text-xs text-stone-500 font-medium hidden sm:block">
                  Live Meteorological Insights & Planning
                </p>
              </div>
            </div>

            {/* Quick Action Controls for Mobile */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                id="unit-toggle-btn-mobile"
                onClick={onToggleUnit}
                className="px-2.5 py-1.5 rounded-lg bg-stone-100 border border-[#E1E5DF] text-xs font-semibold text-[#5A6E51] hover:bg-stone-200 transition"
                title="Toggle temperature units"
              >
                {unitSystem === 'metric' ? '°C' : '°F'}
              </button>
              <button
                id="ai-advisor-btn-mobile"
                onClick={onOpenAiAdvisor}
                className="p-1.5 rounded-lg bg-[#7A8B7A]/15 border border-[#7A8B7A]/30 text-[#4A5D43] hover:bg-[#7A8B7A]/25 transition"
                title="Ask AI Weather Advisor"
              >
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search Bar & Autocomplete Dropdown */}
          <div className="relative flex-1 max-w-xl" ref={dropdownRef}>
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (suggestions.length > 0) setIsDropdownOpen(true);
                }}
                placeholder="Search city, region, or country (e.g., Tokyo, Paris, Chicago)..."
                className="w-full pl-10 pr-24 py-2.5 bg-stone-100/90 border border-[#E1E5DF] rounded-xl text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#7A8B7A] focus:border-transparent focus:bg-white transition-all shadow-inner"
              />

              {/* Clear search or Search Spinner */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {isSearching ? (
                  <Loader2 className="w-4 h-4 text-[#5A6E51] animate-spin" />
                ) : searchQuery ? (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSuggestions([]);
                    }}
                    className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : null}

                {/* GPS Location Button */}
                <button
                  id="gps-location-btn"
                  onClick={onUseCurrentLocation}
                  disabled={isLoadingLocation}
                  className="p-1.5 rounded-lg bg-stone-200/60 hover:bg-[#7A8B7A]/20 text-stone-600 hover:text-[#4A5D43] transition-colors border border-[#E1E5DF]"
                  title="Use current GPS location"
                >
                  {isLoadingLocation ? (
                    <Loader2 className="w-4 h-4 text-[#5A6E51] animate-spin" />
                  ) : (
                    <Navigation className="w-4 h-4 text-[#5A6E51]" />
                  )}
                </button>
              </div>
            </div>

            {/* Dropdown Suggestions List */}
            {isDropdownOpen && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white/95 backdrop-blur-xl border border-[#E1E5DF] rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-stone-100 max-h-80 overflow-y-auto">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-4 py-3 hover:bg-[#EBF0E8] flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-stone-100 group-hover:bg-[#7A8B7A]/20 flex items-center justify-center text-stone-500 group-hover:text-[#4A5D43] transition-colors">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-stone-800 group-hover:text-[#2A3528]">
                          {item.name}
                        </div>
                        <div className="text-xs text-stone-500">
                          {[item.admin1, item.country].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>
                    {item.elevation !== undefined && (
                      <span className="text-xs text-stone-400 font-mono">
                        {item.elevation}m alt
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Control Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Unit Switcher */}
            <button
              id="unit-toggle-btn-desktop"
              onClick={onToggleUnit}
              className="px-3 py-2 rounded-xl bg-stone-100 border border-[#E1E5DF] hover:bg-stone-200/80 text-stone-700 hover:text-stone-900 text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
              title="Switch Temperature System"
            >
              <Thermometer className="w-4 h-4 text-[#5A6E51]" />
              <span>{unitSystem === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</span>
            </button>

            {/* Saved Favorites */}
            <button
              id="favorites-btn-desktop"
              onClick={onOpenFavorites}
              className="p-2.5 rounded-xl bg-stone-100 border border-[#E1E5DF] hover:bg-stone-200/80 text-amber-600 hover:text-amber-700 transition relative shadow-sm"
              title="Saved Favorite Cities"
            >
              <Bookmark className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Ask AI Weather Advisor */}
            <button
              id="ai-advisor-btn-desktop"
              onClick={onOpenAiAdvisor}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#6B7F62] to-[#5A6E51] hover:from-[#5A6E51] hover:to-[#4A5D43] text-white text-xs font-semibold flex items-center gap-2 shadow-md shadow-[#6B7F62]/20 transition group"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span>AI Weather Advisor</span>
            </button>
          </div>
        </div>

        {/* Recent Searches Pills Bar */}
        {recentSearches.length > 0 && (
          <div className="mt-2.5 pt-2 border-t border-[#E1E5DF] flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
            <span className="text-stone-500 flex items-center gap-1 shrink-0 font-medium">
              <History className="w-3 h-3 text-stone-400" /> Recent:
            </span>
            {recentSearches.slice(0, 5).map((loc) => (
              <button
                key={loc.id}
                onClick={() => onSelectLocation(loc)}
                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-[#EBF0E8] hover:text-[#3E4E38] border border-[#E1E5DF] text-stone-700 shrink-0 transition flex items-center gap-1"
              >
                <span>{loc.name}</span>
                <span className="text-[10px] text-stone-400">({loc.country_code || loc.country})</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
