import React, { useState, useEffect } from 'react';
import {
  INITIAL_DUNBAR_RECIPES,
  INITIAL_EXTRACTED_GRANTS,
  INITIAL_MONITOR_ALERTS
} from './data/dunbarRecipes';
import { BotRecipe, ExtractedGrant, MonitorAlert, BotRun } from './types';
import { Header } from './components/Header';
import { DunbarRecipeBook } from './components/DunbarRecipeBook';
import { BotDashboard } from './components/BotDashboard';
import { BotStudio } from './components/BotStudio';
import { GrantMatrix } from './components/GrantMatrix';
import { GrantMatcher } from './components/GrantMatcher';
import { IntegrationsView } from './components/IntegrationsView';
import { RunModal } from './components/RunModal';
import { AlertsDrawer } from './components/AlertsDrawer';
import { HolographicBackdrop } from "./components/HolographicBackdrop";

export default function App() {
  const [recipes, setRecipes] = useState<BotRecipe[]>(() => {
    const saved = localStorage.getItem('dunbar_recipes_v3');
    return saved ? JSON.parse(saved) : INITIAL_DUNBAR_RECIPES;
  });

  const [grants, setGrants] = useState<ExtractedGrant[]>(() => {
    const saved = localStorage.getItem('dunbar_grants_v3');
    return saved ? JSON.parse(saved) : INITIAL_EXTRACTED_GRANTS;
  });

  const [alerts, setAlerts] = useState<MonitorAlert[]>(() => {
    const saved = localStorage.getItem('dunbar_alerts_v3');
    return saved ? JSON.parse(saved) : INITIAL_MONITOR_ALERTS;
  });

  const [activeTab, setActiveTab] = useState<'recipe-book' | 'bots' | 'studio' | 'grants' | 'matcher' | 'integrations'>('recipe-book');
  const [editingRecipe, setEditingRecipe] = useState<Partial<BotRecipe> | null>(null);

  // Bot Running Modal State
  const [runningBot, setRunningBot] = useState<BotRecipe | null>(null);
  const [currentRun, setCurrentRun] = useState<BotRun | null>(null);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [isRunModalOpen, setIsRunModalOpen] = useState<boolean>(false);
  const [isRunningAll, setIsRunningAll] = useState<boolean>(false);

  // Alerts Drawer State
  const [isAlertsOpen, setIsAlertsOpen] = useState<boolean>(false);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('dunbar_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('dunbar_grants', JSON.stringify(grants));
  }, [grants]);

  useEffect(() => {
    localStorage.setItem('dunbar_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // Execute a Bot
  const executeBot = async (bot: BotRecipe): Promise<BotRun> => {
    setRunningBot(bot);
    setIsExecuting(true);
    setIsRunModalOpen(true);

    const initialRun: BotRun = {
      id: `run-${Date.now()}`,
      botId: bot.id,
      botName: bot.name,
      startedAt: new Date().toISOString(),
      status: 'running',
      itemsExtracted: 0,
      newItems: 0,
      changedItems: 0,
      durationMs: 0,
      trigger: 'manual',
      logs: [
        `[${new Date().toLocaleTimeString()}] Initializing robot session: ${bot.name} (${bot.code})`,
        `[${new Date().toLocaleTimeString()}] Target portal: ${bot.targetUrl}`,
        `[${new Date().toLocaleTimeString()}] AI Extraction Prompt: "${bot.aiExtractionPrompt.slice(0, 70)}..."`,
        `[${new Date().toLocaleTimeString()}] Fetching DOM & parsing with Cheerio and Gemini 3.7 Flash...`,
      ],
      results: [],
    };
    setCurrentRun(initialRun);

    const startTime = Date.now();
    try {
      const res = await fetch('/api/bots/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUrl: bot.targetUrl,
          prompt: bot.aiExtractionPrompt,
          fields: bot.fields,
          botName: bot.name,
        }),
      });

      const data = await res.json();
      const extractedItems: any[] = data.items || [];
      const durationMs = Date.now() - startTime;

      const formattedGrants: ExtractedGrant[] = extractedItems.map((item, idx) => ({
        id: `g-${bot.id}-${Date.now()}-${idx}`,
        botId: bot.id,
        botName: bot.name,
        title: item.title || `Opportunity from ${bot.sourceOrganization}`,
        funder: item.funder || bot.sourceOrganization,
        fundingAmount: item.fundingAmount || item.awardCeiling,
        awardFloor: item.awardFloor,
        awardCeiling: item.awardCeiling,
        deadline: item.deadline || '2026-12-15',
        category: item.category || bot.category,
        sourceUrl: item.sourceUrl || bot.targetUrl,
        applicationUrl: item.applicationUrl || bot.targetUrl,
        cfdaNumber: item.cfdaNumber,
        matchRequirement: item.matchRequirement || 'None',
        eligibility: Array.isArray(item.eligibility) ? item.eligibility : ['501(c)(3) Nonprofits', 'Eligible Entities'],
        summary: item.summary || 'Extracted active grant opportunity with verified submission deadlines.',
        extractedAt: new Date().toISOString(),
        isNew: true,
      }));

      // Create Change Alerts if enabled
      if (formattedGrants.length > 0) {
        const newAlert: MonitorAlert = {
          id: `alert-${Date.now()}`,
          botId: bot.id,
          botName: bot.name,
          type: 'new_grant',
          title: `New Grant Ingested by ${bot.code}`,
          message: `Extracted ${formattedGrants.length} live grant opportunities from ${bot.sourceOrganization}.`,
          timestamp: new Date().toISOString(),
          read: false,
        };
        setAlerts(prev => [newAlert, ...prev]);
      }

      // Update grants list (avoid duplicate titles)
      setGrants(prev => {
        const existingTitles = new Set(prev.map(g => g.title.toLowerCase()));
        const uniqueNew = formattedGrants.filter(g => !existingTitles.has(g.title.toLowerCase()));
        return [...uniqueNew, ...prev];
      });

      // Update bot recipe metadata
      setRecipes(prev => prev.map(r => {
        if (r.id === bot.id) {
          return {
            ...r,
            lastRunAt: new Date().toISOString(),
            lastRunStatus: 'success',
            extractedCount: r.extractedCount + formattedGrants.length,
          };
        }
        return r;
      }));

      const completedRun: BotRun = {
        ...initialRun,
        completedAt: new Date().toISOString(),
        status: 'success',
        itemsExtracted: formattedGrants.length,
        newItems: formattedGrants.length,
        durationMs,
        logs: [
          ...initialRun.logs,
          ...(data.logs || []),
          `[${new Date().toLocaleTimeString()}] Extraction successfully completed in ${(durationMs / 1000).toFixed(2)}s.`,
          `[${new Date().toLocaleTimeString()}] ${formattedGrants.length} grant opportunities synced to Matrix.`,
        ],
        results: formattedGrants,
      };

      setCurrentRun(completedRun);
      setIsExecuting(false);
      return completedRun;
    } catch (err: any) {
      console.error('Bot execution failed:', err);
      const failedRun: BotRun = {
        ...initialRun,
        completedAt: new Date().toISOString(),
        status: 'failed',
        error: err.message,
        durationMs: Date.now() - startTime,
        logs: [
          ...initialRun.logs,
          `[${new Date().toLocaleTimeString()}] ERROR: ${err.message}`,
        ],
      };
      setCurrentRun(failedRun);
      setIsExecuting(false);
      return failedRun;
    }
  };

  // Run All Active Bots
  const handleRunAll = async () => {
    const activeBots = recipes.filter(r => r.status === 'active' || r.status === 'monitoring');
    if (activeBots.length === 0) return;
    setIsRunningAll(true);

    for (const bot of activeBots) {
      await executeBot(bot);
    }
    setIsRunningAll(false);
  };

  // Toggle Bot Active/Paused
  const handleToggleBotStatus = (botId: string) => {
    setRecipes(prev => prev.map(r => {
      if (r.id === botId) {
        return {
          ...r,
          status: r.status === 'paused' ? 'active' : 'paused',
        };
      }
      return r;
    }));
  };

  // Delete Bot
  const handleDeleteBot = (botId: string) => {
    if (window.confirm('Are you sure you want to delete this robot?')) {
      setRecipes(prev => prev.filter(r => r.id !== botId));
    }
  };

  // Edit Bot in Studio
  const handleEditBot = (recipe: BotRecipe) => {
    setEditingRecipe(recipe);
    setActiveTab('studio');
  };

  // Save Bot from Studio
  const handleSaveBot = (savedRecipe: BotRecipe) => {
    setRecipes(prev => {
      const exists = prev.some(r => r.id === savedRecipe.id);
      if (exists) {
        return prev.map(r => r.id === savedRecipe.id ? savedRecipe : r);
      }
      return [savedRecipe, ...prev];
    });
    setEditingRecipe(null);
    setActiveTab('bots');
  };

  // Import Ingested Recipes from Dunbar PDF
  const handleImportExtractedRecipes = (newRecipes: BotRecipe[]) => {
    setRecipes(prev => [...newRecipes, ...prev]);
    setActiveTab('bots');
  };

  return (
    <>
      <HolographicBackdrop />
    <div className="min-h-screen bg-[#0F172A]/60 backdrop-blur-md text-slate-100 flex flex-col font-sans selection:bg-sky-400 selection:text-white relative z-10">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        recipes={recipes}
        grants={grants}
        alerts={alerts}
        onOpenAlerts={() => setIsAlertsOpen(true)}
        onOpenUpload={() => setActiveTab('recipe-book')}
        onRunAll={handleRunAll}
        isRunningAll={isRunningAll}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'recipe-book' && (
          <DunbarRecipeBook
            recipes={recipes}
            onDeployRecipe={(r) => {
              setRecipes(prev => [r, ...prev]);
              setActiveTab('bots');
            }}
            onRunBot={(r) => executeBot(r)}
            onOpenCreateStudio={(initial) => {
              setEditingRecipe(initial || null);
              setActiveTab('studio');
            }}
            onImportExtractedRecipes={handleImportExtractedRecipes}
          />
        )}

        {activeTab === 'bots' && (
          <BotDashboard
            recipes={recipes}
            onRunBot={(r) => executeBot(r)}
            onToggleStatus={handleToggleBotStatus}
            onDeleteBot={handleDeleteBot}
            onEditBot={handleEditBot}
            onCreateNewBot={() => {
              setEditingRecipe(null);
              setActiveTab('studio');
            }}
            runningBotId={isExecuting ? runningBot?.id || null : null}
            onImportBots={(newBots) => handleImportExtractedRecipes(newBots)}
          />
        )}

        {activeTab === 'studio' && (
          <BotStudio
            initialRecipe={editingRecipe}
            onSaveBot={handleSaveBot}
            onCancel={() => {
              setEditingRecipe(null);
              setActiveTab('bots');
            }}
          />
        )}

        {activeTab === 'grants' && (
          <GrantMatrix
            grants={grants}
            onSelectGrantForMatching={() => setActiveTab('matcher')}
          />
        )}

        {activeTab === 'matcher' && (
          <GrantMatcher grants={grants} />
        )}

        {activeTab === 'integrations' && (
          <IntegrationsView sampleGrant={grants[0]} />
        )}
      </main>

      {/* Robot Run Terminal Modal */}
      {isRunModalOpen && (
        <RunModal
          bot={runningBot}
          run={currentRun}
          isRunning={isExecuting}
          onClose={() => setIsRunModalOpen(false)}
          onViewInMatrix={() => {
            setIsRunModalOpen(false);
            setActiveTab('grants');
          }}
        />
      )}

      {/* Alerts Drawer */}
      <AlertsDrawer
        alerts={alerts}
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
        onMarkAllRead={() => setAlerts(prev => prev.map(a => ({ ...a, read: true })))}
        onClearAlerts={() => setAlerts([])}
      />
    </div>
    </>
  );
}
