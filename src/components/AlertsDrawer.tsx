import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, Clock, Trash2, ExternalLink } from 'lucide-react';
import { MonitorAlert } from '../types';

interface AlertsDrawerProps {
  alerts: MonitorAlert[];
  isOpen: boolean;
  onClose: () => void;
  onMarkAllRead: () => void;
  onClearAlerts: () => void;
}

export const AlertsDrawer: React.FC<AlertsDrawerProps> = ({
  alerts,
  isOpen,
  onClose,
  onMarkAllRead,
  onClearAlerts,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="bg-[#1E293B] border-l border-slate-800 w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-rose-500/20 text-rose-300 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Change Alerts & Monitors</h3>
              <span className="text-[11px] text-slate-400">
                {alerts.filter(a => !a.read).length} unread updates
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {alerts.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-xs">
              No change alerts detected yet. Robots monitor active grant targets on schedule.
            </div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3.5 rounded-xl border text-xs space-y-2 transition ${
                  alert.read
                    ? 'bg-[#0F172A]/60 border-slate-800/80 text-slate-400'
                    : 'bg-[#0F172A] border-sky-400/40 text-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-white line-clamp-1">{alert.title}</span>
                  <span className="text-[10px] text-slate-500 shrink-0 font-mono">
                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">
                  {alert.message}
                </p>

                {alert.oldValue && alert.newValue && (
                  <div className="p-2 rounded bg-[#1E293B] border border-slate-800 text-[11px] font-mono text-slate-300">
                    <span className="line-through text-slate-500">{alert.oldValue}</span> →{' '}
                    <span className="text-emerald-400 font-bold">{alert.newValue}</span>
                  </div>
                )}

                <div className="text-[10px] text-sky-400 font-medium pt-1">
                  Robot: {alert.botName}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={onMarkAllRead}
            className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition"
          >
            Mark All as Read
          </button>
          <button
            onClick={onClearAlerts}
            className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 text-xs font-medium border border-slate-700 hover:border-rose-800 transition"
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};
