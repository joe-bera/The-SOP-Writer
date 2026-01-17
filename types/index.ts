export interface SavedSOP {
  id: string;
  title: string;
  content: string;
  sopType: string;
  createdAt: string;
  transcript: string;
}

export interface Settings {
  apiProvider: 'openai' | 'anthropic' | 'google';
  apiKey: string;
  companyName: string;
  defaultSopType: string;
}

export interface GenerateSOPRequest {
  transcript: string;
  sopType: string;
  companyName?: string;
}

export interface GenerateSOPResponse {
  sop: string;
  title: string;
  generatedAt: string;
}

export interface SOPStore {
  // Input state
  transcript: string;
  setTranscript: (text: string) => void;

  // Processing state
  sopType: string;
  setSopType: (type: string) => void;
  isGenerating: boolean;
  setIsGenerating: (value: boolean) => void;

  // Output state
  currentSOP: string;
  currentTitle: string;
  setCurrentSOP: (sop: string, title?: string) => void;

  // Saved SOPs
  savedSOPs: SavedSOP[];
  saveSOP: (sop: SavedSOP) => void;
  deleteSOP: (id: string) => void;
  loadSOP: (id: string) => void;

  // Settings
  settings: Settings;
  updateSettings: (settings: Partial<Settings>) => void;

  // UI state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  settingsModalOpen: boolean;
  setSettingsModalOpen: (open: boolean) => void;

  // Error state
  error: string | null;
  setError: (error: string | null) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}
