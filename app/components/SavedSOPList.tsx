'use client';

import { useMemo } from 'react';
import { useSOPStore } from '@/lib/store';
import { SOP_TYPES } from '@/lib/constants';
import { formatDate, truncateText, getSopTypeLabel } from '@/lib/utils';
import { FileText, Trash2, Search } from 'lucide-react';

export default function SavedSOPList() {
  const { savedSOPs, deleteSOP, loadSOP, searchQuery, setSearchQuery } = useSOPStore();

  const filteredSOPs = useMemo(() => {
    if (!searchQuery.trim()) return savedSOPs;
    const query = searchQuery.toLowerCase();
    return savedSOPs.filter(
      (sop) =>
        sop.title.toLowerCase().includes(query) ||
        sop.content.toLowerCase().includes(query)
    );
  }, [savedSOPs, searchQuery]);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this SOP?')) {
      deleteSOP(id);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Search */}
      <div className="px-4 py-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SOPs..."
            className="w-full pl-9 pr-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2">
        {filteredSOPs.length === 0 ? (
          <div className="text-center py-8 px-4">
            <FileText size={32} className="mx-auto text-slate-600 mb-2" />
            <p className="text-slate-500 text-sm">
              {savedSOPs.length === 0
                ? 'No saved SOPs yet'
                : 'No SOPs match your search'}
            </p>
          </div>
        ) : (
          <div className="space-y-1 pb-4">
            {filteredSOPs.map((sop) => (
              <button
                key={sop.id}
                onClick={() => loadSOP(sop.id)}
                className="w-full text-left p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 border border-transparent hover:border-slate-600 transition-all group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">
                      {truncateText(sop.title, 30)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-1.5 py-0.5 bg-indigo-500/20 text-indigo-300 rounded">
                        {getSopTypeLabel(sop.sopType, SOP_TYPES)}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatDate(sop.createdAt)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDelete(e, sop.id)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-600 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                    title="Delete SOP"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
