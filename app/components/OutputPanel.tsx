'use client';

import { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useSOPStore } from '@/lib/store';
import { copyToClipboard, downloadMarkdown } from '@/lib/utils';
import { Copy, Download, Check, FileText, AlertCircle } from 'lucide-react';
import type { Components } from 'react-markdown';

export default function OutputPanel() {
  const { currentSOP, currentTitle, error, setError } = useSOPStore();
  const [copied, setCopied] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const handleCopy = async () => {
    const success = await copyToClipboard(currentSOP);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const filename = currentTitle || 'sop-document';
    downloadMarkdown(currentSOP, filename);
  };

  const toggleCheckbox = useCallback((id: string) => {
    setCheckedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  // Custom components for react-markdown
  const components: Components = {
    input: ({ type, checked, ...props }) => {
      if (type === 'checkbox') {
        const id = `checkbox-${props.className || ''}-${Math.random().toString(36).slice(2, 9)}`;
        const isChecked = checked || checkedItems.has(id);
        return (
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => toggleCheckbox(id)}
            className="cursor-pointer"
            {...props}
          />
        );
      }
      return <input type={type} {...props} />;
    },
  };

  return (
    <div className="flex flex-col h-full bg-slate-900">
      {/* Header with Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-800">
        <h2 className="text-sm font-semibold text-slate-200">Output</h2>
        {currentSOP && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"
              title="Download as Markdown"
            >
              <Download size={14} />
              <span>Download .md</span>
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg max-w-md">
              <AlertCircle size={32} className="mx-auto mb-3 text-rose-400" />
              <p className="text-rose-400 font-medium mb-2">Error</p>
              <p className="text-slate-400 text-sm">{error}</p>
              <button
                onClick={() => setError(null)}
                className="mt-4 px-4 py-2 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-md transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        ) : currentSOP ? (
          <div className="prose max-w-none animate-fade-in">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
              {currentSOP}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <FileText size={48} className="text-slate-600 mb-4" />
            <p className="text-slate-500 text-lg">Your SOP will appear here...</p>
            <p className="text-slate-600 text-sm mt-2">
              Paste your transcript and click &quot;Transmute to SOP&quot;
            </p>
          </div>
        )}
      </div>

      {/* Toast for copy success */}
      {copied && (
        <div className="toast flex items-center gap-2">
          <Check size={16} />
          Copied to clipboard!
        </div>
      )}
    </div>
  );
}
