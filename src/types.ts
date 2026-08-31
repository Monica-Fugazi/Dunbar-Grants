export interface ExtractionField {
  id: string;
  name: string;
  key: string;
  type: 'text' | 'number' | 'currency' | 'date' | 'url' | 'array' | 'boolean';
  description: string;
  selector?: string;
  required: boolean;
  aiPrompt?: string;
  sampleValue?: string;
}

export interface BotRecipe {
  id: string;
  name: string;
  code: string;
  description: string;
  category: 'Federal' | 'Foundation' | 'State & Regional' | 'Corporate' | 'Research & Higher Ed' | 'Small Business & Innovation' | 'Custom';
  sourceOrganization: string;
  targetUrl: string;
  schedule: '15m' | '1h' | '6h' | '12h' | '24h' | 'weekly' | 'manual';
  status: 'active' | 'paused' | 'monitoring' | 'draft';
  fields: ExtractionField[];
  aiExtractionPrompt: string;
  changeDetection: {
    enabled: boolean;
    notifyOnNew: boolean;
    notifyOnFieldChange: boolean;
    watchedFields: string[];
  };
  paginationType: 'scroll' | 'next-button' | 'page-numbers' | 'none';
  lastRunAt?: string;
  lastRunStatus?: 'success' | 'failed' | 'running';
  extractedCount: number;
  tags: string[];
  dunbarChapter?: string;
}

export interface ExtractedGrant {
  id: string;
  botId: string;
  botName: string;
  title: string;
  funder: string;
  fundingAmount?: string;
  awardFloor?: string;
  awardCeiling?: string;
  deadline?: string;
  eligibility?: string[];
  category: string;
  sourceUrl: string;
  applicationUrl?: string;
  cfdaNumber?: string;
  matchRequirement?: string;
  summary: string;
  extractedAt: string;
  isNew?: boolean;
  hasChanged?: boolean;
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
  customData?: Record<string, any>;
}

export interface BotRun {
  id: string;
  botId: string;
  botName: string;
  startedAt: string;
  completedAt?: string;
  status: 'success' | 'running' | 'failed';
  itemsExtracted: number;
  newItems: number;
  changedItems: number;
  durationMs: number;
  trigger: 'manual' | 'scheduled' | 'webhook' | 'ai_simulation';
  logs: string[];
  results: ExtractedGrant[];
  error?: string;
}

export interface MonitorAlert {
  id: string;
  botId: string;
  botName: string;
  type: 'new_grant' | 'deadline_approaching' | 'amount_updated' | 'eligibility_changed';
  title: string;
  message: string;
  timestamp: string;
  grantId?: string;
  oldValue?: string;
  newValue?: string;
  read: boolean;
}

export interface PdfParseSection {
  title: string;
  page: number;
  content: string;
  recipeName?: string;
  suggestedFields?: string[];
}

export interface WebhookConfig {
  id: string;
  name: string;
  url: string;
  events: ('on_new_grant' | 'on_grant_updated' | 'on_bot_failure')[];
  enabled: boolean;
  lastTriggered?: string;
  lastStatus?: number;
}

export interface OrgProfile {
  name: string;
  type: 'nonprofit' | 'higher_ed' | 'small_business' | 'municipal' | 'individual' | 'startup';
  focusAreas: string[];
  annualBudget?: string;
  location: string;
  keywords: string[];
}
