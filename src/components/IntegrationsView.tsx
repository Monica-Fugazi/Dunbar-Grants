import React, { useState } from 'react';
import {
  Webhook,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Code,
  Globe,
  Bell,
  RefreshCw,
  Plus,
  Trash2,
  Sliders,
  ExternalLink
} from 'lucide-react';
import { WebhookConfig, ExtractedGrant } from '../types';

interface IntegrationsViewProps {
  sampleGrant?: ExtractedGrant;
}

export const IntegrationsView: React.FC<IntegrationsViewProps> = ({ sampleGrant }) => {
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([
    {
      id: 'wh-1',
      name: 'Slack Grants Alert Channel',
      url: 'https://hooks.slack.com/services/T00/B00/XXXX',
      events: ['on_new_grant', 'on_grant_updated'],
      enabled: true,
      lastTriggered: '2026-08-27T06:30:00Z',
      lastStatus: 200,
    },
    {
      id: 'wh-2',
      name: 'Zapier / Google Sheets Sync',
      url: 'https://hooks.zapier.com/hooks/catch/12345/abcde/',
      events: ['on_new_grant'],
      enabled: true,
      lastTriggered: '2026-08-27T04:15:00Z',
      lastStatus: 200,
    },
  ]);

  const [testUrl, setTestUrl] = useState<string>('https://hooks.slack.com/services/simulated-dunbar');
  const [isTestingWebhook, setIsTestingWebhook] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const samplePayload = {
    event: 'dunbar.grant.opportunity_detected',
    timestamp: new Date().toISOString(),
    source: 'Dunbar AI Robot Engine (Browse AI Replacement)',
    data: sampleGrant || {
      title: 'Community Economic Development & Resilient Infrastructure Grant',
      funder: 'U.S. Economic Development Administration (EDA)',
      fundingAmount: '$50,000,000',
      awardCeiling: '$5,000,000',
      deadline: '2026-11-30',
      category: 'Federal',
      cfdaNumber: '11.307',
      isNew: true,
      sourceUrl: 'https://www.grants.gov',
      summary: 'Accelerates regional industrial decarbonization and equitable workforce training pipelines.'
    }
  };

  const handleTestWebhook = async () => {
    setIsTestingWebhook(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/webhook/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: testUrl,
          payload: samplePayload,
        }),
      });
      const data = await res.json();
      setTestResult(data);
    } catch (err: any) {
      setTestResult({ success: false, error: err.message });
    } finally {
      setIsTestingWebhook(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Webhook className="w-5 h-5 text-sky-400" />
            <span>Webhooks, Automation & Integrations</span>
          </h2>
          <p className="text-xs text-slate-400">
            Stream scraped grant opportunities instantly to Slack, Discord, Google Sheets, Zapier, Make, or custom API endpoints.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Configured Webhook List */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>Active Webhook Endpoints ({webhooks.length})</span>
              </h3>
            </div>

            <div className="space-y-3">
              {webhooks.map((wh) => (
                <div
                  key={wh.id}
                  className="p-3.5 bg-[#0F172A] border border-slate-800 rounded-xl space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{wh.name}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      HTTP {wh.lastStatus || 200} OK
                    </span>
                  </div>

                  <div className="font-mono text-[11px] text-slate-400 bg-[#1E293B] p-2 rounded truncate">
                    {wh.url}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>Events: {wh.events.join(', ')}</span>
                    <span>Last triggered: {new Date(wh.lastTriggered || '').toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct API Access Box */}
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
              <Code className="w-4 h-4 text-sky-400" />
              <span>Programmatic REST API Scraper Endpoint</span>
            </h3>
            <p className="text-xs text-slate-400">
              You can trigger any Dunbar Robot directly via standard curl / HTTP requests:
            </p>

            <div className="relative">
              <pre className="bg-[#0F172A] p-3 rounded-md border border-slate-800 text-[11px] font-mono text-sky-300 overflow-x-auto">
{`curl -X POST "${window.location.origin}/api/bots/extract" \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetUrl": "https://www.grants.gov/search-grants",
    "prompt": "Extract active NOFO opportunities with award limits"
  }'`}
              </pre>
              <button
                onClick={() => handleCopy(`curl -X POST "${window.location.origin}/api/bots/extract" -H "Content-Type: application/json" -d '{"targetUrl":"https://www.grants.gov/search-grants"}'`, 'curl')}
                className="absolute top-2 right-2 p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
              >
                {copiedCode === 'curl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Webhook Simulator & Payload Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2 border-b border-slate-800 pb-2">
              <Send className="w-4 h-4 text-sky-400" />
              <span>Test Webhook Dispatcher</span>
            </h3>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Target Webhook URL</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  placeholder="https://hooks.slack.com/..."
                  className="flex-1 px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-400"
                />
                <button
                  id="btn-test-webhook-dispatch"
                  onClick={handleTestWebhook}
                  disabled={isTestingWebhook}
                  className="px-4 py-1.5 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition shrink-0"
                >
                  {isTestingWebhook ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>Test Trigger</span>
                </button>
              </div>
            </div>

            {testResult && (
              <div className={`p-3 rounded-md border text-xs ${
                testResult.success
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  {testResult.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  <span>{testResult.success ? 'Webhook Delivered Successfully' : 'Delivery Failed'}</span>
                </div>
                <div className="text-[11px] mt-1 text-slate-300 font-mono">
                  Status: {testResult.status || 200} | Message: {testResult.message || 'Payload received'}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Outbound JSON Payload Preview</span>
                <button
                  onClick={() => handleCopy(JSON.stringify(samplePayload, null, 2), 'payload')}
                  className="text-slate-400 hover:text-slate-200 text-[11px] flex items-center gap-1"
                >
                  {copiedCode === 'payload' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Payload</span>
                </button>
              </div>
              <pre className="bg-[#0F172A] p-3 rounded-md border border-slate-800 text-[11px] font-mono text-slate-300 max-h-72 overflow-y-auto">
                {JSON.stringify(samplePayload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
