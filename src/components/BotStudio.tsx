import React, { useState } from 'react';
import {
  Sliders,
  Sparkles,
  Play,
  Save,
  Plus,
  Trash2,
  Globe,
  Clock,
  Layers,
  Code,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Eye,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { BotRecipe, ExtractionField, ExtractedGrant } from '../types';

interface BotStudioProps {
  initialRecipe?: Partial<BotRecipe> | null;
  onSaveBot: (recipe: BotRecipe) => void;
  onCancel: () => void;
}

export const BotStudio: React.FC<BotStudioProps> = ({
  initialRecipe,
  onSaveBot,
  onCancel,
}) => {
  // Bot Form State
  const [name, setName] = useState<string>(initialRecipe?.name || 'New Grant Scraper Robot');
  const [code, setCode] = useState<string>(initialRecipe?.code || `DGB-BOT-${Math.floor(100 + Math.random() * 900)}`);
  const [description, setDescription] = useState<string>(initialRecipe?.description || 'Custom autonomous web scraping robot for grant opportunities');
  const [category, setCategory] = useState<any>(initialRecipe?.category || 'Federal');
  const [sourceOrganization, setSourceOrganization] = useState<string>(initialRecipe?.sourceOrganization || 'Target Grant Portal');
  const [targetUrl, setTargetUrl] = useState<string>(initialRecipe?.targetUrl || 'https://www.grants.gov/search-grants');
  const [schedule, setSchedule] = useState<any>(initialRecipe?.schedule || '6h');
  const [paginationType, setPaginationType] = useState<any>(initialRecipe?.paginationType || 'scroll');
  const [aiExtractionPrompt, setAiExtractionPrompt] = useState<string>(
    initialRecipe?.aiExtractionPrompt || 'Extract all active grant funding opportunities, deadlines, total funding amounts, and eligibility requirements.'
  );

  const [changeDetectionEnabled, setChangeDetectionEnabled] = useState<boolean>(
    initialRecipe?.changeDetection?.enabled ?? true
  );

  const [fields, setFields] = useState<ExtractionField[]>(
    initialRecipe?.fields || [
      { id: 'f1', name: 'Grant Title', key: 'title', type: 'text', description: 'Opportunity title', required: true, sampleValue: 'Clean Energy Innovation Grant' },
      { id: 'f2', name: 'Funding Agency', key: 'funder', type: 'text', description: 'Granting agency', required: true, sampleValue: 'U.S. Department of Energy' },
      { id: 'f3', name: 'Funding Amount', key: 'fundingAmount', type: 'currency', description: 'Total funding or award pool', required: false, sampleValue: '$10,000,000' },
      { id: 'f4', name: 'Application Deadline', key: 'deadline', type: 'date', description: 'Submission due date', required: true, sampleValue: '2026-11-30' },
      { id: 'f5', name: 'Eligibility Criteria', key: 'eligibility', type: 'array', description: 'Entity eligibility', required: false, sampleValue: 'Nonprofits, Universities' },
    ]
  );

  // AI Prompt Generator
  const [aiPromptInput, setAiPromptInput] = useState<string>('');
  const [isGeneratingWithAi, setIsGeneratingWithAi] = useState<boolean>(false);

  // Live Test Scraper State
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<any[] | null>(null);
  const [testLogs, setTestLogs] = useState<string[]>([]);
  const [testError, setTestError] = useState<string | null>(null);

  // Handle AI Auto-generation of Bot Recipe
  const handleGenerateRecipeWithAi = async () => {
    if (!aiPromptInput.trim() && !targetUrl.trim()) return;
    setIsGeneratingWithAi(true);
    try {
      const res = await fetch('/api/gemini/generate-bot-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: aiPromptInput || `Scrape grant opportunities from ${targetUrl}`,
          targetUrl: targetUrl,
          category: category,
        }),
      });

      const data = await res.json();
      if (data.success && data.recipe) {
        const r = data.recipe;
        if (r.name) setName(r.name);
        if (r.code) setCode(r.code);
        if (r.description) setDescription(r.description);
        if (r.category) setCategory(r.category);
        if (r.sourceOrganization) setSourceOrganization(r.sourceOrganization);
        if (r.targetUrl) setTargetUrl(r.targetUrl);
        if (r.schedule) setSchedule(r.schedule);
        if (r.aiExtractionPrompt) setAiExtractionPrompt(r.aiExtractionPrompt);
        if (r.fields && Array.isArray(r.fields)) {
          setFields(r.fields.map((f: any, idx: number) => ({
            id: `f-${idx}-${Date.now()}`,
            name: f.name || f.key,
            key: f.key || `field_${idx}`,
            type: f.type || 'text',
            description: f.description || '',
            selector: f.selector || '',
            required: Boolean(f.required),
            sampleValue: f.sampleValue || '',
          })));
        }
      }
    } catch (err: any) {
      console.error('AI Generation error:', err);
    } finally {
      setIsGeneratingWithAi(false);
    }
  };

  // Run Live Sandbox Test
  const handleRunTest = async () => {
    setIsTesting(true);
    setTestError(null);
    setTestResults(null);
    setTestLogs([]);

    try {
      const res = await fetch('/api/bots/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUrl,
          prompt: aiExtractionPrompt,
          fields,
          botName: name,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Test extraction failed');
      }

      setTestResults(data.items || []);
      setTestLogs(data.logs || []);
    } catch (err: any) {
      console.error('Test Scraper error:', err);
      setTestError(err.message || 'Scraper test failed');
    } finally {
      setIsTesting(false);
    }
  };

  const handleAddField = () => {
    const newField: ExtractionField = {
      id: `f-${Date.now()}`,
      name: 'New Attribute',
      key: `custom_${fields.length + 1}`,
      type: 'text',
      description: 'Custom extracted field',
      required: false,
      sampleValue: '',
    };
    setFields([...fields, newField]);
  };

  const handleRemoveField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  const handleSave = () => {
    const newBot: BotRecipe = {
      id: initialRecipe?.id || `bot-${Date.now()}`,
      name,
      code,
      description,
      category,
      sourceOrganization,
      targetUrl,
      schedule,
      status: 'active',
      fields,
      aiExtractionPrompt,
      changeDetection: {
        enabled: changeDetectionEnabled,
        notifyOnNew: true,
        notifyOnFieldChange: true,
        watchedFields: ['deadline', 'fundingAmount', 'awardCeiling'],
      },
      paginationType,
      extractedCount: initialRecipe?.extractedCount || 0,
      tags: ['Custom Bot', category],
    };

    onSaveBot(newBot);
  };

  return (
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Robot Studio Sandbox
            </span>
            <span className="text-xs text-slate-400 font-mono">{code}</span>
          </div>
          <h2 className="text-xl font-bold text-white mt-1">
            {initialRecipe?.id ? 'Configure Robot Scraper' : 'Build Custom Extraction Robot'}
          </h2>
          <p className="text-xs text-slate-400">
            Define extraction schema, target portal endpoints, and automated monitoring triggers without code.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium border border-slate-700 transition"
          >
            Cancel
          </button>
          <button
            id="studio-save-bot-btn"
            onClick={handleSave}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-sky-500/20 transition"
          >
            <Save className="w-4 h-4" />
            <span>Save & Deploy Robot</span>
          </button>
        </div>
      </div>

      {/* AI Bot Architect Box */}
      <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-indigo-950/60 border border-sky-400/30 rounded-xl p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-bold text-white uppercase tracking-widest">
            AI Robot Prompt Architect
          </h3>
        </div>
        <p className="text-xs text-slate-300">
          Describe the website or grant portal you wish to scrape, and Gemini will synthesize the schema, selectors, and monitoring cadence automatically.
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="e.g. 'Build a scraper for California Climate and Forestry Grants with award sizes and deadlines'..."
            value={aiPromptInput}
            onChange={(e) => setAiPromptInput(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-md bg-[#0F172A] border border-slate-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-400"
          />
          <button
            id="btn-generate-ai-recipe"
            onClick={handleGenerateRecipeWithAi}
            disabled={isGeneratingWithAi}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition shrink-0"
          >
            {isGeneratingWithAi ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Synthesizing Bot...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Generate Schema</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Two Column Layout: Configuration & Live Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Robot Configuration Form */}
        <div className="lg:col-span-6 space-y-5">
          {/* General Parameters */}
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2 border-b border-slate-800 pb-2">
              <Globe className="w-4 h-4 text-sky-400" />
              <span>Target Portal & Parameters</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Robot Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Robot Code</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Target Portal URL</label>
              <input
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://example.gov/grants"
                className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                >
                  <option value="Federal">Federal</option>
                  <option value="Foundation">Foundation</option>
                  <option value="Research & Higher Ed">Research & Higher Ed</option>
                  <option value="State & Regional">State & Regional</option>
                  <option value="Small Business & Innovation">Small Business & Innovation</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Monitoring Cadence</label>
                <select
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                >
                  <option value="15m">Every 15 Minutes</option>
                  <option value="1h">Every 1 Hour</option>
                  <option value="6h">Every 6 Hours</option>
                  <option value="12h">Every 12 Hours</option>
                  <option value="24h">Every 24 Hours</option>
                  <option value="weekly">Weekly</option>
                  <option value="manual">Manual Only</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Pagination</label>
                <select
                  value={paginationType}
                  onChange={(e) => setPaginationType(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                >
                  <option value="scroll">Infinite Scroll</option>
                  <option value="next-button">Next Button Click</option>
                  <option value="page-numbers">Page Numbers</option>
                  <option value="none">Single Page</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">AI Extraction Directive</label>
              <textarea
                rows={2}
                value={aiExtractionPrompt}
                onChange={(e) => setAiExtractionPrompt(e.target.value)}
                className="w-full p-2.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400 font-mono text-[11px]"
              />
            </div>
          </div>

          {/* Schema Fields Builder */}
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Extracted Fields Schema ({fields.length})</span>
              </h3>
              <button
                onClick={handleAddField}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-semibold rounded-md flex items-center gap-1 border border-slate-700 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Field</span>
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {fields.map((field, idx) => (
                <div
                  key={field.id}
                  className="p-3 bg-[#0F172A] border border-slate-800 rounded-md space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Field Label (e.g. Grant Title)"
                        value={field.name}
                        onChange={(e) => {
                          const updated = [...fields];
                          updated[idx].name = e.target.value;
                          setFields(updated);
                        }}
                        className="px-2 py-1 rounded bg-[#1E293B] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                      />
                      <input
                        type="text"
                        placeholder="JSON Key (e.g. title)"
                        value={field.key}
                        onChange={(e) => {
                          const updated = [...fields];
                          updated[idx].key = e.target.value;
                          setFields(updated);
                        }}
                        className="px-2 py-1 rounded bg-[#1E293B] border border-slate-800 text-xs font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                      />
                      <select
                        value={field.type}
                        onChange={(e) => {
                          const updated = [...fields];
                          updated[idx].type = e.target.value as any;
                          setFields(updated);
                        }}
                        className="px-2 py-1 rounded bg-[#1E293B] border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-sky-400"
                      >
                        <option value="text">Text</option>
                        <option value="currency">Currency / Amount</option>
                        <option value="date">Date</option>
                        <option value="url">URL Link</option>
                        <option value="array">List / Tags</option>
                        <option value="number">Number</option>
                      </select>
                    </div>

                    <button
                      onClick={() => handleRemoveField(field.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 hover:bg-[#1E293B] rounded transition"
                      title="Remove field"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Testing Sandbox */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-4 sticky top-24 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Play className="w-4 h-4 text-emerald-400" />
                  <span>Live Extraction Sandbox</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Simulate DOM fetch, AI extraction, and test against target URL.
                </p>
              </div>

              <button
                id="btn-run-live-test"
                onClick={handleRunTest}
                disabled={isTesting}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition"
              >
                {isTesting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing Scraper...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Test Extract</span>
                  </>
                )}
              </button>
            </div>

            {testError && (
              <div className="p-3 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{testError}</span>
              </div>
            )}

            {/* Live Terminal Logs */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-between">
                <span>Execution Logs</span>
                <span className="text-[10px] font-mono text-slate-500">Live Agent Feed</span>
              </div>
              <div className="bg-[#0F172A] p-3 rounded-md border border-slate-800 font-mono text-[11px] text-slate-300 h-32 overflow-y-auto space-y-1">
                {testLogs.length === 0 ? (
                  <span className="text-slate-600 italic">Click "Run Test Extract" to initialize scraper session...</span>
                ) : (
                  testLogs.map((log, lIdx) => (
                    <div key={lIdx} className="leading-tight">{log}</div>
                  ))
                )}
              </div>
            </div>

            {/* Test Extracted Data Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Extracted Records Preview</span>
                {testResults && (
                  <span className="text-[10px] text-emerald-400 font-medium">
                    {testResults.length} Opportunities Extracted
                  </span>
                )}
              </div>

              {testResults ? (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {testResults.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#0F172A] border border-slate-800 rounded-md text-xs space-y-1.5"
                    >
                      <div className="font-bold text-white">{item.title}</div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                        <span className="text-sky-400">{item.funder}</span>
                        {item.fundingAmount && (
                          <span className="text-emerald-400 font-semibold">{item.fundingAmount}</span>
                        )}
                        {item.deadline && (
                          <span className="text-amber-400">Due: {item.deadline}</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{item.summary}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 text-xs bg-[#0F172A]/50 rounded-md border border-slate-800/80">
                  Ready to test. Live extracted records will be displayed here in structured format.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
