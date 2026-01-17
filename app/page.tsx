'use client';

import { useSyncExternalStore } from 'react';
import Sidebar from './components/Sidebar';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import SettingsModal from './components/SettingsModal';

// Client-only rendering hook to prevent hydration mismatch with localStorage
function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function Home() {
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <div className="flex h-screen bg-slate-900">
        <div className="w-[280px] bg-slate-800 border-r border-slate-700" />
        <div className="flex-1 flex">
          <div className="flex-1 bg-slate-800" />
          <div className="flex-1 bg-slate-900" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content - Split View */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Input Panel */}
        <div className="flex-1 min-h-[40vh] md:min-h-0 md:w-1/2">
          <InputPanel />
        </div>

        {/* Divider */}
        <div className="hidden md:block w-1 bg-slate-700 hover:bg-indigo-500 cursor-col-resize transition-colors" />

        {/* Output Panel */}
        <div className="flex-1 min-h-[40vh] md:min-h-0 md:w-1/2">
          <OutputPanel />
        </div>
      </main>

      {/* Settings Modal */}
      <SettingsModal />
    </div>
  );
}
