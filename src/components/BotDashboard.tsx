import React, { useState } from 'react';
import {
  Bot,
  Play,
  Pause,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Search,
  Filter,
  ArrowUpDown,
  History,
  Activity,
  Layers,
  Sparkles,
  UploadCloud
} from 'lucide-react';
import { BotRecipe, BotRun } from '../types';

interface BotDashboardProps {
  recipes: BotRecipe[];
  onRunBot: (recipe: BotRecipe) => void;
  onToggleStatus: (botId: string) => void;
  onDeleteBot: (botId: string) => void;
  onEditBot: (recipe: BotRecipe) => void;
  onCreateNewBot: () => void;
  onImportBots?: (bots: BotRecipe[]) => void;
  runningBotId: string | null;
}

export const BotDashboard: React.FC<BotDashboardProps> = ({
  recipes,
  onRunBot,
  onToggleStatus,
  onDeleteBot,
  onEditBot,
  onCreateNewBot,
  onImportBots,
  runningBotId,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'monitoring' | 'paused'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      
      const newBots = [];
      let skipped = 0;

      for (let i = 0; i < lines.length; i++) {
        if (i === 0 && (lines[i].toLowerCase().includes('url') || lines[i].toLowerCase().includes('site'))) {
           continue;
        }

        const parts = lines[i].split(',');
        let name = `Imported Site ${i}`;
        let url = '';

        if (parts.length >= 2) {
           name = parts[0].trim().replace(/^"|"$/g, '');
           url = parts[1].trim().replace(/^"|"$/g, '');
        } else {
           url = parts[0].trim().replace(/^"|"$/g, '');
           try {
             const urlObj = new URL(url);
             name = urlObj.hostname.replace('www.', '');
           } catch {
             name = url;
           }
        }

        if (url.startsWith('http')) {
           newBots.push({
             id: `bot-imported-${Date.now()}-${i}`,
             name: `${name} Monitor`,
             code: `IMP-${Math.floor(Math.random() * 10000)}`,
             description: `Auto-generated extraction bot for ${url}`,
             targetUrl: url,
             sourceOrganization: name,
             category: 'Custom',
             schedule: '12h',
             status: 'paused',
             aiExtractionPrompt: 'Extract active grant opportunities. Focus on titles, deadlines, funding amounts, and eligibility.',
             fields: [
               { name: 'title', type: 'text', description: 'Grant Title', required: true },
               { name: 'deadline', type: 'date', description: 'Submission Deadline', required: true },
               { name: 'fundingAmount', type: 'text', description: 'Funding Amount', required: false }
             ],
             lastRunAt: null,
             lastRunStatus: null,
             extractedCount: 0
           });
        } else {
          skipped++;
        }
      }

      if (newBots.length > 0) {
        if (onImportBots) {
          onImportBots(newBots);
        }
        alert(`Successfully imported ${newBots.length} grant sources!${skipped > 0 ? ` Skipped ${skipped} invalid rows.` : ''}`);
      } else {
        alert('No valid URLs found in the CSV.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to parse CSV file.');
    }
    
    if (event.target) {
      event.target.value = '';
    }
  };


  const filteredBots = recipes.filter(bot => {
    const matchesSearch = bot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bot.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bot.sourceOrganization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || bot.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || bot.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = ['all', 'Federal', 'Foundation', 'Research & Higher Ed', 'State & Regional', 'Small Business & Innovation', 'Corporate', 'Custom'];

  return (
    <div className="space-y-6">
      {/* Top Header & Metrics */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-sky-400" />
            <span>Autonomous Web Robots</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
              {recipes.length} Total
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Browse AI replacement engine: Pre-scheduled extraction bots, DOM scrapers, and grant monitors.
          </p>
        </div>

        <button
          id="dashboard-new-bot-btn"
          onClick={onCreateNewBot}
          className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-semibold shadow-md shadow-sky-500/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Build New Extraction Robot</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search robots by name, code, or portal..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <div className="flex items-center bg-[#0F172A] border border-slate-800 rounded-md p-1 text-xs">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-md transition ${
                statusFilter === 'all' ? 'bg-sky-500 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-2.5 py-1 rounded-md transition ${
                statusFilter === 'active' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('monitoring')}
              className={`px-2.5 py-1 rounded-md transition ${
                statusFilter === 'monitoring' ? 'bg-sky-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Monitoring
            </button>
            <button
              onClick={() => setStatusFilter('paused')}
              className={`px-2.5 py-1 rounded-md transition ${
                statusFilter === 'paused' ? 'bg-slate-700 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Paused
            </button>
          </div>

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
        </div>
      </div>

      {/* Bot Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBots.map((bot) => {
          const isRunning = runningBotId === bot.id;

          return (
            <div
              key={bot.id}
              id={`bot-card-${bot.id}`}
              className="bg-[#1E293B] border border-slate-800 hover:border-slate-700 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition group"
            >
              <div className="space-y-3">
                {/* Status & Code */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-sky-300 border border-slate-700">
                      {bot.code}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full font-medium bg-slate-800 text-slate-300">
                      {bot.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {bot.status === 'active' && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Active
                      </span>
                    )}
                    {bot.status === 'monitoring' && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
                        Monitoring
                      </span>
                    )}
                    {bot.status === 'paused' && (
                      <span className="text-[11px] font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                        Paused
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition line-clamp-1">
                    {bot.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {bot.description}
                  </p>
                </div>

                {/* Target Source URL */}
                <div className="text-[11px] bg-[#0F172A] p-2 rounded-md border border-slate-800 text-slate-400 flex items-center justify-between">
                  <span className="truncate pr-2 font-mono">{bot.targetUrl}</span>
                  <a
                    href={bot.targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:text-sky-300 shrink-0"
                    title="Open target portal"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Extraction Metric pills */}
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2 rounded-md bg-[#0F172A] border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Cadence</span>
                    <span className="font-semibold text-slate-300 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-sky-400" />
                      Every {bot.schedule}
                    </span>
                  </div>
                  <div className="p-2 rounded-md bg-[#0F172A] border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Extracted Items</span>
                    <span className="font-semibold text-slate-300 flex items-center gap-1 mt-0.5">
                      <Activity className="w-3 h-3 text-emerald-400" />
                      {bot.extractedCount} Records
                    </span>
                  </div>
                </div>
              </div>

              {/* Bot Action Buttons */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  id={`btn-run-bot-${bot.id}`}
                  onClick={() => onRunBot(bot)}
                  disabled={isRunning}
                  className={`flex-1 py-1.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    isRunning
                      ? 'bg-indigo-700 text-white cursor-not-allowed opacity-75'
                      : 'bg-sky-500 hover:bg-sky-400 text-white shadow-sm'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Extracting...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Run Bot</span>
                    </>
                  )}
                </button>

                <button
                  id={`btn-toggle-bot-${bot.id}`}
                  onClick={() => onToggleStatus(bot.id)}
                  className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
                  title={bot.status === 'paused' ? 'Resume Robot' : 'Pause Robot'}
                >
                  {bot.status === 'paused' ? (
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 text-amber-400" />
                  )}
                </button>

                <button
                  id={`btn-edit-bot-${bot.id}`}
                  onClick={() => onEditBot(bot)}
                  className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
                  title="Configure Robot in Studio"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>

                <button
                  id={`btn-delete-bot-${bot.id}`}
                  onClick={() => onDeleteBot(bot.id)}
                  className="p-1.5 rounded-md bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-800 transition"
                  title="Delete Robot"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBots.length === 0 && (
        <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-3">
          <Bot className="w-10 h-10 mx-auto text-slate-600" />
          <div className="text-sm font-semibold text-slate-300">No robots found matching filters</div>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search terms or create a new automated robot from the Dunbar Recipe Book.
          </p>
          <button
            onClick={onCreateNewBot}
            className="px-4 py-2 rounded-md bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Robot</span>
          </button>
        </div>
      )}
    </div>
  );
};
