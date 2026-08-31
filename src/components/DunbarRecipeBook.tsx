import React, { useState } from 'react';
import {
  BookOpen,
  FileText,
  Upload,
  Sparkles,
  Bot,
  Layers,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Clock,
  ShieldAlert,
  Play,
  Copy,
  Check,
  ChevronRight,
  Filter,
  Plus
} from 'lucide-react';
import { BotRecipe, ExtractedGrant } from '../types';

interface DunbarRecipeBookProps {
  recipes: BotRecipe[];
  onDeployRecipe: (recipe: BotRecipe) => void;
  onRunBot: (recipe: BotRecipe) => void;
  onOpenCreateStudio: (initialRecipe?: Partial<BotRecipe>) => void;
  onImportExtractedRecipes: (newRecipes: BotRecipe[]) => void;
}

export const DunbarRecipeBook: React.FC<DunbarRecipeBookProps> = ({
  recipes,
  onDeployRecipe,
  onRunBot,
  onOpenCreateStudio,
  onImportExtractedRecipes,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRecipe, setSelectedRecipe] = useState<BotRecipe | null>(recipes[0] || null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // PDF Parser State
  const [isParsingPdf, setIsParsingPdf] = useState<boolean>(false);
  const [pdfFileName, setPdfFileName] = useState<string>('Dunbar Grant Recipe Book (2).pdf');
  const [pdfAnalysisResult, setPdfAnalysisResult] = useState<any>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  const categories = ['All', 'Federal', 'Foundation', 'Research & Higher Ed', 'State & Regional', 'Small Business & Innovation', 'Corporate'];

  const filteredRecipes = selectedCategory === 'All'
    ? recipes
    : recipes.filter(r => r.category === selectedCategory);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Process PDF either by direct user file upload or sample trigger
  const processPdfFile = async (file?: File) => {
    setIsParsingPdf(true);
    setPdfError(null);
    try {
      let payload: any = {
        fileName: file ? file.name : 'Dunbar Grant Recipe Book (2).pdf',
      };

      if (file) {
        setPdfFileName(file.name);
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
        });
        reader.readAsDataURL(file);
        payload.pdfBase64 = await base64Promise;
      } else {
        // Preset Dunbar Grant Recipe Book content text digest
        payload.textContent = `
DUNBAR GRANT RECIPE BOOK & AUTOMATION PLAYBOOK
Edition 2.0 - Comprehensive Web Scraping & Monitoring Reference

CHAPTER 1: Federal & Inter-Agency Funding Opportunities
Source Portals: Grants.gov, EDA.gov, HUD.gov, SAM.gov
Target Schema: Opportunity Title, Agency Code, Total Funding Pool, Award Ceiling, Close Date, CFDA / Assistance Listing, Eligibility Matrix.
Recommended Schedule: Every 6 Hours with Automated Deadline Change Detection.

CHAPTER 2: Private & Philanthropic Foundation Endowments
Source Portals: Dunbar Philanthropic Alliance, Philanthropy News Digest, Foundation Directory Online
Target Schema: Grantor Name, Initiative Title, Award Range ($25k - $500k), LOI Cutoff, Thematic Pillars, Application Portal Link.
Recommended Schedule: Every 12 Hours.

CHAPTER 3: Health, Clinical & Biomedical Sciences
Source Portals: NIH Guide for Grants, CDC Funding, HRSA EHB
Target Schema: FOA Identifier, Institute, Direct Cost Budget Cap, Submission Cycles (R01, R21, U01), Priority Health Populations.
Recommended Schedule: Every 24 Hours.

CHAPTER 4: Energy Transition, Climate & Environmental Justice
Source Portals: DOE EERE Exchange, EPA Clean Communities Hub, USDA Rural Development
Target Schema: Solicitation Name, Office, Funding Allocation, Cost Share / Match Requirement, Concept Paper Deadline, Disadvantaged Community Benefit Criteria.
Recommended Schedule: Every 6 Hours.

CHAPTER 5: Small Business Innovation (SBIR/STTR Non-Dilutive Capital)
Source Portals: SBIR.gov, NSF Seed Fund, DoD Defense Innovation Unit (DIU), NASA SBIR
Target Schema: Topic Title, Sponsoring Agency, Phase I Award Amount ($275k-$305k), Pitch Window, Commercialization Roadmap Requirement.
Recommended Schedule: Every 12 Hours.

CHAPTER 6: Arts, Culture, Media & Creative Placemaking
Source Portals: National Endowment for the Arts (NEA), NEH, Regional Arts Councils
Target Schema: Grant Program, Granting Body, Award Floor/Ceiling, Application Deadline, 1:1 Match Criteria, Community Benefit Synopsis.
Recommended Schedule: Every 24 Hours.
        `;
      }

      const res = await fetch('/api/pdf/parse-and-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok || result.error) {
        throw new Error(result.error || 'Failed to parse PDF document');
      }

      setPdfAnalysisResult(result.data);
    } catch (err: any) {
      console.error('PDF parsing error:', err);
      setPdfError(err.message || 'Error parsing PDF document');
    } finally {
      setIsParsingPdf(false);
    }
  };

  const handleDeployAllExtracted = () => {
    if (!pdfAnalysisResult?.extractedRecipes?.length) return;
    const generated: BotRecipe[] = pdfAnalysisResult.extractedRecipes.map((r: any, idx: number) => ({
      id: `custom-pdf-${Date.now()}-${idx}`,
      name: r.name || `Extracted Bot ${idx + 1}`,
      code: r.code || `DGB-EXT-${100 + idx}`,
      description: r.description || 'Imported from Dunbar Grant Recipe Book PDF',
      category: (r.category as any) || 'Federal',
      sourceOrganization: r.sourceOrganization || 'Dunbar Ingested Portal',
      targetUrl: r.targetUrl || 'https://www.grants.gov',
      schedule: (r.schedule as any) || '12h',
      status: 'active',
      dunbarChapter: `Ingested Section ${idx + 1}`,
      tags: ['PDF Ingested', 'Dunbar Playbook', 'AI Robot'],
      extractedCount: 0,
      paginationType: 'scroll',
      aiExtractionPrompt: r.aiExtractionPrompt || 'Extract all active grant funding notices, deadlines, and amounts.',
      changeDetection: {
        enabled: true,
        notifyOnNew: true,
        notifyOnFieldChange: true,
        watchedFields: r.changeDetectionFields || ['deadline', 'fundingAmount'],
      },
      fields: r.fields?.map((f: any, fIdx: number) => ({
        id: `f-${fIdx}`,
        name: f.name || f.key,
        key: f.key || `field_${fIdx}`,
        type: f.type || 'text',
        description: f.description || '',
        required: Boolean(f.required),
        sampleValue: '',
      })) || [
        { id: 'f1', name: 'Grant Title', key: 'title', type: 'text', description: 'Opportunity title', required: true },
        { id: 'f2', name: 'Funding Amount', key: 'fundingAmount', type: 'currency', description: 'Award pool', required: false },
        { id: 'f3', name: 'Closing Deadline', key: 'deadline', type: 'date', description: 'Submission date', required: true }
      ]
    }));

    onImportExtractedRecipes(generated);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-xl border border-sky-400/20 p-6 sm:p-8 shadow-xl text-white">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-widest bg-sky-400/30 text-sky-300 border border-sky-400/30 rounded-md">
                Official Playbook & Ingestion Studio
              </span>
              <span className="text-xs text-slate-400">Dunbar Recipe Book (2).pdf</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Dunbar Grant Recipe Book & Robot Directory
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every extraction recipe in the Dunbar Grant Book is pre-engineered as an autonomous Browse AI replacement robot.
              Monitor federal agencies, foundations, state portals, and SBIR seed funds with automated change detection and schema extraction.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <button
              id="analyze-pdf-btn"
              onClick={() => processPdfFile()}
              disabled={isParsingPdf}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-semibold shadow-lg shadow-sky-500/30 transition w-full sm:w-auto"
            >
              {isParsingPdf ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-indigo-200" />
                  <span>Analyzing PDF with Gemini...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-200" />
                  <span>Parse Dunbar PDF Playbook</span>
                </>
              )}
            </button>

            <button
              id="create-custom-bot-btn"
              onClick={() => onOpenCreateStudio()}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Create Custom Robot</span>
            </button>
          </div>
        </div>
      </div>

      {/* PDF Upload / Drag and Drop Area */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-sky-400/10 text-sky-400 flex items-center justify-center border border-sky-400/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Dunbar PDF Ingestion & Parser</h3>
              <p className="text-xs text-slate-400">
                Upload your local <code className="text-sky-300 font-mono">Dunbar Grant Recipe Book (2).pdf</code> to auto-generate custom scraping bots.
              </p>
            </div>
          </div>

          <label className="cursor-pointer px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-md text-xs font-medium flex items-center gap-2 transition">
            <Upload className="w-3.5 h-3.5 text-sky-400" />
            <span>Choose PDF File</span>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) processPdfFile(file);
              }}
            />
          </label>
        </div>

        {/* Drag & Drop Box */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file && file.type === 'application/pdf') {
              processPdfFile(file);
            }
          }}
          className={`mt-4 border-2 border-dashed rounded-xl p-6 text-center transition ${
            isDragOver
              ? 'border-sky-400 bg-sky-400/10'
              : 'border-slate-800 hover:border-slate-700 bg-[#0F172A]/50'
          }`}
        >
          <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
          <p className="text-xs font-medium text-slate-300">
            Drag and drop <span className="text-sky-300">Dunbar Grant Recipe Book (2).pdf</span> here
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Gemini AI will read all chapters, schemas, and target grant portals to configure automated robots instantly.
          </p>
        </div>

        {pdfError && (
          <div className="mt-3 p-3 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{pdfError}</span>
          </div>
        )}

        {/* PDF Extraction Results Banner */}
        {pdfAnalysisResult && (
          <div className="mt-4 p-4 rounded-xl bg-indigo-950/40 border border-sky-400/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">
                  PDF Analysis Complete: {pdfAnalysisResult.documentTitle || pdfFileName}
                </span>
              </div>
              <button
                onClick={handleDeployAllExtracted}
                className="px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Deploy {pdfAnalysisResult.extractedRecipes?.length || 0} Ingested Robots</span>
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {pdfAnalysisResult.summary}
            </p>

            {/* Chapters Grid */}
            {pdfAnalysisResult.chapters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {pdfAnalysisResult.chapters.map((ch: any, idx: number) => (
                  <div key={idx} className="p-3 bg-[#1E293B]/90 rounded-md border border-slate-800 text-xs">
                    <div className="text-[11px] font-bold text-sky-400 uppercase">
                      Chapter {ch.chapterNumber || idx + 1}
                    </div>
                    <div className="font-semibold text-slate-200 mt-0.5">{ch.title}</div>
                    <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{ch.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-sky-500 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe Book Main Layout: Grid & Inspector Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recipes Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Showing {filteredRecipes.length} Dunbar Grant Recipes</span>
            <span>Click recipe to inspect schema & parameters</span>
          </div>

          <div className="space-y-3">
            {filteredRecipes.map((recipe) => {
              const isSelected = selectedRecipe?.id === recipe.id;
              return (
                <div
                  key={recipe.id}
                  id={`recipe-card-${recipe.id}`}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`p-4 rounded-xl border cursor-pointer transition relative ${
                    isSelected
                      ? 'bg-indigo-950/40 border-sky-400 shadow-md shadow-sky-400/10'
                      : 'bg-[#1E293B] border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-sky-300 border border-slate-700">
                          {recipe.code}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-sky-400/10 text-sky-300 border border-sky-400/20">
                          {recipe.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-sky-300">
                        {recipe.name}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {recipe.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRunBot(recipe);
                        }}
                        className="px-2.5 py-1 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold flex items-center gap-1 shadow-sm transition"
                        title="Run this scraper robot now"
                      >
                        <Play className="w-3 h-3" />
                        <span>Run</span>
                      </button>
                      <span className="text-[10px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        Every {recipe.schedule}
                      </span>
                    </div>
                  </div>

                  {/* Schema fields tags */}
                  <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-slate-500">Extracts:</span>
                    {recipe.fields.slice(0, 4).map((f) => (
                      <span key={f.id} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                        {f.name}
                      </span>
                    ))}
                    {recipe.fields.length > 4 && (
                      <span className="text-[10px] text-sky-400 font-medium">
                        +{recipe.fields.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recipe Inspector Detail Panel */}
        <div className="lg:col-span-5">
          {selectedRecipe ? (
            <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-5 sticky top-24 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-md bg-sky-400/20 text-sky-300 flex items-center justify-center font-bold text-xs">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-sky-400">{selectedRecipe.code}</span>
                    <h3 className="text-sm font-bold text-white">{selectedRecipe.name}</h3>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyCode(selectedRecipe.code)}
                  className="text-slate-400 hover:text-slate-200 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 transition"
                  title="Copy Recipe Code"
                >
                  {copiedCode === selectedRecipe.code ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {selectedRecipe.dunbarChapter && (
                <div className="text-xs px-3 py-1.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                  <span className="font-semibold text-sky-400">Playbook Reference: </span>
                  {selectedRecipe.dunbarChapter}
                </div>
              )}

              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-300">Target URL & Source</div>
                <a
                  href={selectedRecipe.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 break-all bg-[#0F172A] p-2 rounded-md border border-slate-800"
                >
                  <span>{selectedRecipe.targetUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0 ml-auto" />
                </a>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-300">AI Extraction Directive</div>
                <div className="text-xs text-slate-400 bg-[#0F172A] p-2.5 rounded-md border border-slate-800 font-mono text-[11px] leading-relaxed">
                  {selectedRecipe.aiExtractionPrompt}
                </div>
              </div>

              {/* Extraction Schema Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Extraction Schema ({selectedRecipe.fields.length} Fields)</span>
                  <span className="text-[10px] text-slate-500 font-normal">Auto-mapped</span>
                </div>
                <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                  {selectedRecipe.fields.map((field) => (
                    <div
                      key={field.id}
                      className="p-2 rounded-md bg-[#0F172A] border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-medium text-slate-200">{field.name}</span>
                        <span className="ml-1.5 text-[10px] font-mono text-slate-400">({field.key})</span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-sky-300">
                        {field.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
                <button
                  id="inspect-run-bot-btn"
                  onClick={() => onRunBot(selectedRecipe)}
                  className="flex-1 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md transition"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Execute Robot Scraper</span>
                </button>

                <button
                  id="inspect-edit-bot-btn"
                  onClick={() => onOpenCreateStudio(selectedRecipe)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md text-xs font-medium border border-slate-700 transition"
                  title="Customize in Bot Studio"
                >
                  <span>Customize</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#1E293B] border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-xs">
              Select a recipe to view extraction schema and monitoring rules.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
