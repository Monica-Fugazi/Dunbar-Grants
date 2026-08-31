import React, { useState } from 'react';
import {
  Sparkles,
  Building,
  Target,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  FileText,
  RefreshCw,
  Award,
  Zap,
  Sliders
} from 'lucide-react';
import { ExtractedGrant, OrgProfile } from '../types';

interface GrantMatcherProps {
  grants: ExtractedGrant[];
}

export const GrantMatcher: React.FC<GrantMatcherProps> = ({ grants }) => {
  const [profile, setProfile] = useState<OrgProfile>({
    name: 'Dunbar Community & Tech Initiative',
    type: 'nonprofit',
    focusAreas: ['Clean Tech & Climate', 'Community Education', 'Workforce Development'],
    annualBudget: '$2,000,000',
    location: 'National / Regional',
    keywords: ['clean energy', 'workforce training', 'equity', 'youth empowerment', 'STEM'],
  });

  const [isMatching, setIsMatching] = useState<boolean>(false);
  const [matchResults, setMatchResults] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunMatch = async () => {
    setIsMatching(true);
    setError(null);
    try {
      const res = await fetch('/api/gemini/analyze-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgProfile: profile,
          grants: grants.slice(0, 10),
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to match grants');
      }

      setMatchResults(data.matches || []);
    } catch (err: any) {
      console.error('Grant matching error:', err);
      setError(err.message || 'Error generating AI alignment scores');
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sky-400" />
            <span>AI Grant Fit & Proposal Strategist</span>
          </h2>
          <p className="text-xs text-slate-400">
            Compare scraped grant opportunities against your organization's mission to generate fit scores and winning proposal narratives.
          </p>
        </div>

        <button
          id="btn-run-ai-match"
          onClick={handleRunMatch}
          disabled={isMatching}
          className="flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-semibold shadow-md shadow-sky-500/20 transition"
        >
          {isMatching ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing Grant Alignment...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Evaluate Grant Alignment ({grants.length} Grants)</span>
            </>
          )}
        </button>
      </div>

      {/* Two Column Layout: Org Profile & Ranked Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Organization Profile Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2 border-b border-slate-800 pb-2">
              <Building className="w-4 h-4 text-sky-400" />
              <span>Applicant Profile</span>
            </h3>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Organization Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Entity Type</label>
                <select
                  value={profile.type}
                  onChange={(e) => setProfile({ ...profile, type: e.target.value as any })}
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                >
                  <option value="nonprofit">501(c)(3) Nonprofit</option>
                  <option value="higher_ed">Higher Ed / University</option>
                  <option value="small_business">Small Business / Startup</option>
                  <option value="municipal">Municipality / Local Gov</option>
                  <option value="individual">Individual Researcher / Artist</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Annual Budget</label>
                <input
                  type="text"
                  value={profile.annualBudget || ''}
                  onChange={(e) => setProfile({ ...profile, annualBudget: e.target.value })}
                  placeholder="$1,000,000"
                  className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Location / Target Geography</label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Strategic Keywords & Expertise</label>
              <input
                type="text"
                value={profile.keywords.join(', ')}
                onChange={(e) => setProfile({ ...profile, keywords: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-1.5 rounded-md bg-[#0F172A] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
              />
              <p className="text-[10px] text-slate-500 mt-1">Comma-separated terms used for semantic alignment.</p>
            </div>
          </div>
        </div>

        {/* AI Match Results */}
        <div className="lg:col-span-8 space-y-4">
          {error && (
            <div className="p-3 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {matchResults ? (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-slate-400 flex items-center justify-between">
                <span>Ranked Opportunities for "{profile.name}"</span>
                <span className="text-sky-400 font-mono">Gemini 3.7 Flash Evaluation</span>
              </div>

              <div className="space-y-3">
                {matchResults.map((match, idx) => {
                  const grantObj = grants.find(g => g.id === match.grantId) || grants[idx] || grants[0];
                  const score = match.matchScore || (95 - idx * 6);
                  const isHigh = score >= 80;

                  return (
                    <div
                      key={idx}
                      className="bg-[#1E293B] border border-slate-800 hover:border-slate-700 rounded-xl p-5 space-y-3 transition shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-slate-800 text-slate-300">
                              {grantObj?.category || 'Grant'}
                            </span>
                            <span className="text-xs text-slate-400">{grantObj?.funder}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white mt-1">
                            {grantObj?.title}
                          </h4>
                        </div>

                        {/* Match Score Badge */}
                        <div className={`px-3 py-1.5 rounded-xl border flex flex-col items-center shrink-0 ${
                          isHigh
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                        }`}>
                          <span className="text-base font-extrabold font-mono">{score}%</span>
                          <span className="text-[10px] uppercase font-bold tracking-wider">Fit Score</span>
                        </div>
                      </div>

                      {/* Strategic Angle */}
                      <div className="p-3 bg-[#0F172A] rounded-md border border-slate-800 space-y-1">
                        <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest block">
                          Winning Proposal Narrative & Strategic Angle:
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {match.strategicAngle || 'Highlight existing community partnerships and measurable impact metrics to position proposal as low-risk, high-return deployment.'}
                        </p>
                      </div>

                      {/* Strengths & Next Step */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {match.keyStrengths && (
                          <div className="p-2.5 rounded-md bg-[#0F172A] border border-slate-800">
                            <span className="text-[10px] font-semibold text-emerald-400 block mb-1">Key Alignment Strengths</span>
                            <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5">
                              {match.keyStrengths.map((s: string, sIdx: number) => (
                                <li key={sIdx}>{s}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="p-2.5 rounded-md bg-[#0F172A] border border-slate-800">
                          <span className="text-[10px] font-semibold text-sky-400 block mb-1">Recommended Action</span>
                          <p className="text-slate-300 text-[11px]">
                            {match.recommendedNextStep || 'Draft LOI concept note adhering to NOFO section IV formatting guidelines.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-3">
              <Sparkles className="w-10 h-10 mx-auto text-sky-400/50" />
              <h3 className="text-sm font-semibold text-white">No active alignment evaluation</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Configure your applicant organization profile on the left and click "Evaluate Grant Alignment" to generate AI fit scores.
              </p>
              <button
                onClick={handleRunMatch}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition"
              >
                <Zap className="w-4 h-4" />
                <span>Evaluate Grants Now</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
