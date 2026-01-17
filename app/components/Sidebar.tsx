'use client';

import { useSOPStore, useGenerateSOP } from '@/lib/store';
import { Settings, Wand2, X, Menu } from 'lucide-react';
import SOPTypeSelector from './SOPTypeSelector';
import SavedSOPList from './SavedSOPList';

export default function Sidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    setSettingsModalOpen,
    transcript,
    isGenerating,
  } = useSOPStore();
  const generateSOP = useGenerateSOP();

  const handleGenerate = () => {
    generateSOP();
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative z-50 md:z-auto
          w-[280px] h-full bg-slate-800 border-r border-slate-700
          flex flex-col
          transform transition-transform duration-200 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          md:flex
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700">
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              AI Biz Automate
            </h1>
            <p className="text-xs text-indigo-400 font-medium">SOP Alchemist</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* SOP Type Selector */}
        <SOPTypeSelector />

        {/* Generate Button */}
        <div className="px-4 pb-4">
          <button
            onClick={handleGenerate}
            disabled={!transcript.trim() || isGenerating}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white btn-gradient rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Wand2 size={18} />
                <span>Transmute to SOP</span>
              </>
            )}
          </button>
          {!transcript.trim() && (
            <p className="text-xs text-slate-500 text-center mt-2">
              Paste a transcript to get started
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="px-4">
          <div className="border-t border-slate-700" />
        </div>

        {/* Saved SOPs Section */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Saved SOPs
          </h3>
        </div>
        <SavedSOPList />

        {/* Footer with Settings */}
        <div className="mt-auto border-t border-slate-700 p-4">
          <button
            onClick={() => setSettingsModalOpen(true)}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
}
