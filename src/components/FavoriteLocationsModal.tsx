import React from 'react';
import { Bookmark, X, MapPin, Trash2, ArrowRight } from 'lucide-react';
import { GeocodingResult } from '../types/weather';

interface FavoriteLocationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: GeocodingResult[];
  onSelectLocation: (loc: GeocodingResult) => void;
  onRemoveFavorite: (id: number) => void;
}

export const FavoriteLocationsModal: React.FC<FavoriteLocationsModalProps> = ({
  isOpen,
  onClose,
  favorites,
  onSelectLocation,
  onRemoveFavorite,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white border border-[#E1E5DF] rounded-3xl shadow-2xl overflow-hidden flex flex-col text-stone-800">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#F8F9F5] border-b border-[#E1E5DF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700">
              <Bookmark className="w-5 h-5 fill-amber-600 text-amber-700" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900">
                Saved Favorite Cities
              </h3>
              <p className="text-xs text-stone-500">
                Quick access to your monitored weather locations ({favorites.length})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Favorites */}
        <div className="p-5 sm:p-6 max-h-[60vh] overflow-y-auto space-y-3">
          {favorites.length === 0 ? (
            <div className="text-center py-8 text-stone-500 space-y-2">
              <p className="text-sm">No saved locations yet.</p>
              <p className="text-xs text-stone-400">
                Click the bookmark star icon on any city weather card to save it here for instant access!
              </p>
            </div>
          ) : (
            favorites.map((loc) => (
              <div
                key={loc.id}
                className="p-4 rounded-2xl bg-[#F4F6F2] border border-[#E1E5DF] hover:border-[#7A8B7A]/50 flex items-center justify-between group transition"
              >
                <button
                  onClick={() => {
                    onSelectLocation(loc);
                    onClose();
                  }}
                  className="flex items-center gap-3 text-left flex-1"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E1E5DF] flex items-center justify-center text-[#5A6E51] group-hover:bg-[#7A8B7A]/20 transition">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-stone-900 group-hover:text-[#2A3528] transition">
                      {loc.name}
                    </div>
                    <div className="text-xs text-stone-500">
                      {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onSelectLocation(loc);
                      onClose();
                    }}
                    className="p-2 rounded-xl bg-[#7A8B7A]/20 text-[#3E4E38] hover:bg-[#7A8B7A]/30 text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onRemoveFavorite(loc.id)}
                    className="p-2 rounded-xl bg-stone-200/60 hover:bg-rose-100 text-stone-500 hover:text-rose-700 transition"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
