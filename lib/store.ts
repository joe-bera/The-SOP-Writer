'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SOPStore, SavedSOP, Settings } from '@/types';
import { DEFAULT_SETTINGS } from './constants';
import { generateId, extractTitle, STORAGE_KEYS } from './utils';

export const useSOPStore = create<SOPStore>()(
  persist(
    (set, get) => ({
      // Input state
      transcript: '',
      setTranscript: (text: string) => set({ transcript: text }),

      // Processing state
      sopType: DEFAULT_SETTINGS.defaultSopType,
      setSopType: (type: string) => set({ sopType: type }),
      isGenerating: false,
      setIsGenerating: (value: boolean) => set({ isGenerating: value }),

      // Output state
      currentSOP: '',
      currentTitle: '',
      setCurrentSOP: (sop: string, title?: string) =>
        set({
          currentSOP: sop,
          currentTitle: title || extractTitle(sop),
        }),

      // Saved SOPs
      savedSOPs: [],
      saveSOP: (sop: SavedSOP) =>
        set((state) => ({
          savedSOPs: [sop, ...state.savedSOPs],
        })),
      deleteSOP: (id: string) =>
        set((state) => ({
          savedSOPs: state.savedSOPs.filter((sop) => sop.id !== id),
        })),
      loadSOP: (id: string) => {
        const state = get();
        const sop = state.savedSOPs.find((s) => s.id === id);
        if (sop) {
          set({
            currentSOP: sop.content,
            currentTitle: sop.title,
            transcript: sop.transcript,
            sopType: sop.sopType,
          });
        }
      },

      // Settings
      settings: DEFAULT_SETTINGS,
      updateSettings: (newSettings: Partial<Settings>) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      // UI state
      sidebarOpen: true,
      setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
      settingsModalOpen: false,
      setSettingsModalOpen: (open: boolean) => set({ settingsModalOpen: open }),

      // Error state
      error: null,
      setError: (error: string | null) => set({ error }),

      // Search
      searchQuery: '',
      setSearchQuery: (query: string) => set({ searchQuery: query }),
    }),
    {
      name: STORAGE_KEYS.SAVED_SOPS,
      partialize: (state) => ({
        savedSOPs: state.savedSOPs,
        settings: state.settings,
        sopType: state.sopType,
      }),
    }
  )
);

// Helper hook to generate and save SOP
export const useGenerateSOP = () => {
  const store = useSOPStore();

  const generateSOP = async () => {
    const { transcript, sopType, settings, setIsGenerating, setCurrentSOP, saveSOP, setError } =
      store;

    if (!transcript.trim()) {
      setError('Please enter a transcript to generate an SOP.');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-sop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(settings.apiKey && { 'X-API-Key': settings.apiKey }),
          ...(settings.apiKey && { 'X-API-Provider': settings.apiProvider }),
        },
        body: JSON.stringify({
          transcript,
          sopType,
          companyName: settings.companyName,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to generate SOP');
      }

      const data = await response.json();
      setCurrentSOP(data.sop, data.title);

      // Auto-save the generated SOP
      const savedSOP: SavedSOP = {
        id: generateId(),
        title: data.title,
        content: data.sop,
        sopType,
        createdAt: data.generatedAt,
        transcript,
      };
      saveSOP(savedSOP);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An unexpected error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  return generateSOP;
};
