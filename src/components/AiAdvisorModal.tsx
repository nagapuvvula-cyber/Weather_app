import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Loader2,
  Bot,
  User,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { ForecastResponse, GeocodingResult } from '../types/weather';

interface AiAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  location: GeocodingResult;
  forecast: ForecastResponse;
}

export const AiAdvisorModal: React.FC<AiAdvisorModalProps> = ({
  isOpen,
  onClose,
  location,
  forecast,
}) => {
  const [query, setQuery] = useState('');
  const [responseAdvice, setResponseAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const sampleQuestions = [
    'Can I go jogging today at 5 PM?',
    'Should I carry an umbrella or raincoat?',
    'What should I pack for my outdoor trip today?',
    'Is it safe to fly a drone or cycle in this wind?'
  ];

  const handleAsk = async (questionToAsk?: string) => {
    const q = questionToAsk || query;
    if (!q.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location,
          weather: forecast,
          query: q,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setResponseAdvice(data.advice || 'No response returned from advisor.');
      } else {
        setErrorMsg(data.error || 'Failed to get AI recommendation.');
      }
    } catch (err: any) {
      console.error('AI query error:', err);
      setErrorMsg('Network or server error contacting Weather Intelligence API.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-[#E1E5DF] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-stone-800">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#F8F9F5] border-b border-[#E1E5DF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#6B7F62] to-[#5A6E51] flex items-center justify-center shadow-md shadow-[#6B7F62]/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                <span>AI Weather Assistant</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#7A8B7A]/20 text-[#3E4E38] border border-[#7A8B7A]/30">
                  Gemini Powered
                </span>
              </h3>
              <p className="text-xs text-stone-500">
                Asking regarding <span className="text-[#3E4E38] font-semibold">{location.name}, {location.country}</span>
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

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Sample Question Suggestions */}
          <div>
            <label className="text-xs font-semibold text-stone-500 flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Suggested Inquiries:</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {sampleQuestions.map((sq, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setQuery(sq);
                    handleAsk(sq);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#F4F6F2] hover:bg-[#EBF0E8] hover:text-[#3E4E38] border border-[#E1E5DF] text-xs text-stone-700 transition text-left"
                >
                  {sq}
                </button>
              ))}
            </div>
          </div>

          {/* AI Response Output */}
          {responseAdvice && (
            <div className="p-5 rounded-2xl bg-[#F4F6F2] border border-[#7A8B7A]/40 space-y-3">
              <div className="flex items-center gap-2 text-[#4A5D43] text-xs font-bold uppercase tracking-wide">
                <Bot className="w-4 h-4 text-[#5A6E51]" />
                <span>AI Advisory Analysis:</span>
              </div>
              <div className="text-sm text-stone-800 leading-relaxed whitespace-pre-wrap font-sans">
                {responseAdvice}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#F8F9F5] border-t border-[#E1E5DF]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask custom question e.g. Should I wash my car today?"
              className="flex-1 px-4 py-3 bg-white border border-[#E1E5DF] rounded-2xl text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#7A8B7A]"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#6B7F62] to-[#5A6E51] hover:from-[#5A6E51] hover:to-[#4A5D43] text-white font-semibold text-sm flex items-center gap-2 disabled:opacity-50 transition shadow-md shadow-[#6B7F62]/20"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <>
                  <span>Ask</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
