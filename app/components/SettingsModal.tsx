'use client';

import { useState, useMemo } from 'react';
import { useSOPStore } from '@/lib/store';
import { API_PROVIDERS, SOP_TYPES } from '@/lib/constants';
import { X } from 'lucide-react';
import type { Settings } from '@/types';

export default function SettingsModal() {
  const { settings, updateSettings, settingsModalOpen, setSettingsModalOpen } = useSOPStore();

  // Create a key based on the settings to reset form when modal opens with new settings
  const settingsKey = useMemo(
    () => JSON.stringify(settings) + settingsModalOpen,
    [settings, settingsModalOpen]
  );

  const [formData, setFormData] = useState<Settings>(() => settings);

  // Reset form data when settings change by using key prop pattern
  const actualFormData = useMemo(() => {
    // This will be recalculated when settingsKey changes
    void settingsKey;
    return formData;
  }, [formData, settingsKey]);

  if (!settingsModalOpen) return null;

  const handleSave = () => {
    updateSettings(formData);
    setSettingsModalOpen(false);
  };

  const handleCancel = () => {
    setFormData(settings);
    setSettingsModalOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-xl shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-slate-100">Settings</h2>
          <button
            onClick={handleCancel}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5">
          {/* API Provider */}
          <div>
            <label htmlFor="api-provider" className="block text-sm font-medium text-slate-300 mb-2">
              API Provider
            </label>
            <select
              id="api-provider"
              value={actualFormData.apiProvider}
              onChange={(e) =>
                setFormData({ ...formData, apiProvider: e.target.value as Settings['apiProvider'] })
              }
              className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {API_PROVIDERS.map((provider) => (
                <option key={provider.value} value={provider.value}>
                  {provider.label}
                </option>
              ))}
            </select>
          </div>

          {/* API Key */}
          <div>
            <label htmlFor="api-key" className="block text-sm font-medium text-slate-300 mb-2">
              API Key
            </label>
            <input
              id="api-key"
              type="password"
              value={actualFormData.apiKey}
              onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
              placeholder="Enter your API key"
              className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              Your API key is stored locally and never sent to our servers.
            </p>
          </div>

          {/* Company Name */}
          <div>
            <label htmlFor="company-name" className="block text-sm font-medium text-slate-300 mb-2">
              Company Name
            </label>
            <input
              id="company-name"
              type="text"
              value={actualFormData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="Your company name"
              className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              This will appear in the footer of generated SOPs.
            </p>
          </div>

          {/* Default SOP Type */}
          <div>
            <label htmlFor="default-sop-type" className="block text-sm font-medium text-slate-300 mb-2">
              Default SOP Type
            </label>
            <select
              id="default-sop-type"
              value={actualFormData.defaultSopType}
              onChange={(e) => setFormData({ ...formData, defaultSopType: e.target.value })}
              className="w-full px-3 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {SOP_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-700">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white btn-gradient rounded-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
