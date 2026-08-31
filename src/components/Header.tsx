import React from 'react';
import { Bot, BookOpen, Search, Sparkles, Sliders, Webhook, Play, Bell, UploadCloud, CheckCircle2, RefreshCw, Wifi, Clock } from 'lucide-react';
import { BotRecipe, ExtractedGrant, MonitorAlert } from '../types';

interface HeaderProps {
  activeTab: 'recipe-book' | 'bots' | 'studio' | 'grants' | 'matcher' | 'integrations';
  setActiveTab: (tab: 'recipe-book' | 'bots' | 'studio' | 'grants' | 'matcher' | 'integrations') => void;
  recipes: BotRecipe[];
  grants: ExtractedGrant[];
  alerts: MonitorAlert[];
  onOpenAlerts: () => void;
  onOpenUpload: () => void;
  onRunAll: () => void;
  isRunningAll: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  recipes,
  grants,
  alerts,
  onOpenAlerts,
  onOpenUpload,
  onRunAll,
  isRunningAll,
}) => {
  const activeBotCount = recipes.filter(r => r.status === 'active' || r.status === 'monitoring').length;
  const unreadAlerts = alerts.filter(a => !a.read).length;
  const newGrantsCount = grants.filter(g => g.isNew).length;

  return (
    <header className="bg-[#0F172A]/80 backdrop-blur-md text-slate-100 border-b border-slate-800 sticky top-0 z-40 shadow-sm">
      {/* Top Banner with Stats & Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/30 text-white">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Dunbar Grant Engine
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold bg-sky-400/20 text-sky-300 border border-sky-400/30 rounded-full">
                  Browse AI Alternative
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Automated Web Scraping, Grant Monitoring & Recipe Playbook
              </p>
            </div>
          </div>

          {/* Quick Metrics & Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 text-xs">
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-slate-400">Connectivity:</span>
                <span className="font-semibold text-emerald-400">Online</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-slate-400">Last Sync:</span>
                <span className="font-semibold text-slate-200">Just now</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-slate-400">Active Bots:</span>
                <span className="font-semibold text-slate-200">{activeBotCount} / {recipes.length}</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
                <span className="text-slate-400">Tracked Grants:</span>
                <span className="font-semibold text-slate-200">{grants.length}</span>
                {newGrantsCount > 0 && (
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.2 rounded font-bold">
                    +{newGrantsCount} new
                  </span>
                )}
              </div>
            </div>

            <button
              id="upload-pdf-header-btn"
              onClick={onOpenUpload}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="Upload Dunbar Grant Recipe Book PDF"
            >
              <UploadCloud className="w-4 h-4 text-sky-400" />
              <span className="hidden sm:inline">Load Dunbar PDF</span>
            </button>

            <button
              id="run-all-bots-btn"
              onClick={onRunAll}
              disabled={isRunningAll}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-md text-white transition ${
                isRunningAll
                  ? 'bg-slate-700 cursor-not-allowed opacity-75'
                  : 'bg-sky-500 hover:bg-sky-400 shadow-md shadow-sky-500/20'
              }`}
            >
              {isRunningAll ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              <span>{isRunningAll ? 'Scraping All...' : 'Run All Bots'}</span>
            </button>

            <button
              id="alerts-bell-btn"
              onClick={onOpenAlerts}
              className="relative p-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="View Change Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                  {unreadAlerts}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto py-2 scrollbar-none">
          <button
            id="tab-recipe-book"
            onClick={() => setActiveTab('recipe-book')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'recipe-book'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>Dunbar Recipe Book & PDF</span>
          </button>

          <button
            id="tab-bots"
            onClick={() => setActiveTab('bots')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'bots'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Bot className="w-4 h-4 text-emerald-400" />
            <span>Robot Extractors ({recipes.length})</span>
          </button>

          <button
            id="tab-studio"
            onClick={() => setActiveTab('studio')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'studio'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>Bot Studio & Live Scraper</span>
          </button>

          <button
            id="tab-grants"
            onClick={() => setActiveTab('grants')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'grants'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Search className="w-4 h-4 text-sky-400" />
            <span>Extracted Grants ({grants.length})</span>
          </button>

          <button
            id="tab-matcher"
            onClick={() => setActiveTab('matcher')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'matcher'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>AI Grant Matcher</span>
          </button>

          <button
            id="tab-integrations"
            onClick={() => setActiveTab('integrations')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition ${
              activeTab === 'integrations'
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Webhook className="w-4 h-4 text-sky-400" />
            <span>Webhooks & Exports</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
