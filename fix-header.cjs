const fs = require('fs');
let code = fs.readFileSync('src/components/Header.tsx', 'utf8');
code = code.replace(
  "import { Bot, BookOpen, Search, Sparkles, Sliders, Webhook, Play, Bell, UploadCloud, CheckCircle2, RefreshCw } from 'lucide-react';",
  "import { Bot, BookOpen, Search, Sparkles, Sliders, Webhook, Play, Bell, UploadCloud, CheckCircle2, RefreshCw, Wifi, Clock } from 'lucide-react';"
);

const oldDiv = `<div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-slate-400">Active Bots:</span>
                <span className="font-semibold text-slate-200">{activeBotCount} / {recipes.length}</span>
              </div>`;

const newDiv = `<div className="bg-slate-800/80 border border-slate-700/60 rounded-md px-3 py-1.5 flex items-center gap-2">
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
              </div>`;

code = code.replace(oldDiv, newDiv);
fs.writeFileSync('src/components/Header.tsx', code, 'utf8');
