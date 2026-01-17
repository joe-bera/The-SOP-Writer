'use client';

import { useSOPStore } from '@/lib/store';
import { getCharacterCount } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

export default function InputPanel() {
  const { transcript, setTranscript } = useSOPStore();

  const handleClear = () => {
    setTranscript('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-800 border-r border-slate-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-200">Input</h2>
        <button
          onClick={handleClear}
          disabled={!transcript}
          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          title="Clear input"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Textarea Container */}
      <div className="flex-1 relative">
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste your transcript, voice note text, or brain dump here..."
          className="w-full h-full p-4 bg-transparent text-slate-100 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset placeholder-slate-500"
          spellCheck={false}
        />

        {/* Character Count */}
        <div className="absolute bottom-3 right-3 text-xs text-slate-500 bg-slate-800/80 px-2 py-1 rounded">
          {getCharacterCount(transcript)}
        </div>
      </div>
    </div>
  );
}
