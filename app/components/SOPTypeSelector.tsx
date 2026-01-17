'use client';

import { useSOPStore } from '@/lib/store';
import { SOP_TYPES } from '@/lib/constants';

export default function SOPTypeSelector() {
  const { sopType, setSopType } = useSOPStore();

  return (
    <div className="px-4 py-3">
      <label htmlFor="sop-type" className="block text-xs font-medium text-slate-400 mb-2">
        SOP Type
      </label>
      <select
        id="sop-type"
        value={sopType}
        onChange={(e) => setSopType(e.target.value)}
        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors cursor-pointer"
      >
        {SOP_TYPES.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  );
}
