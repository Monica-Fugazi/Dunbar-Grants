import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  ExternalLink,
  Calendar,
  DollarSign,
  Building,
  Tag,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  FileCode,
  ShieldCheck,
  Layers
} from 'lucide-react';
import { ExtractedGrant } from '../types';

interface GrantMatrixProps {
  grants: ExtractedGrant[];
  onSelectGrantForMatching?: (grant: ExtractedGrant) => void;
}

export const GrantMatrix: React.FC<GrantMatrixProps> = ({
  grants,
  onSelectGrantForMatching,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [changeOnlyFilter, setChangeOnlyFilter] = useState<boolean>(false);
  const [selectedGrant, setSelectedGrant] = useState<ExtractedGrant | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const categories = ['all', 'Federal', 'Foundation', 'Research & Higher Ed', 'State & Regional', 'Small Business & Innovation', 'Corporate'];

  const filteredGrants = grants.filter(g => {
    const matchesSearch = g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.funder.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (g.summary && g.summary.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (g.cfdaNumber && g.cfdaNumber.includes(searchTerm));
    const matchesCategory = categoryFilter === 'all' || g.category === categoryFilter;
    const matchesChange = !changeOnlyFilter || g.isNew || g.hasChanged;
    return matchesSearch && matchesCategory && matchesChange;
  });

  const handleExportCsv = () => {
    if (filteredGrants.length === 0) return;
    const headers = ['Title', 'Funder', 'Funding Amount', 'Deadline', 'Category', 'CFDA', 'Match Requirement', 'Source URL', 'Extracted At', 'Summary'];
    const rows = filteredGrants.map(g => [
      `"${g.title.replace(/"/g, '""')}"`,
      `"${g.funder.replace(/"/g, '""')}"`,
      `"${g.fundingAmount || ''}"`,
      `"${g.deadline || ''}"`,
      `"${g.category}"`,
      `"${g.cfdaNumber || ''}"`,
      `"${g.matchRequirement || ''}"`,
      `"${g.sourceUrl}"`,
      `"${g.extractedAt}"`,
      `"${(g.summary || '').replace(/"/g, '""')}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Dunbar_Extracted_Grants_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(filteredGrants, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Dunbar_Extracted_Grants_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = (grant: ExtractedGrant) => {
    navigator.clipboard.writeText(grant.sourceUrl);
    setCopiedId(grant.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" />
            <span>Extracted Grant Matrix & Change Diffs</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
              {filteredGrants.length} Opportunities
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time extracted grants database from all active robots and Dunbar recipes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-export-csv"
            onClick={handleExportCsv}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>

          <button
            id="btn-export-json"
            onClick={handleExportJson}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
          >
            <FileCode className="w-4 h-4 text-sky-400" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, agency, CFDA, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#0F172A] border border-slate-800 text-slate-300 rounded-md px-3 py-1.5 text-xs focus:outline-none focus:border-sky-400"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <button
            onClick={() => setChangeOnlyFilter(!changeOnlyFilter)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition ${
              changeOnlyFilter
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-[#0F172A] text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            ⚡ New & Changed Only
          </button>

          <div className="flex items-center bg-[#0F172A] border border-slate-800 rounded-md p-0.5 text-xs ml-auto">
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 rounded transition ${
                viewMode === 'table' ? 'bg-sky-500 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-2.5 py-1 rounded transition ${
                viewMode === 'cards' ? 'bg-sky-500 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Cards
            </button>
          </div>
        </div>
      </div>

      {/* Grants Table View */}
      {viewMode === 'table' ? (
        <div className="bg-[#1E293B] border border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0F172A] text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-widest text-[10px]">
                <tr>
                  <th className="py-3 px-4">Opportunity & Agency</th>
                  <th className="py-3 px-3">Funding Pool</th>
                  <th className="py-3 px-3">Deadline</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Changes / Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredGrants.map((grant) => (
                  <tr
                    key={grant.id}
                    className="hover:bg-slate-850 transition cursor-pointer"
                    onClick={() => setSelectedGrant(grant)}
                  >
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="font-bold text-white line-clamp-1 hover:text-sky-300 transition">
                        {grant.title}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                        <span className="text-sky-400 truncate">{grant.funder}</span>
                        {grant.cfdaNumber && (
                          <span className="font-mono text-[10px] bg-slate-800 px-1 rounded text-slate-400">
                            ALN {grant.cfdaNumber}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 font-semibold text-emerald-400 font-mono">
                      {grant.fundingAmount || grant.awardCeiling || '—'}
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="flex items-center gap-1 font-medium text-slate-300">
                        <Calendar className="w-3 h-3 text-amber-400" />
                        {grant.deadline || 'Rolling'}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                        {grant.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      {grant.isNew && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          NEW
                        </span>
                      )}
                      {grant.hasChanged && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          CHANGED ({grant.changes?.length || 1})
                        </span>
                      )}
                      {!grant.isNew && !grant.hasChanged && (
                        <span className="text-[10px] text-slate-500">Monitored</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGrant(grant);
                        }}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[11px] font-medium border border-slate-700 transition"
                      >
                        Inspect
                      </button>
                      <a
                        href={grant.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 text-slate-400 hover:text-sky-400 inline-block align-middle transition"
                        title="Open Source Link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Cards View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGrants.map((grant) => (
            <div
              key={grant.id}
              onClick={() => setSelectedGrant(grant)}
              className="p-5 bg-[#1E293B] border border-slate-800 hover:border-slate-700 rounded-xl space-y-3 cursor-pointer transition shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
                  {grant.category}
                </span>
                {grant.isNew && (
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    NEW
                  </span>
                )}
                {grant.hasChanged && (
                  <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
                    CHANGED
                  </span>
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-white line-clamp-2 hover:text-sky-300 transition">
                  {grant.title}
                </h4>
                <div className="text-xs text-sky-400 mt-1 font-medium">{grant.funder}</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-[#0F172A] p-2.5 rounded-md border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-500 block">Funding</span>
                  <span className="font-semibold text-emerald-400 font-mono">
                    {grant.fundingAmount || grant.awardCeiling || 'Varies'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Deadline</span>
                  <span className="font-semibold text-slate-300">
                    {grant.deadline || 'Rolling'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {grant.summary}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Grant Detail Inspection Modal */}
      {selectedGrant && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1E293B] border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-400/20 text-sky-300 border border-sky-400/30">
                    {selectedGrant.category}
                  </span>
                  {selectedGrant.cfdaNumber && (
                    <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      ALN {selectedGrant.cfdaNumber}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{selectedGrant.title}</h3>
                <div className="text-xs text-sky-400 font-medium">{selectedGrant.funder}</div>
              </div>

              <button
                onClick={() => setSelectedGrant(null)}
                className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            {/* Change Diffs Box if Changed */}
            {selectedGrant.changes && selectedGrant.changes.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>Recent Field Changes Detected by Scraper Robot:</span>
                </div>
                {selectedGrant.changes.map((ch, idx) => (
                  <div key={idx} className="text-xs text-slate-300 font-mono">
                    <span className="text-amber-400">{ch.field}:</span>{' '}
                    <span className="line-through text-slate-500">{ch.oldValue}</span> →{' '}
                    <span className="text-emerald-400 font-bold">{ch.newValue}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Total Program Pool</span>
                <span className="font-bold text-emerald-400 text-sm mt-0.5 block font-mono">
                  {selectedGrant.fundingAmount || 'Unspecified'}
                </span>
              </div>
              <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Award Range</span>
                <span className="font-semibold text-slate-300 mt-0.5 block">
                  {selectedGrant.awardFloor || '$0'} - {selectedGrant.awardCeiling || 'Ceiling not fixed'}
                </span>
              </div>
              <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Cutoff Deadline</span>
                <span className="font-semibold text-amber-300 mt-0.5 block">
                  {selectedGrant.deadline || 'Rolling basis'}
                </span>
              </div>
            </div>

            {selectedGrant.matchRequirement && (
              <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800 text-xs">
                <span className="font-bold text-slate-400">Match / Cost Share: </span>
                <span className="text-slate-200">{selectedGrant.matchRequirement}</span>
              </div>
            )}

            {selectedGrant.eligibility && (
              <div className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-300">Eligible Entities</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedGrant.eligibility.map((e, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1 text-xs">
              <span className="font-semibold text-slate-300">Executive Summary & Purpose</span>
              <p className="text-slate-300 bg-[#0F172A] p-3 rounded-md border border-slate-800 leading-relaxed text-xs">
                {selectedGrant.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <div className="text-[11px] text-slate-500">
                Scraped by: <span className="text-slate-400 font-medium">{selectedGrant.botName}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyLink(selectedGrant)}
                  className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
                >
                  {copiedId === selectedGrant.id ? 'Copied URL!' : 'Copy Portal URL'}
                </button>

                <a
                  href={selectedGrant.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-md bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition"
                >
                  <span>Open Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
