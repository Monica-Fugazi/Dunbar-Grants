import React from 'react';
import {
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Play,
  Layers,
  ArrowRight,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { BotRecipe, BotRun, ExtractedGrant } from '../types';

interface RunModalProps {
  bot: BotRecipe | null;
  run: BotRun | null;
  isRunning: boolean;
  onClose: () => void;
  onViewInMatrix: () => void;
}

export const RunModal: React.FC<RunModalProps> = ({
  bot,
  run,
  isRunning,
  onClose,
  onViewInMatrix,
}) => {
  if (!bot && !run) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#1E293B] border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              {isRunning ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : run?.status === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-sky-400">{bot?.code || 'BOT-RUN'}</span>
                <span className={`px-2 py-0.2 rounded-full text-[10px] font-bold uppercase ${
                  isRunning ? 'bg-sky-400/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'
                }`}>
                  {isRunning ? 'Scraping Live' : 'Execution Completed'}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                {bot?.name || run?.botName || 'Web Scraper Robot'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* Execution Metrics */}
        {run && (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Extracted Items</span>
              <span className="text-sm font-bold text-white font-mono mt-0.5 block">
                {run.itemsExtracted} Records
              </span>
            </div>
            <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
              <span className="text-[10px] text-slate-500 block">New Opportunities</span>
              <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">
                +{run.newItems} Discovered
              </span>
            </div>
            <div className="p-3 rounded-md bg-[#0F172A] border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Execution Latency</span>
              <span className="text-sm font-bold text-sky-300 font-mono mt-0.5 block">
                {(run.durationMs / 1000).toFixed(2)}s
              </span>
            </div>
          </div>
        )}

        {/* Terminal Logs */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-400 flex items-center justify-between">
            <span>Robot Console Output</span>
            <span className="text-[10px] font-mono text-slate-500">Live Agent Stream</span>
          </div>
          <div className="bg-[#0F172A] p-3.5 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 max-h-48 overflow-y-auto space-y-1">
            {run?.logs && run.logs.length > 0 ? (
              run.logs.map((log, idx) => (
                <div key={idx} className="leading-tight text-slate-300">
                  {log}
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 text-sky-400">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Connecting to target portal and extracting DOM nodes...</span>
              </div>
            )}
          </div>
        </div>

        {/* Extracted Grants Preview List */}
        {run?.results && run.results.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Extracted Opportunities ({run.results.length})</span>
            </div>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {run.results.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#0F172A] border border-slate-800 rounded-md text-xs space-y-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-white line-clamp-1">{item.title}</div>
                    {item.fundingAmount && (
                      <span className="font-mono text-emerald-400 font-semibold shrink-0">
                        {item.fundingAmount}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                    <span className="text-sky-400">{item.funder}</span>
                    {item.deadline && <span>Due: {item.deadline}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md text-xs font-medium border border-slate-700 transition"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onViewInMatrix();
            }}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-md transition"
          >
            <span>View All in Extracted Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
