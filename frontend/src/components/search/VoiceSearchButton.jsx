import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useVoiceSearch } from '../../hooks/useVoiceSearch.js';

export const VoiceSearchButton = ({ onSearch }) => {
  const { isListening, error, startListening, stopListening, isSupported } = useVoiceSearch((transcript) => {
    if (onSearch && transcript.trim() !== '') {
      onSearch(transcript);
    }
  });

  if (!isSupported) return null;

  return (
    <button
      type="button"
      onClick={isListening ? stopListening : startListening}
      className={`p-2.5 rounded-xl border transition-all active:scale-95 ${
        isListening
          ? 'bg-red-550 border-red-600 text-white animate-pulse'
          : 'bg-white/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-emerald-650 dark:hover:text-emerald-450 hover:bg-slate-100 dark:hover:bg-slate-900'
      }`}
      title={isListening ? 'Listening... Click to stop' : 'Search by voice'}
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
    </button>
  );
};

export default VoiceSearchButton;
