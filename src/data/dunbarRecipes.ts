import { BotRecipe, ExtractedGrant, MonitorAlert } from '../types';

export const INITIAL_DUNBAR_RECIPES: BotRecipe[] = [
  {
    "id": "bot-1",
    "name": "The Grant Portal",
    "code": "GB-001",
    "description": "Subscription-based catalog for nonprofits, small businesses, and individuals.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "The Grant Portal",
    "targetUrl": "https://www.thegrantportal.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-2",
    "name": "Grants.gov",
    "code": "GB-002",
    "description": "Official U.S. federal grant portal.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Grants.gov",
    "targetUrl": "https://www.grants.gov/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-3",
    "name": "Simpler Grants.gov Search",
    "code": "GB-003",
    "description": "Modern search interface for federal funding opportunities.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Simpler Grants.gov Search",
    "targetUrl": "https://simpler.grants.gov/search",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-4",
    "name": "GrantWatch",
    "code": "GB-004",
    "description": "Subscription database covering nonprofits, businesses, government, tribes, artists, and individuals.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "GrantWatch",
    "targetUrl": "https://www.grantwatch.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-5",
    "name": "Candid",
    "code": "GB-005",
    "description": "Nonprofit and philanthropy research platform.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Candid",
    "targetUrl": "https://candid.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-6",
    "name": "Foundation Directory",
    "code": "GB-006",
    "description": "Subscription foundation and funder prospecting database.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Foundation Directory",
    "targetUrl": "https://fconline.foundationcenter.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-7",
    "name": "Instrumentl",
    "code": "GB-007",
    "description": "Grant discovery, matching, tracking, and management platform.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Instrumentl",
    "targetUrl": "https://www.instrumentl.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-8",
    "name": "GrantStation",
    "code": "GB-008",
    "description": "Subscription funding database and grant-seeking resources.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "GrantStation",
    "targetUrl": "https://grantstation.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-9",
    "name": "GrantForward",
    "code": "GB-009",
    "description": "Research funding database and recommendation platform.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "GrantForward",
    "targetUrl": "https://www.grantforward.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-10",
    "name": "Pivot-RP",
    "code": "GB-010",
    "description": "Subscription research funding database used by universities and institutions.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Pivot-RP",
    "targetUrl": "https://pivot.proquest.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-11",
    "name": "GrantScape",
    "code": "GB-011",
    "description": "Grant prospecting and funding intelligence platform.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "GrantScape",
    "targetUrl": "https://www.grantscape.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-12",
    "name": "Grant Gopher",
    "code": "GB-012",
    "description": "Grant database and alerts for nonprofits.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Grant Gopher",
    "targetUrl": "https://grantgopher.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-13",
    "name": "Grantmakers.io",
    "code": "GB-013",
    "description": "Searchable foundation and nonprofit data.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Grantmakers.io",
    "targetUrl": "https://www.grantmakers.io/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-14",
    "name": "Inside Philanthropy Grant Finder",
    "code": "GB-014",
    "description": "Subscription funder intelligence and grant-finder resource.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Inside Philanthropy Grant Finder",
    "targetUrl": "https://www.insidephilanthropy.com/find-a-grant",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-15",
    "name": "Philanthropy News Digest RFPs",
    "code": "GB-015",
    "description": "Foundation and nonprofit requests for proposals.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Philanthropy News Digest RFPs",
    "targetUrl": "https://philanthropynewsdigest.org/rfps",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-16",
    "name": "Council on Foundations Community Foundation Locator",
    "code": "GB-016",
    "description": "Directory of community foundations.",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceOrganization": "Council on Foundations Community Foundation Locator",
    "targetUrl": "https://cof.org/community-foundation-locator",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-17",
    "name": "SAM.gov Assistance Listings",
    "code": "GB-017",
    "description": "Federal assistance program listings.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "SAM.gov Assistance Listings",
    "targetUrl": "https://sam.gov/content/assistance-listings",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-18",
    "name": "SAM.gov Contract Opportunities",
    "code": "GB-018",
    "description": "Federal procurement and contracting opportunities.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "SAM.gov Contract Opportunities",
    "targetUrl": "https://sam.gov/content/opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-19",
    "name": "USAspending",
    "code": "GB-019",
    "description": "Federal award, grant, loan, and contract data.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "USAspending",
    "targetUrl": "https://www.usaspending.gov/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-20",
    "name": "Federal Register",
    "code": "GB-020",
    "description": "Official federal notices, including funding announcements and rules.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Federal Register",
    "targetUrl": "https://www.federalregister.gov/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-21",
    "name": "NIH Grants and Funding",
    "code": "GB-021",
    "description": "Biomedical and health research funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "NIH Grants and Funding",
    "targetUrl": "https://grants.nih.gov/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-22",
    "name": "NIH Guide for Grants and Contracts",
    "code": "GB-022",
    "description": "NIH funding announcements, notices, and policies.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "NIH Guide for Grants and Contracts",
    "targetUrl": "https://grants.nih.gov/funding/searchguide/index.html",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-23",
    "name": "NSF Funding",
    "code": "GB-023",
    "description": "Science, engineering, education, and research opportunities.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "NSF Funding",
    "targetUrl": "https://www.nsf.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-24",
    "name": "HRSA Find Funding",
    "code": "GB-024",
    "description": "Health workforce and health-service grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "HRSA Find Funding",
    "targetUrl": "https://www.hrsa.gov/grants/find-funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-25",
    "name": "SAMHSA Grants",
    "code": "GB-025",
    "description": "Mental health and substance-use funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "SAMHSA Grants",
    "targetUrl": "https://www.samhsa.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-26",
    "name": "CDC Grants",
    "code": "GB-026",
    "description": "Public-health grants and cooperative agreements.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "CDC Grants",
    "targetUrl": "https://www.cdc.gov/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-27",
    "name": "ACF Grants and Funding",
    "code": "GB-027",
    "description": "Children, families, human services, and community programs.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "ACF Grants and Funding",
    "targetUrl": "https://www.acf.hhs.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-28",
    "name": "ACL Funding Opportunities",
    "code": "GB-028",
    "description": "Aging and disability programs.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "ACL Funding Opportunities",
    "targetUrl": "https://acl.gov/grants/open-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-29",
    "name": "DOL Employment and Training Administration Grants",
    "code": "GB-029",
    "description": "Workforce development, apprenticeship, and employment grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "DOL Employment and Training Administration Grants",
    "targetUrl": "https://www.dol.gov/agencies/eta/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-30",
    "name": "DOL Office of Disability Employment Policy",
    "code": "GB-030",
    "description": "Disability-employment grants and initiatives.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "DOL Office of Disability Employment Policy",
    "targetUrl": "https://www.dol.gov/agencies/odep/program-areas/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-31",
    "name": "Department of Education Grants",
    "code": "GB-031",
    "description": "Education funding programs and competitions.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Department of Education Grants",
    "targetUrl": "https://www.ed.gov/grants-and-programs",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-32",
    "name": "Institute of Education Sciences Funding",
    "code": "GB-032",
    "description": "Education research and evaluation funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Institute of Education Sciences Funding",
    "targetUrl": "https://ies.ed.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-33",
    "name": "Department of Justice Grants",
    "code": "GB-033",
    "description": "Justice-related grants and resources.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Department of Justice Grants",
    "targetUrl": "https://www.justice.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-34",
    "name": "Office of Justice Programs Funding",
    "code": "GB-034",
    "description": "Criminal justice, victim services, reentry, and public safety funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Office of Justice Programs Funding",
    "targetUrl": "https://www.ojp.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-35",
    "name": "Bureau of Justice Assistance Funding",
    "code": "GB-035",
    "description": "State, local, tribal, and community justice funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Bureau of Justice Assistance Funding",
    "targetUrl": "https://bja.ojp.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-36",
    "name": "Office for Victims of Crime Funding",
    "code": "GB-036",
    "description": "Victim services and assistance funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Office for Victims of Crime Funding",
    "targetUrl": "https://ovc.ojp.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-37",
    "name": "Office of Juvenile Justice and Delinquency Prevention Funding",
    "code": "GB-037",
    "description": "Youth justice and prevention funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Office of Juvenile Justice and Delinquency Prevention Funding",
    "targetUrl": "https://ojjdp.ojp.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-38",
    "name": "EPA Grants",
    "code": "GB-038",
    "description": "Environmental protection and community grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "EPA Grants",
    "targetUrl": "https://www.epa.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-39",
    "name": "FEMA Grants",
    "code": "GB-039",
    "description": "Emergency management, preparedness, and hazard mitigation grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "FEMA Grants",
    "targetUrl": "https://www.fema.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-40",
    "name": "HUD Funding Opportunities",
    "code": "GB-040",
    "description": "Housing and community-development funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "HUD Funding Opportunities",
    "targetUrl": "https://www.hud.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-41",
    "name": "USDA Agricultural Marketing Service Grants",
    "code": "GB-041",
    "description": "Agriculture and food-system grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "USDA Agricultural Marketing Service Grants",
    "targetUrl": "https://www.ams.usda.gov/services/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-42",
    "name": "USDA Rural Development Programs and Services",
    "code": "GB-042",
    "description": "Rural business, housing, utilities, and community funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "USDA Rural Development Programs and Services",
    "targetUrl": "https://www.rd.usda.gov/programs-services",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.187Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-43",
    "name": "USDA NIFA Funding Opportunities",
    "code": "GB-043",
    "description": "Agricultural research, education, and extension grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "USDA NIFA Funding Opportunities",
    "targetUrl": "https://www.nifa.usda.gov/grants/funding-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-44",
    "name": "SBA Grants",
    "code": "GB-044",
    "description": "Small-business-related grant programs and guidance.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "SBA Grants",
    "targetUrl": "https://www.sba.gov/funding-programs/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-45",
    "name": "SBIR/STTR",
    "code": "GB-045",
    "description": "Federal innovation funding for small businesses.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "SBIR/STTR",
    "targetUrl": "https://www.sbir.gov/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-46",
    "name": "Department of Energy Funding Opportunities",
    "code": "GB-046",
    "description": "Energy research, infrastructure, and innovation funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Department of Energy Funding Opportunities",
    "targetUrl": "https://www.energy.gov/funding-financing",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-47",
    "name": "Office of Energy Efficiency and Renewable Energy Funding",
    "code": "GB-047",
    "description": "Clean-energy and efficiency funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Office of Energy Efficiency and Renewable Energy Funding",
    "targetUrl": "https://www.energy.gov/eere/funding/eere-funding-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-48",
    "name": "ARPA-E Funding Opportunities",
    "code": "GB-048",
    "description": "Advanced energy technology funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "ARPA-E Funding Opportunities",
    "targetUrl": "https://arpa-e.energy.gov/technologies/funding-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-49",
    "name": "Department of Transportation Grants",
    "code": "GB-049",
    "description": "Transportation and infrastructure grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Department of Transportation Grants",
    "targetUrl": "https://www.transportation.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-50",
    "name": "Federal Transit Administration Funding",
    "code": "GB-050",
    "description": "Public transportation grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Federal Transit Administration Funding",
    "targetUrl": "https://www.transit.dot.gov/funding/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-51",
    "name": "Economic Development Administration Funding",
    "code": "GB-051",
    "description": "Regional economic-development funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Economic Development Administration Funding",
    "targetUrl": "https://www.eda.gov/funding/programs",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-52",
    "name": "National Endowment for the Arts Grants",
    "code": "GB-052",
    "description": "Arts organizations and individual creative opportunities.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "National Endowment for the Arts Grants",
    "targetUrl": "https://www.arts.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-53",
    "name": "National Endowment for the Humanities Grants",
    "code": "GB-053",
    "description": "Humanities projects, research, preservation, and education.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "National Endowment for the Humanities Grants",
    "targetUrl": "https://www.neh.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-54",
    "name": "Institute of Museum and Library Services Grants",
    "code": "GB-054",
    "description": "Museum and library funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "Institute of Museum and Library Services Grants",
    "targetUrl": "https://www.imls.gov/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-55",
    "name": "National Historical Publications and Records Commission",
    "code": "GB-055",
    "description": "Historical records and archival project grants.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "National Historical Publications and Records Commission",
    "targetUrl": "https://www.archives.gov/nhprc/announcement",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-56",
    "name": "AmeriCorps Funding Opportunities",
    "code": "GB-056",
    "description": "National service and volunteer-program funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "AmeriCorps Funding Opportunities",
    "targetUrl": "https://americorps.gov/partner/funding-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-57",
    "name": "National Oceanic and Atmospheric Administration Funding",
    "code": "GB-057",
    "description": "Ocean, climate, coastal, and education funding.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "National Oceanic and Atmospheric Administration Funding",
    "targetUrl": "https://www.noaa.gov/office-education/funding-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-58",
    "name": "National Fish and Wildlife Foundation Grants",
    "code": "GB-058",
    "description": "Conservation funding from public-private partnerships.",
    "category": "2. Federal Government and Agency Funding",
    "sourceOrganization": "National Fish and Wildlife Foundation Grants",
    "targetUrl": "https://www.nfwf.org/apply-grant",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-59",
    "name": "State government grant portals",
    "code": "GB-059",
    "description": "Use the state directory to locate state agency funding pages.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "State government grant portals",
    "targetUrl": "https://www.usa.gov/state-governments",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-60",
    "name": "Local city and county government websites",
    "code": "GB-060",
    "description": "Locate municipal and county grant, procurement, and community-development pages.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "Local city and county government websites",
    "targetUrl": "https://www.usa.gov/local-governments",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-61",
    "name": "CareerOneStop Local Workforce Development Boards",
    "code": "GB-061",
    "description": "Find local workforce boards and WIOA contacts.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "CareerOneStop Local Workforce Development Boards",
    "targetUrl": "https://www.careeronestop.org/LocalHelp/WorkforceDevelopment/find-workforce-development-boards.aspx",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-62",
    "name": "National Association of Counties",
    "code": "GB-062",
    "description": "County programs, policy, and funding resources.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "National Association of Counties",
    "targetUrl": "https://www.naco.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-63",
    "name": "National League of Cities",
    "code": "GB-063",
    "description": "Municipal funding and grant resources.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "National League of Cities",
    "targetUrl": "https://www.nlc.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-64",
    "name": "Council of State Community Development Agencies",
    "code": "GB-064",
    "description": "State community-development agencies and resources.",
    "category": "3. State, Local, and Regional Sources",
    "sourceOrganization": "Council of State Community Development Agencies",
    "targetUrl": "https://coscda.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-65",
    "name": "Walmart Local Community Grants",
    "code": "GB-065",
    "description": "Local community nonprofit grants.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Walmart Local Community Grants",
    "targetUrl": "https://walmart.org/how-we-give/local-community-grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-66",
    "name": "Bank of America Charitable Foundation",
    "code": "GB-066",
    "description": "Economic mobility and nonprofit funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Bank of America Charitable Foundation",
    "targetUrl": "https://about.bankofamerica.com/en/making-an-impact/charitable-foundation-funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-67",
    "name": "JPMorganChase Community Impact",
    "code": "GB-067",
    "description": "Economic opportunity and community investment.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "JPMorganChase Community Impact",
    "targetUrl": "https://www.jpmorganchase.com/impact",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-68",
    "name": "Wells Fargo Foundation",
    "code": "GB-068",
    "description": "Housing, small business, financial health, and community funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Wells Fargo Foundation",
    "targetUrl": "https://www.wellsfargo.com/about/corporate-responsibility/community-giving/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-69",
    "name": "Citi Foundation",
    "code": "GB-069",
    "description": "Youth, economic opportunity, and community programs.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Citi Foundation",
    "targetUrl": "https://www.citigroup.com/global/foundation",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-70",
    "name": "Google.org",
    "code": "GB-070",
    "description": "Technology and social-impact grants.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Google.org",
    "targetUrl": "https://www.google.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-71",
    "name": "Microsoft Nonprofits",
    "code": "GB-071",
    "description": "Technology grants and nonprofit offers.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Microsoft Nonprofits",
    "targetUrl": "https://www.microsoft.com/en-us/nonprofits",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-72",
    "name": "Amazon Community Giving",
    "code": "GB-072",
    "description": "Community investment and nonprofit programs.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Amazon Community Giving",
    "targetUrl": "https://www.aboutamazon.com/impact/community",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-73",
    "name": "Target Community Giving",
    "code": "GB-073",
    "description": "Community and nonprofit support programs.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Target Community Giving",
    "targetUrl": "https://corporate.target.com/sustainability-governance/communities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-74",
    "name": "The Home Depot Foundation",
    "code": "GB-074",
    "description": "Veteran housing and community improvement grants.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "The Home Depot Foundation",
    "targetUrl": "https://corporate.homedepot.com/page/home-depot-foundation",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-75",
    "name": "Lowe's Hometowns",
    "code": "GB-075",
    "description": "Community improvement projects.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Lowe's Hometowns",
    "targetUrl": "https://corporate.lowes.com/our-responsibilities/lowes-hometowns",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-76",
    "name": "Coca-Cola Foundation",
    "code": "GB-076",
    "description": "Community and global social-impact funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Coca-Cola Foundation",
    "targetUrl": "https://www.coca-colacompany.com/social-impact/the-coca-cola-foundation",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-77",
    "name": "PepsiCo Foundation",
    "code": "GB-077",
    "description": "Food security, water, and economic opportunity.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "PepsiCo Foundation",
    "targetUrl": "https://www.pepsico.com/our-impact/pepsico-foundation",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-78",
    "name": "Ford Foundation",
    "code": "GB-078",
    "description": "Social justice and institutional funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Ford Foundation",
    "targetUrl": "https://www.fordfoundation.org/work/our-grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-79",
    "name": "Kresge Foundation",
    "code": "GB-079",
    "description": "Cities, health, arts, education, and human services.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Kresge Foundation",
    "targetUrl": "https://kresge.org/grants-social-investments/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-80",
    "name": "Robert Wood Johnson Foundation",
    "code": "GB-080",
    "description": "Health equity and public-health funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Robert Wood Johnson Foundation",
    "targetUrl": "https://www.rwjf.org/en/grants.html",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-81",
    "name": "W.K. Kellogg Foundation",
    "code": "GB-081",
    "description": "Children, families, racial equity, and communities.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "W.K. Kellogg Foundation",
    "targetUrl": "https://www.wkkf.org/grantseekers/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-82",
    "name": "MacArthur Foundation",
    "code": "GB-082",
    "description": "Global and domestic grantmaking programs.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "MacArthur Foundation",
    "targetUrl": "https://www.macfound.org/programs/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-83",
    "name": "Rockefeller Foundation",
    "code": "GB-083",
    "description": "Climate, health, food, and economic opportunity.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Rockefeller Foundation",
    "targetUrl": "https://www.rockefellerfoundation.org/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-84",
    "name": "Bloomberg Philanthropies",
    "code": "GB-084",
    "description": "Cities, public health, arts, education, and environment.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Bloomberg Philanthropies",
    "targetUrl": "https://www.bloomberg.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-85",
    "name": "Open Society Foundations",
    "code": "GB-085",
    "description": "Rights, justice, democracy, and equity funding.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Open Society Foundations",
    "targetUrl": "https://www.opensocietyfoundations.org/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-86",
    "name": "Surdna Foundation",
    "code": "GB-086",
    "description": "Social justice, arts, and inclusive economies.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Surdna Foundation",
    "targetUrl": "https://surdna.org/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-87",
    "name": "Lumina Foundation",
    "code": "GB-087",
    "description": "Postsecondary education and workforce outcomes.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Lumina Foundation",
    "targetUrl": "https://www.luminafoundation.org/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-88",
    "name": "Annie E. Casey Foundation",
    "code": "GB-088",
    "description": "Children, families, youth, and community development.",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceOrganization": "Annie E. Casey Foundation",
    "targetUrl": "https://www.aecf.org/work/grant-making",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-89",
    "name": "Hello Alice Grants",
    "code": "GB-089",
    "description": "Small-business grants and resources.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Hello Alice Grants",
    "targetUrl": "https://helloalice.com/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-90",
    "name": "IFundWomen Grants",
    "code": "GB-090",
    "description": "Grants and funding resources for entrepreneurs.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "IFundWomen Grants",
    "targetUrl": "https://www.ifundwomen.com/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-91",
    "name": "NASE Growth Grants",
    "code": "GB-091",
    "description": "Member-based small-business growth grants.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "NASE Growth Grants",
    "targetUrl": "https://www.nase.org/become-a-member/member-benefits/business-resources/growth-grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-92",
    "name": "FedEx Small Business Grant Contest",
    "code": "GB-092",
    "description": "Periodic small-business grant competition.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "FedEx Small Business Grant Contest",
    "targetUrl": "https://www.fedex.com/en-us/small-business/grant-contest.html",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-93",
    "name": "Comcast RISE",
    "code": "GB-093",
    "description": "Small-business support, marketing, and technology awards.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Comcast RISE",
    "targetUrl": "https://www.comcastrise.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-94",
    "name": "Visa She's Next",
    "code": "GB-094",
    "description": "Programs and periodic grants for women entrepreneurs.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Visa She's Next",
    "targetUrl": "https://usa.visa.com/run-your-business/she-next.html",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-95",
    "name": "Amber Grant",
    "code": "GB-095",
    "description": "Monthly and annual grants for women-owned businesses.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Amber Grant",
    "targetUrl": "https://ambergrantsforwomen.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-96",
    "name": "Cartier Women's Initiative",
    "code": "GB-096",
    "description": "International awards for women impact entrepreneurs.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Cartier Women's Initiative",
    "targetUrl": "https://www.cartierwomensinitiative.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-97",
    "name": "Fast Break for Small Business",
    "code": "GB-097",
    "description": "Periodic small-business grants and services.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Fast Break for Small Business",
    "targetUrl": "https://www.legalzoom.com/fastbreakforsmallbusiness",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-98",
    "name": "National Black MBA Association Scale-Up Pitch Challenge",
    "code": "GB-098",
    "description": "Pitch competition and funding for Black entrepreneurs.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "National Black MBA Association Scale-Up Pitch Challenge",
    "targetUrl": "https://nbmbaa.org/scale-up-pitch-challenge/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-99",
    "name": "Black Ambition Prize",
    "code": "GB-099",
    "description": "Funding and support for underrepresented founders.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "Black Ambition Prize",
    "targetUrl": "https://blackambitionprize.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-100",
    "name": "SoGal Black Founder Startup Grant",
    "code": "GB-100",
    "description": "Grant opportunity for Black women and nonbinary founders.",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceOrganization": "SoGal Black Founder Startup Grant",
    "targetUrl": "https://www.iamsogal.com/black-founder-startup-grant/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-101",
    "name": "fundsforNGOs",
    "code": "GB-101",
    "description": "Global NGO grants, calls for proposals, and donor resources.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "fundsforNGOs",
    "targetUrl": "https://www.fundsforngos.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-102",
    "name": "Opportunities for Youth",
    "code": "GB-102",
    "description": "Global youth grants, fellowships, scholarships, and competitions.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Opportunities for Youth",
    "targetUrl": "https://opportunitiesforyouth.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-103",
    "name": "Devex Funding",
    "code": "GB-103",
    "description": "International development funding and procurement intelligence.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Devex Funding",
    "targetUrl": "https://www.devex.com/funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-104",
    "name": "Terra Viva Grants Directory",
    "code": "GB-104",
    "description": "International environment, agriculture, energy, and natural-resource grants.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Terra Viva Grants Directory",
    "targetUrl": "https://www.terravivagrants.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-105",
    "name": "UN Partner Portal",
    "code": "GB-105",
    "description": "UN partnership and civil-society opportunities.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "UN Partner Portal",
    "targetUrl": "https://www.unpartnerportal.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-106",
    "name": "UN Global Marketplace",
    "code": "GB-106",
    "description": "UN procurement opportunities.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "UN Global Marketplace",
    "targetUrl": "https://www.ungm.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-107",
    "name": "European Commission Funding and Tenders Portal",
    "code": "GB-107",
    "description": "European Union grants and tenders.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "European Commission Funding and Tenders Portal",
    "targetUrl": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-108",
    "name": "UK Find a Grant",
    "code": "GB-108",
    "description": "United Kingdom government grant search.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "UK Find a Grant",
    "targetUrl": "https://www.find-government-grants.service.gov.uk/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-109",
    "name": "Canada Funding Programs",
    "code": "GB-109",
    "description": "Canadian federal grants and funding programs.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Canada Funding Programs",
    "targetUrl": "https://www.canada.ca/en/government/grants-funding.html",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-110",
    "name": "Global Innovation Fund",
    "code": "GB-110",
    "description": "Development innovation funding.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Global Innovation Fund",
    "targetUrl": "https://www.globalinnovation.fund/apply-for-funding",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-111",
    "name": "Grand Challenges",
    "code": "GB-111",
    "description": "Global health and development grant challenges.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Grand Challenges",
    "targetUrl": "https://grandchallenges.org/grant-opportunities/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-112",
    "name": "MIT Solve",
    "code": "GB-112",
    "description": "Global innovation challenges and prizes.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "MIT Solve",
    "targetUrl": "https://solve.mit.edu/challenges",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-113",
    "name": "Challenge.gov",
    "code": "GB-113",
    "description": "U.S. government prize competitions and challenges.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Challenge.gov",
    "targetUrl": "https://www.challenge.gov/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-114",
    "name": "USAID Work with USAID",
    "code": "GB-114",
    "description": "Grants, cooperative agreements, contracts, and partnerships.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "USAID Work with USAID",
    "targetUrl": "https://www.usaid.gov/work-usaid",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-115",
    "name": "World Bank Procurement and Opportunities",
    "code": "GB-115",
    "description": "World Bank business and procurement opportunities.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "World Bank Procurement and Opportunities",
    "targetUrl": "https://www.worldbank.org/en/about/corporate-procurement/business-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-116",
    "name": "African Development Bank Business Opportunities",
    "code": "GB-116",
    "description": "African development procurement and consultant opportunities.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "African Development Bank Business Opportunities",
    "targetUrl": "https://www.afdb.org/en/projects-and-operations/procurement",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-117",
    "name": "Inter-American Development Bank Procurement",
    "code": "GB-117",
    "description": "Latin America and Caribbean procurement opportunities.",
    "category": "6. International and Global Funding",
    "sourceOrganization": "Inter-American Development Bank Procurement",
    "targetUrl": "https://www.iadb.org/en/how-we-can-work-together/procurement",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-118",
    "name": "SPIN Funding Opportunities",
    "code": "GB-118",
    "description": "Subscription research funding database.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "SPIN Funding Opportunities",
    "targetUrl": "https://spin.infoedglobal.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-119",
    "name": "Research Professional News and Funding",
    "code": "GB-119",
    "description": "Subscription global research funding intelligence.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Research Professional News and Funding",
    "targetUrl": "https://www.researchprofessional.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-120",
    "name": "Foundation for Food & Agriculture Research",
    "code": "GB-120",
    "description": "Food and agriculture research funding.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Foundation for Food & Agriculture Research",
    "targetUrl": "https://foundationfar.org/grants-funding-opportunities/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-121",
    "name": "Spencer Foundation",
    "code": "GB-121",
    "description": "Education research grants.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Spencer Foundation",
    "targetUrl": "https://www.spencer.org/grant_types",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-122",
    "name": "Russell Sage Foundation",
    "code": "GB-122",
    "description": "Social science research grants.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Russell Sage Foundation",
    "targetUrl": "https://www.russellsage.org/how-to-apply",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-123",
    "name": "Fulbright Scholar Program",
    "code": "GB-123",
    "description": "International academic fellowships and awards.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Fulbright Scholar Program",
    "targetUrl": "https://fulbrightscholars.org/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-124",
    "name": "Institute of International Education",
    "code": "GB-124",
    "description": "Scholarships, fellowships, and exchange programs.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Institute of International Education",
    "targetUrl": "https://www.iie.org/programs/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-125",
    "name": "Fastweb",
    "code": "GB-125",
    "description": "Scholarship database.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Fastweb",
    "targetUrl": "https://www.fastweb.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-126",
    "name": "Scholarships.com",
    "code": "GB-126",
    "description": "Scholarship search platform.",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceOrganization": "Scholarships.com",
    "targetUrl": "https://www.scholarships.com/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-127",
    "name": "Creative Capital",
    "code": "GB-127",
    "description": "Artist grants and professional development.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Creative Capital",
    "targetUrl": "https://creative-capital.org/award/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-128",
    "name": "Foundation for Contemporary Arts",
    "code": "GB-128",
    "description": "Emergency and project funding for artists.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Foundation for Contemporary Arts",
    "targetUrl": "https://www.foundationforcontemporaryarts.org/grants/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-129",
    "name": "New York Foundation for the Arts Opportunities",
    "code": "GB-129",
    "description": "Artist grants, residencies, and opportunities.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "New York Foundation for the Arts Opportunities",
    "targetUrl": "https://www.nyfa.org/opportunities/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-130",
    "name": "Film Independent Grants and Awards",
    "code": "GB-130",
    "description": "Film project grants and fellowships.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Film Independent Grants and Awards",
    "targetUrl": "https://www.filmindependent.org/programs/grants-and-awards/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-131",
    "name": "International Documentary Association Grants",
    "code": "GB-131",
    "description": "Documentary film funding.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "International Documentary Association Grants",
    "targetUrl": "https://www.documentary.org/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-132",
    "name": "Pulitzer Center Grants",
    "code": "GB-132",
    "description": "Journalism and reporting grants.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Pulitzer Center Grants",
    "targetUrl": "https://pulitzercenter.org/grants",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-133",
    "name": "National Geographic Society Grants",
    "code": "GB-133",
    "description": "Exploration, science, conservation, education, and storytelling grants.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "National Geographic Society Grants",
    "targetUrl": "https://www.nationalgeographic.org/society/grants-and-investments/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-134",
    "name": "South Arts Opportunities",
    "code": "GB-134",
    "description": "Arts grants across the U.S. South.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "South Arts Opportunities",
    "targetUrl": "https://www.southarts.org/grants-opportunities",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-135",
    "name": "Mid Atlantic Arts Grants",
    "code": "GB-135",
    "description": "Regional arts funding.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Mid Atlantic Arts Grants",
    "targetUrl": "https://www.midatlanticarts.org/grants-programs/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  },
  {
    "id": "bot-136",
    "name": "Black Travel Content Creator Grant",
    "code": "GB-136",
    "description": "Travel-content grant opportunity when open.",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceOrganization": "Black Travel Content Creator Grant",
    "targetUrl": "https://www.mmgyglobal.com/black-travel-content-creator-grant-application/",
    "schedule": "24h",
    "status": "active",
    "dunbarChapter": "Imported Portals",
    "tags": [
      "monitoring",
      "imported"
    ],
    "paginationType": "scroll",
    "aiExtractionPrompt": "Extract active grant opportunities matching standard schema.",
    "changeDetection": {
      "enabled": true,
      "notifyOnNew": true,
      "notifyOnFieldChange": false,
      "watchedFields": []
    },
    "fields": [],
    "lastRunAt": "2026-08-31T02:52:04.188Z",
    "lastRunStatus": "success",
    "extractedCount": 1
  }
];

export const INITIAL_EXTRACTED_GRANTS: ExtractedGrant[] = [
  {
    "id": "g-1",
    "botId": "bot-1",
    "botName": "The Grant Portal",
    "title": "Funding Directory: The Grant Portal",
    "funder": "The Grant Portal",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.thegrantportal.com/",
    "applicationUrl": "https://www.thegrantportal.com/",
    "eligibility": [
      "Subscription-based catalog for nonprofits, small businesses, and individual"
    ],
    "summary": "Subscription-based catalog for nonprofits, small businesses, and individuals.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-2",
    "botId": "bot-2",
    "botName": "Grants.gov",
    "title": "Funding Directory: Grants.gov",
    "funder": "Grants.gov",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.grants.gov/",
    "applicationUrl": "https://www.grants.gov/",
    "eligibility": [
      "Official U.S. federal grant portal."
    ],
    "summary": "Official U.S. federal grant portal.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-3",
    "botId": "bot-3",
    "botName": "Simpler Grants.gov Search",
    "title": "Funding Directory: Simpler Grants.gov Search",
    "funder": "Simpler Grants.gov Search",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://simpler.grants.gov/search",
    "applicationUrl": "https://simpler.grants.gov/search",
    "eligibility": [
      "Modern search interface for federal funding opportunities."
    ],
    "summary": "Modern search interface for federal funding opportunities.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-4",
    "botId": "bot-4",
    "botName": "GrantWatch",
    "title": "Funding Directory: GrantWatch",
    "funder": "GrantWatch",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.grantwatch.com/",
    "applicationUrl": "https://www.grantwatch.com/",
    "eligibility": [
      "Subscription database covering nonprofits, businesses, government, tribes, "
    ],
    "summary": "Subscription database covering nonprofits, businesses, government, tribes, artists, and individuals.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-5",
    "botId": "bot-5",
    "botName": "Candid",
    "title": "Funding Directory: Candid",
    "funder": "Candid",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://candid.org/",
    "applicationUrl": "https://candid.org/",
    "eligibility": [
      "Nonprofit and philanthropy research platform."
    ],
    "summary": "Nonprofit and philanthropy research platform.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-6",
    "botId": "bot-6",
    "botName": "Foundation Directory",
    "title": "Funding Directory: Foundation Directory",
    "funder": "Foundation Directory",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://fconline.foundationcenter.org/",
    "applicationUrl": "https://fconline.foundationcenter.org/",
    "eligibility": [
      "Subscription foundation and funder prospecting database."
    ],
    "summary": "Subscription foundation and funder prospecting database.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-7",
    "botId": "bot-7",
    "botName": "Instrumentl",
    "title": "Funding Directory: Instrumentl",
    "funder": "Instrumentl",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.instrumentl.com/",
    "applicationUrl": "https://www.instrumentl.com/",
    "eligibility": [
      "Grant discovery, matching, tracking, and management platform."
    ],
    "summary": "Grant discovery, matching, tracking, and management platform.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-8",
    "botId": "bot-8",
    "botName": "GrantStation",
    "title": "Funding Directory: GrantStation",
    "funder": "GrantStation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://grantstation.com/",
    "applicationUrl": "https://grantstation.com/",
    "eligibility": [
      "Subscription funding database and grant-seeking resources."
    ],
    "summary": "Subscription funding database and grant-seeking resources.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-9",
    "botId": "bot-9",
    "botName": "GrantForward",
    "title": "Funding Directory: GrantForward",
    "funder": "GrantForward",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.grantforward.com/",
    "applicationUrl": "https://www.grantforward.com/",
    "eligibility": [
      "Research funding database and recommendation platform."
    ],
    "summary": "Research funding database and recommendation platform.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-10",
    "botId": "bot-10",
    "botName": "Pivot-RP",
    "title": "Funding Directory: Pivot-RP",
    "funder": "Pivot-RP",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://pivot.proquest.com/",
    "applicationUrl": "https://pivot.proquest.com/",
    "eligibility": [
      "Subscription research funding database used by universities and institution"
    ],
    "summary": "Subscription research funding database used by universities and institutions.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-11",
    "botId": "bot-11",
    "botName": "GrantScape",
    "title": "Funding Directory: GrantScape",
    "funder": "GrantScape",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.grantscape.com/",
    "applicationUrl": "https://www.grantscape.com/",
    "eligibility": [
      "Grant prospecting and funding intelligence platform."
    ],
    "summary": "Grant prospecting and funding intelligence platform.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-12",
    "botId": "bot-12",
    "botName": "Grant Gopher",
    "title": "Funding Directory: Grant Gopher",
    "funder": "Grant Gopher",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://grantgopher.com/",
    "applicationUrl": "https://grantgopher.com/",
    "eligibility": [
      "Grant database and alerts for nonprofits."
    ],
    "summary": "Grant database and alerts for nonprofits.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-13",
    "botId": "bot-13",
    "botName": "Grantmakers.io",
    "title": "Funding Directory: Grantmakers.io",
    "funder": "Grantmakers.io",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.grantmakers.io/",
    "applicationUrl": "https://www.grantmakers.io/",
    "eligibility": [
      "Searchable foundation and nonprofit data."
    ],
    "summary": "Searchable foundation and nonprofit data.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-14",
    "botId": "bot-14",
    "botName": "Inside Philanthropy Grant Finder",
    "title": "Funding Directory: Inside Philanthropy Grant Finder",
    "funder": "Inside Philanthropy Grant Finder",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://www.insidephilanthropy.com/find-a-grant",
    "applicationUrl": "https://www.insidephilanthropy.com/find-a-grant",
    "eligibility": [
      "Subscription funder intelligence and grant-finder resource."
    ],
    "summary": "Subscription funder intelligence and grant-finder resource.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-15",
    "botId": "bot-15",
    "botName": "Philanthropy News Digest RFPs",
    "title": "Funding Directory: Philanthropy News Digest RFPs",
    "funder": "Philanthropy News Digest RFPs",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://philanthropynewsdigest.org/rfps",
    "applicationUrl": "https://philanthropynewsdigest.org/rfps",
    "eligibility": [
      "Foundation and nonprofit requests for proposals."
    ],
    "summary": "Foundation and nonprofit requests for proposals.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-16",
    "botId": "bot-16",
    "botName": "Council on Foundations Community Foundation Locator",
    "title": "Funding Directory: Council on Foundations Community Foundation Locator",
    "funder": "Council on Foundations Community Foundation Locator",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "1. Core Grant Databases and Aggregators",
    "sourceUrl": "https://cof.org/community-foundation-locator",
    "applicationUrl": "https://cof.org/community-foundation-locator",
    "eligibility": [
      "Directory of community foundations."
    ],
    "summary": "Directory of community foundations.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-17",
    "botId": "bot-17",
    "botName": "SAM.gov Assistance Listings",
    "title": "Funding Directory: SAM.gov Assistance Listings",
    "funder": "SAM.gov Assistance Listings",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://sam.gov/content/assistance-listings",
    "applicationUrl": "https://sam.gov/content/assistance-listings",
    "eligibility": [
      "Federal assistance program listings."
    ],
    "summary": "Federal assistance program listings.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-18",
    "botId": "bot-18",
    "botName": "SAM.gov Contract Opportunities",
    "title": "Funding Directory: SAM.gov Contract Opportunities",
    "funder": "SAM.gov Contract Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://sam.gov/content/opportunities",
    "applicationUrl": "https://sam.gov/content/opportunities",
    "eligibility": [
      "Federal procurement and contracting opportunities."
    ],
    "summary": "Federal procurement and contracting opportunities.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-19",
    "botId": "bot-19",
    "botName": "USAspending",
    "title": "Funding Directory: USAspending",
    "funder": "USAspending",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.usaspending.gov/",
    "applicationUrl": "https://www.usaspending.gov/",
    "eligibility": [
      "Federal award, grant, loan, and contract data."
    ],
    "summary": "Federal award, grant, loan, and contract data.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-20",
    "botId": "bot-20",
    "botName": "Federal Register",
    "title": "Funding Directory: Federal Register",
    "funder": "Federal Register",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.federalregister.gov/",
    "applicationUrl": "https://www.federalregister.gov/",
    "eligibility": [
      "Official federal notices, including funding announcements and rules."
    ],
    "summary": "Official federal notices, including funding announcements and rules.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-21",
    "botId": "bot-21",
    "botName": "NIH Grants and Funding",
    "title": "Funding Directory: NIH Grants and Funding",
    "funder": "NIH Grants and Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://grants.nih.gov/",
    "applicationUrl": "https://grants.nih.gov/",
    "eligibility": [
      "Biomedical and health research funding."
    ],
    "summary": "Biomedical and health research funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-22",
    "botId": "bot-22",
    "botName": "NIH Guide for Grants and Contracts",
    "title": "Funding Directory: NIH Guide for Grants and Contracts",
    "funder": "NIH Guide for Grants and Contracts",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://grants.nih.gov/funding/searchguide/index.html",
    "applicationUrl": "https://grants.nih.gov/funding/searchguide/index.html",
    "eligibility": [
      "NIH funding announcements, notices, and policies."
    ],
    "summary": "NIH funding announcements, notices, and policies.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-23",
    "botId": "bot-23",
    "botName": "NSF Funding",
    "title": "Funding Directory: NSF Funding",
    "funder": "NSF Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.nsf.gov/funding",
    "applicationUrl": "https://www.nsf.gov/funding",
    "eligibility": [
      "Science, engineering, education, and research opportunities."
    ],
    "summary": "Science, engineering, education, and research opportunities.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-24",
    "botId": "bot-24",
    "botName": "HRSA Find Funding",
    "title": "Funding Directory: HRSA Find Funding",
    "funder": "HRSA Find Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.hrsa.gov/grants/find-funding",
    "applicationUrl": "https://www.hrsa.gov/grants/find-funding",
    "eligibility": [
      "Health workforce and health-service grants."
    ],
    "summary": "Health workforce and health-service grants.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-25",
    "botId": "bot-25",
    "botName": "SAMHSA Grants",
    "title": "Funding Directory: SAMHSA Grants",
    "funder": "SAMHSA Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.samhsa.gov/grants",
    "applicationUrl": "https://www.samhsa.gov/grants",
    "eligibility": [
      "Mental health and substance-use funding."
    ],
    "summary": "Mental health and substance-use funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-26",
    "botId": "bot-26",
    "botName": "CDC Grants",
    "title": "Funding Directory: CDC Grants",
    "funder": "CDC Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.cdc.gov/grants/",
    "applicationUrl": "https://www.cdc.gov/grants/",
    "eligibility": [
      "Public-health grants and cooperative agreements."
    ],
    "summary": "Public-health grants and cooperative agreements.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-27",
    "botId": "bot-27",
    "botName": "ACF Grants and Funding",
    "title": "Funding Directory: ACF Grants and Funding",
    "funder": "ACF Grants and Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.acf.hhs.gov/grants",
    "applicationUrl": "https://www.acf.hhs.gov/grants",
    "eligibility": [
      "Children, families, human services, and community programs."
    ],
    "summary": "Children, families, human services, and community programs.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-28",
    "botId": "bot-28",
    "botName": "ACL Funding Opportunities",
    "title": "Funding Directory: ACL Funding Opportunities",
    "funder": "ACL Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://acl.gov/grants/open-opportunities",
    "applicationUrl": "https://acl.gov/grants/open-opportunities",
    "eligibility": [
      "Aging and disability programs."
    ],
    "summary": "Aging and disability programs.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-29",
    "botId": "bot-29",
    "botName": "DOL Employment and Training Administration Grants",
    "title": "Funding Directory: DOL Employment and Training Administration Grants",
    "funder": "DOL Employment and Training Administration Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.dol.gov/agencies/eta/grants",
    "applicationUrl": "https://www.dol.gov/agencies/eta/grants",
    "eligibility": [
      "Workforce development, apprenticeship, and employment grants."
    ],
    "summary": "Workforce development, apprenticeship, and employment grants.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-30",
    "botId": "bot-30",
    "botName": "DOL Office of Disability Employment Policy",
    "title": "Funding Directory: DOL Office of Disability Employment Policy",
    "funder": "DOL Office of Disability Employment Policy",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.dol.gov/agencies/odep/program-areas/grants",
    "applicationUrl": "https://www.dol.gov/agencies/odep/program-areas/grants",
    "eligibility": [
      "Disability-employment grants and initiatives."
    ],
    "summary": "Disability-employment grants and initiatives.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-31",
    "botId": "bot-31",
    "botName": "Department of Education Grants",
    "title": "Funding Directory: Department of Education Grants",
    "funder": "Department of Education Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.ed.gov/grants-and-programs",
    "applicationUrl": "https://www.ed.gov/grants-and-programs",
    "eligibility": [
      "Education funding programs and competitions."
    ],
    "summary": "Education funding programs and competitions.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-32",
    "botId": "bot-32",
    "botName": "Institute of Education Sciences Funding",
    "title": "Funding Directory: Institute of Education Sciences Funding",
    "funder": "Institute of Education Sciences Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://ies.ed.gov/funding",
    "applicationUrl": "https://ies.ed.gov/funding",
    "eligibility": [
      "Education research and evaluation funding."
    ],
    "summary": "Education research and evaluation funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-33",
    "botId": "bot-33",
    "botName": "Department of Justice Grants",
    "title": "Funding Directory: Department of Justice Grants",
    "funder": "Department of Justice Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.justice.gov/grants",
    "applicationUrl": "https://www.justice.gov/grants",
    "eligibility": [
      "Justice-related grants and resources."
    ],
    "summary": "Justice-related grants and resources.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-34",
    "botId": "bot-34",
    "botName": "Office of Justice Programs Funding",
    "title": "Funding Directory: Office of Justice Programs Funding",
    "funder": "Office of Justice Programs Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.ojp.gov/funding",
    "applicationUrl": "https://www.ojp.gov/funding",
    "eligibility": [
      "Criminal justice, victim services, reentry, and public safety funding."
    ],
    "summary": "Criminal justice, victim services, reentry, and public safety funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-35",
    "botId": "bot-35",
    "botName": "Bureau of Justice Assistance Funding",
    "title": "Funding Directory: Bureau of Justice Assistance Funding",
    "funder": "Bureau of Justice Assistance Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://bja.ojp.gov/funding",
    "applicationUrl": "https://bja.ojp.gov/funding",
    "eligibility": [
      "State, local, tribal, and community justice funding."
    ],
    "summary": "State, local, tribal, and community justice funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-36",
    "botId": "bot-36",
    "botName": "Office for Victims of Crime Funding",
    "title": "Funding Directory: Office for Victims of Crime Funding",
    "funder": "Office for Victims of Crime Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://ovc.ojp.gov/funding",
    "applicationUrl": "https://ovc.ojp.gov/funding",
    "eligibility": [
      "Victim services and assistance funding."
    ],
    "summary": "Victim services and assistance funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-37",
    "botId": "bot-37",
    "botName": "Office of Juvenile Justice and Delinquency Prevention Funding",
    "title": "Funding Directory: Office of Juvenile Justice and Delinquency Prevention Funding",
    "funder": "Office of Juvenile Justice and Delinquency Prevention Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://ojjdp.ojp.gov/funding",
    "applicationUrl": "https://ojjdp.ojp.gov/funding",
    "eligibility": [
      "Youth justice and prevention funding."
    ],
    "summary": "Youth justice and prevention funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-38",
    "botId": "bot-38",
    "botName": "EPA Grants",
    "title": "Funding Directory: EPA Grants",
    "funder": "EPA Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.epa.gov/grants",
    "applicationUrl": "https://www.epa.gov/grants",
    "eligibility": [
      "Environmental protection and community grants."
    ],
    "summary": "Environmental protection and community grants.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-39",
    "botId": "bot-39",
    "botName": "FEMA Grants",
    "title": "Funding Directory: FEMA Grants",
    "funder": "FEMA Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.fema.gov/grants",
    "applicationUrl": "https://www.fema.gov/grants",
    "eligibility": [
      "Emergency management, preparedness, and hazard mitigation grants."
    ],
    "summary": "Emergency management, preparedness, and hazard mitigation grants.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-40",
    "botId": "bot-40",
    "botName": "HUD Funding Opportunities",
    "title": "Funding Directory: HUD Funding Opportunities",
    "funder": "HUD Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.hud.gov/grants",
    "applicationUrl": "https://www.hud.gov/grants",
    "eligibility": [
      "Housing and community-development funding."
    ],
    "summary": "Housing and community-development funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-41",
    "botId": "bot-41",
    "botName": "USDA Agricultural Marketing Service Grants",
    "title": "Funding Directory: USDA Agricultural Marketing Service Grants",
    "funder": "USDA Agricultural Marketing Service Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.ams.usda.gov/services/grants",
    "applicationUrl": "https://www.ams.usda.gov/services/grants",
    "eligibility": [
      "Agriculture and food-system grants."
    ],
    "summary": "Agriculture and food-system grants.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-42",
    "botId": "bot-42",
    "botName": "USDA Rural Development Programs and Services",
    "title": "Funding Directory: USDA Rural Development Programs and Services",
    "funder": "USDA Rural Development Programs and Services",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.rd.usda.gov/programs-services",
    "applicationUrl": "https://www.rd.usda.gov/programs-services",
    "eligibility": [
      "Rural business, housing, utilities, and community funding."
    ],
    "summary": "Rural business, housing, utilities, and community funding.",
    "extractedAt": "2026-08-31T02:52:04.187Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-43",
    "botId": "bot-43",
    "botName": "USDA NIFA Funding Opportunities",
    "title": "Funding Directory: USDA NIFA Funding Opportunities",
    "funder": "USDA NIFA Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.nifa.usda.gov/grants/funding-opportunities",
    "applicationUrl": "https://www.nifa.usda.gov/grants/funding-opportunities",
    "eligibility": [
      "Agricultural research, education, and extension grants."
    ],
    "summary": "Agricultural research, education, and extension grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-44",
    "botId": "bot-44",
    "botName": "SBA Grants",
    "title": "Funding Directory: SBA Grants",
    "funder": "SBA Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.sba.gov/funding-programs/grants",
    "applicationUrl": "https://www.sba.gov/funding-programs/grants",
    "eligibility": [
      "Small-business-related grant programs and guidance."
    ],
    "summary": "Small-business-related grant programs and guidance.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-45",
    "botId": "bot-45",
    "botName": "SBIR/STTR",
    "title": "Funding Directory: SBIR/STTR",
    "funder": "SBIR/STTR",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.sbir.gov/funding",
    "applicationUrl": "https://www.sbir.gov/funding",
    "eligibility": [
      "Federal innovation funding for small businesses."
    ],
    "summary": "Federal innovation funding for small businesses.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-46",
    "botId": "bot-46",
    "botName": "Department of Energy Funding Opportunities",
    "title": "Funding Directory: Department of Energy Funding Opportunities",
    "funder": "Department of Energy Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.energy.gov/funding-financing",
    "applicationUrl": "https://www.energy.gov/funding-financing",
    "eligibility": [
      "Energy research, infrastructure, and innovation funding."
    ],
    "summary": "Energy research, infrastructure, and innovation funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-47",
    "botId": "bot-47",
    "botName": "Office of Energy Efficiency and Renewable Energy Funding",
    "title": "Funding Directory: Office of Energy Efficiency and Renewable Energy Funding",
    "funder": "Office of Energy Efficiency and Renewable Energy Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.energy.gov/eere/funding/eere-funding-opportunities",
    "applicationUrl": "https://www.energy.gov/eere/funding/eere-funding-opportunities",
    "eligibility": [
      "Clean-energy and efficiency funding."
    ],
    "summary": "Clean-energy and efficiency funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-48",
    "botId": "bot-48",
    "botName": "ARPA-E Funding Opportunities",
    "title": "Funding Directory: ARPA-E Funding Opportunities",
    "funder": "ARPA-E Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://arpa-e.energy.gov/technologies/funding-opportunities",
    "applicationUrl": "https://arpa-e.energy.gov/technologies/funding-opportunities",
    "eligibility": [
      "Advanced energy technology funding."
    ],
    "summary": "Advanced energy technology funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-49",
    "botId": "bot-49",
    "botName": "Department of Transportation Grants",
    "title": "Funding Directory: Department of Transportation Grants",
    "funder": "Department of Transportation Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.transportation.gov/grants",
    "applicationUrl": "https://www.transportation.gov/grants",
    "eligibility": [
      "Transportation and infrastructure grants."
    ],
    "summary": "Transportation and infrastructure grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-50",
    "botId": "bot-50",
    "botName": "Federal Transit Administration Funding",
    "title": "Funding Directory: Federal Transit Administration Funding",
    "funder": "Federal Transit Administration Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.transit.dot.gov/funding/grants",
    "applicationUrl": "https://www.transit.dot.gov/funding/grants",
    "eligibility": [
      "Public transportation grants."
    ],
    "summary": "Public transportation grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-51",
    "botId": "bot-51",
    "botName": "Economic Development Administration Funding",
    "title": "Funding Directory: Economic Development Administration Funding",
    "funder": "Economic Development Administration Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.eda.gov/funding/programs",
    "applicationUrl": "https://www.eda.gov/funding/programs",
    "eligibility": [
      "Regional economic-development funding."
    ],
    "summary": "Regional economic-development funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-52",
    "botId": "bot-52",
    "botName": "National Endowment for the Arts Grants",
    "title": "Funding Directory: National Endowment for the Arts Grants",
    "funder": "National Endowment for the Arts Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.arts.gov/grants",
    "applicationUrl": "https://www.arts.gov/grants",
    "eligibility": [
      "Arts organizations and individual creative opportunities."
    ],
    "summary": "Arts organizations and individual creative opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-53",
    "botId": "bot-53",
    "botName": "National Endowment for the Humanities Grants",
    "title": "Funding Directory: National Endowment for the Humanities Grants",
    "funder": "National Endowment for the Humanities Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.neh.gov/grants",
    "applicationUrl": "https://www.neh.gov/grants",
    "eligibility": [
      "Humanities projects, research, preservation, and education."
    ],
    "summary": "Humanities projects, research, preservation, and education.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-54",
    "botId": "bot-54",
    "botName": "Institute of Museum and Library Services Grants",
    "title": "Funding Directory: Institute of Museum and Library Services Grants",
    "funder": "Institute of Museum and Library Services Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.imls.gov/grants",
    "applicationUrl": "https://www.imls.gov/grants",
    "eligibility": [
      "Museum and library funding."
    ],
    "summary": "Museum and library funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-55",
    "botId": "bot-55",
    "botName": "National Historical Publications and Records Commission",
    "title": "Funding Directory: National Historical Publications and Records Commission",
    "funder": "National Historical Publications and Records Commission",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.archives.gov/nhprc/announcement",
    "applicationUrl": "https://www.archives.gov/nhprc/announcement",
    "eligibility": [
      "Historical records and archival project grants."
    ],
    "summary": "Historical records and archival project grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-56",
    "botId": "bot-56",
    "botName": "AmeriCorps Funding Opportunities",
    "title": "Funding Directory: AmeriCorps Funding Opportunities",
    "funder": "AmeriCorps Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://americorps.gov/partner/funding-opportunities",
    "applicationUrl": "https://americorps.gov/partner/funding-opportunities",
    "eligibility": [
      "National service and volunteer-program funding."
    ],
    "summary": "National service and volunteer-program funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-57",
    "botId": "bot-57",
    "botName": "National Oceanic and Atmospheric Administration Funding",
    "title": "Funding Directory: National Oceanic and Atmospheric Administration Funding",
    "funder": "National Oceanic and Atmospheric Administration Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.noaa.gov/office-education/funding-opportunities",
    "applicationUrl": "https://www.noaa.gov/office-education/funding-opportunities",
    "eligibility": [
      "Ocean, climate, coastal, and education funding."
    ],
    "summary": "Ocean, climate, coastal, and education funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-58",
    "botId": "bot-58",
    "botName": "National Fish and Wildlife Foundation Grants",
    "title": "Funding Directory: National Fish and Wildlife Foundation Grants",
    "funder": "National Fish and Wildlife Foundation Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "2. Federal Government and Agency Funding",
    "sourceUrl": "https://www.nfwf.org/apply-grant",
    "applicationUrl": "https://www.nfwf.org/apply-grant",
    "eligibility": [
      "Conservation funding from public-private partnerships."
    ],
    "summary": "Conservation funding from public-private partnerships.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-59",
    "botId": "bot-59",
    "botName": "State government grant portals",
    "title": "Funding Directory: State government grant portals",
    "funder": "State government grant portals",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://www.usa.gov/state-governments",
    "applicationUrl": "https://www.usa.gov/state-governments",
    "eligibility": [
      "Use the state directory to locate state agency funding pages."
    ],
    "summary": "Use the state directory to locate state agency funding pages.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-60",
    "botId": "bot-60",
    "botName": "Local city and county government websites",
    "title": "Funding Directory: Local city and county government websites",
    "funder": "Local city and county government websites",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://www.usa.gov/local-governments",
    "applicationUrl": "https://www.usa.gov/local-governments",
    "eligibility": [
      "Locate municipal and county grant, procurement, and community-development p"
    ],
    "summary": "Locate municipal and county grant, procurement, and community-development pages.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-61",
    "botId": "bot-61",
    "botName": "CareerOneStop Local Workforce Development Boards",
    "title": "Funding Directory: CareerOneStop Local Workforce Development Boards",
    "funder": "CareerOneStop Local Workforce Development Boards",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://www.careeronestop.org/LocalHelp/WorkforceDevelopment/find-workforce-development-boards.aspx",
    "applicationUrl": "https://www.careeronestop.org/LocalHelp/WorkforceDevelopment/find-workforce-development-boards.aspx",
    "eligibility": [
      "Find local workforce boards and WIOA contacts."
    ],
    "summary": "Find local workforce boards and WIOA contacts.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-62",
    "botId": "bot-62",
    "botName": "National Association of Counties",
    "title": "Funding Directory: National Association of Counties",
    "funder": "National Association of Counties",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://www.naco.org/",
    "applicationUrl": "https://www.naco.org/",
    "eligibility": [
      "County programs, policy, and funding resources."
    ],
    "summary": "County programs, policy, and funding resources.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-63",
    "botId": "bot-63",
    "botName": "National League of Cities",
    "title": "Funding Directory: National League of Cities",
    "funder": "National League of Cities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://www.nlc.org/",
    "applicationUrl": "https://www.nlc.org/",
    "eligibility": [
      "Municipal funding and grant resources."
    ],
    "summary": "Municipal funding and grant resources.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-64",
    "botId": "bot-64",
    "botName": "Council of State Community Development Agencies",
    "title": "Funding Directory: Council of State Community Development Agencies",
    "funder": "Council of State Community Development Agencies",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "3. State, Local, and Regional Sources",
    "sourceUrl": "https://coscda.org/",
    "applicationUrl": "https://coscda.org/",
    "eligibility": [
      "State community-development agencies and resources."
    ],
    "summary": "State community-development agencies and resources.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-65",
    "botId": "bot-65",
    "botName": "Walmart Local Community Grants",
    "title": "Funding Directory: Walmart Local Community Grants",
    "funder": "Walmart Local Community Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://walmart.org/how-we-give/local-community-grants",
    "applicationUrl": "https://walmart.org/how-we-give/local-community-grants",
    "eligibility": [
      "Local community nonprofit grants."
    ],
    "summary": "Local community nonprofit grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-66",
    "botId": "bot-66",
    "botName": "Bank of America Charitable Foundation",
    "title": "Funding Directory: Bank of America Charitable Foundation",
    "funder": "Bank of America Charitable Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://about.bankofamerica.com/en/making-an-impact/charitable-foundation-funding",
    "applicationUrl": "https://about.bankofamerica.com/en/making-an-impact/charitable-foundation-funding",
    "eligibility": [
      "Economic mobility and nonprofit funding."
    ],
    "summary": "Economic mobility and nonprofit funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-67",
    "botId": "bot-67",
    "botName": "JPMorganChase Community Impact",
    "title": "Funding Directory: JPMorganChase Community Impact",
    "funder": "JPMorganChase Community Impact",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.jpmorganchase.com/impact",
    "applicationUrl": "https://www.jpmorganchase.com/impact",
    "eligibility": [
      "Economic opportunity and community investment."
    ],
    "summary": "Economic opportunity and community investment.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-68",
    "botId": "bot-68",
    "botName": "Wells Fargo Foundation",
    "title": "Funding Directory: Wells Fargo Foundation",
    "funder": "Wells Fargo Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.wellsfargo.com/about/corporate-responsibility/community-giving/",
    "applicationUrl": "https://www.wellsfargo.com/about/corporate-responsibility/community-giving/",
    "eligibility": [
      "Housing, small business, financial health, and community funding."
    ],
    "summary": "Housing, small business, financial health, and community funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-69",
    "botId": "bot-69",
    "botName": "Citi Foundation",
    "title": "Funding Directory: Citi Foundation",
    "funder": "Citi Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.citigroup.com/global/foundation",
    "applicationUrl": "https://www.citigroup.com/global/foundation",
    "eligibility": [
      "Youth, economic opportunity, and community programs."
    ],
    "summary": "Youth, economic opportunity, and community programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-70",
    "botId": "bot-70",
    "botName": "Google.org",
    "title": "Funding Directory: Google.org",
    "funder": "Google.org",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.google.org/",
    "applicationUrl": "https://www.google.org/",
    "eligibility": [
      "Technology and social-impact grants."
    ],
    "summary": "Technology and social-impact grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-71",
    "botId": "bot-71",
    "botName": "Microsoft Nonprofits",
    "title": "Funding Directory: Microsoft Nonprofits",
    "funder": "Microsoft Nonprofits",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.microsoft.com/en-us/nonprofits",
    "applicationUrl": "https://www.microsoft.com/en-us/nonprofits",
    "eligibility": [
      "Technology grants and nonprofit offers."
    ],
    "summary": "Technology grants and nonprofit offers.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-72",
    "botId": "bot-72",
    "botName": "Amazon Community Giving",
    "title": "Funding Directory: Amazon Community Giving",
    "funder": "Amazon Community Giving",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.aboutamazon.com/impact/community",
    "applicationUrl": "https://www.aboutamazon.com/impact/community",
    "eligibility": [
      "Community investment and nonprofit programs."
    ],
    "summary": "Community investment and nonprofit programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-73",
    "botId": "bot-73",
    "botName": "Target Community Giving",
    "title": "Funding Directory: Target Community Giving",
    "funder": "Target Community Giving",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://corporate.target.com/sustainability-governance/communities",
    "applicationUrl": "https://corporate.target.com/sustainability-governance/communities",
    "eligibility": [
      "Community and nonprofit support programs."
    ],
    "summary": "Community and nonprofit support programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-74",
    "botId": "bot-74",
    "botName": "The Home Depot Foundation",
    "title": "Funding Directory: The Home Depot Foundation",
    "funder": "The Home Depot Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://corporate.homedepot.com/page/home-depot-foundation",
    "applicationUrl": "https://corporate.homedepot.com/page/home-depot-foundation",
    "eligibility": [
      "Veteran housing and community improvement grants."
    ],
    "summary": "Veteran housing and community improvement grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-75",
    "botId": "bot-75",
    "botName": "Lowe's Hometowns",
    "title": "Funding Directory: Lowe's Hometowns",
    "funder": "Lowe's Hometowns",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://corporate.lowes.com/our-responsibilities/lowes-hometowns",
    "applicationUrl": "https://corporate.lowes.com/our-responsibilities/lowes-hometowns",
    "eligibility": [
      "Community improvement projects."
    ],
    "summary": "Community improvement projects.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-76",
    "botId": "bot-76",
    "botName": "Coca-Cola Foundation",
    "title": "Funding Directory: Coca-Cola Foundation",
    "funder": "Coca-Cola Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.coca-colacompany.com/social-impact/the-coca-cola-foundation",
    "applicationUrl": "https://www.coca-colacompany.com/social-impact/the-coca-cola-foundation",
    "eligibility": [
      "Community and global social-impact funding."
    ],
    "summary": "Community and global social-impact funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-77",
    "botId": "bot-77",
    "botName": "PepsiCo Foundation",
    "title": "Funding Directory: PepsiCo Foundation",
    "funder": "PepsiCo Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.pepsico.com/our-impact/pepsico-foundation",
    "applicationUrl": "https://www.pepsico.com/our-impact/pepsico-foundation",
    "eligibility": [
      "Food security, water, and economic opportunity."
    ],
    "summary": "Food security, water, and economic opportunity.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-78",
    "botId": "bot-78",
    "botName": "Ford Foundation",
    "title": "Funding Directory: Ford Foundation",
    "funder": "Ford Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.fordfoundation.org/work/our-grants/",
    "applicationUrl": "https://www.fordfoundation.org/work/our-grants/",
    "eligibility": [
      "Social justice and institutional funding."
    ],
    "summary": "Social justice and institutional funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-79",
    "botId": "bot-79",
    "botName": "Kresge Foundation",
    "title": "Funding Directory: Kresge Foundation",
    "funder": "Kresge Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://kresge.org/grants-social-investments/",
    "applicationUrl": "https://kresge.org/grants-social-investments/",
    "eligibility": [
      "Cities, health, arts, education, and human services."
    ],
    "summary": "Cities, health, arts, education, and human services.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-80",
    "botId": "bot-80",
    "botName": "Robert Wood Johnson Foundation",
    "title": "Funding Directory: Robert Wood Johnson Foundation",
    "funder": "Robert Wood Johnson Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.rwjf.org/en/grants.html",
    "applicationUrl": "https://www.rwjf.org/en/grants.html",
    "eligibility": [
      "Health equity and public-health funding."
    ],
    "summary": "Health equity and public-health funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-81",
    "botId": "bot-81",
    "botName": "W.K. Kellogg Foundation",
    "title": "Funding Directory: W.K. Kellogg Foundation",
    "funder": "W.K. Kellogg Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.wkkf.org/grantseekers/",
    "applicationUrl": "https://www.wkkf.org/grantseekers/",
    "eligibility": [
      "Children, families, racial equity, and communities."
    ],
    "summary": "Children, families, racial equity, and communities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-82",
    "botId": "bot-82",
    "botName": "MacArthur Foundation",
    "title": "Funding Directory: MacArthur Foundation",
    "funder": "MacArthur Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.macfound.org/programs/",
    "applicationUrl": "https://www.macfound.org/programs/",
    "eligibility": [
      "Global and domestic grantmaking programs."
    ],
    "summary": "Global and domestic grantmaking programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-83",
    "botId": "bot-83",
    "botName": "Rockefeller Foundation",
    "title": "Funding Directory: Rockefeller Foundation",
    "funder": "Rockefeller Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.rockefellerfoundation.org/grants/",
    "applicationUrl": "https://www.rockefellerfoundation.org/grants/",
    "eligibility": [
      "Climate, health, food, and economic opportunity."
    ],
    "summary": "Climate, health, food, and economic opportunity.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-84",
    "botId": "bot-84",
    "botName": "Bloomberg Philanthropies",
    "title": "Funding Directory: Bloomberg Philanthropies",
    "funder": "Bloomberg Philanthropies",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.bloomberg.org/",
    "applicationUrl": "https://www.bloomberg.org/",
    "eligibility": [
      "Cities, public health, arts, education, and environment."
    ],
    "summary": "Cities, public health, arts, education, and environment.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-85",
    "botId": "bot-85",
    "botName": "Open Society Foundations",
    "title": "Funding Directory: Open Society Foundations",
    "funder": "Open Society Foundations",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.opensocietyfoundations.org/grants",
    "applicationUrl": "https://www.opensocietyfoundations.org/grants",
    "eligibility": [
      "Rights, justice, democracy, and equity funding."
    ],
    "summary": "Rights, justice, democracy, and equity funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-86",
    "botId": "bot-86",
    "botName": "Surdna Foundation",
    "title": "Funding Directory: Surdna Foundation",
    "funder": "Surdna Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://surdna.org/grants/",
    "applicationUrl": "https://surdna.org/grants/",
    "eligibility": [
      "Social justice, arts, and inclusive economies."
    ],
    "summary": "Social justice, arts, and inclusive economies.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-87",
    "botId": "bot-87",
    "botName": "Lumina Foundation",
    "title": "Funding Directory: Lumina Foundation",
    "funder": "Lumina Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.luminafoundation.org/grants/",
    "applicationUrl": "https://www.luminafoundation.org/grants/",
    "eligibility": [
      "Postsecondary education and workforce outcomes."
    ],
    "summary": "Postsecondary education and workforce outcomes.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-88",
    "botId": "bot-88",
    "botName": "Annie E. Casey Foundation",
    "title": "Funding Directory: Annie E. Casey Foundation",
    "funder": "Annie E. Casey Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "4. Corporate and Private Foundation Opportunities",
    "sourceUrl": "https://www.aecf.org/work/grant-making",
    "applicationUrl": "https://www.aecf.org/work/grant-making",
    "eligibility": [
      "Children, families, youth, and community development."
    ],
    "summary": "Children, families, youth, and community development.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-89",
    "botId": "bot-89",
    "botName": "Hello Alice Grants",
    "title": "Funding Directory: Hello Alice Grants",
    "funder": "Hello Alice Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://helloalice.com/grants/",
    "applicationUrl": "https://helloalice.com/grants/",
    "eligibility": [
      "Small-business grants and resources."
    ],
    "summary": "Small-business grants and resources.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-90",
    "botId": "bot-90",
    "botName": "IFundWomen Grants",
    "title": "Funding Directory: IFundWomen Grants",
    "funder": "IFundWomen Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.ifundwomen.com/grants",
    "applicationUrl": "https://www.ifundwomen.com/grants",
    "eligibility": [
      "Grants and funding resources for entrepreneurs."
    ],
    "summary": "Grants and funding resources for entrepreneurs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-91",
    "botId": "bot-91",
    "botName": "NASE Growth Grants",
    "title": "Funding Directory: NASE Growth Grants",
    "funder": "NASE Growth Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.nase.org/become-a-member/member-benefits/business-resources/growth-grants",
    "applicationUrl": "https://www.nase.org/become-a-member/member-benefits/business-resources/growth-grants",
    "eligibility": [
      "Member-based small-business growth grants."
    ],
    "summary": "Member-based small-business growth grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-92",
    "botId": "bot-92",
    "botName": "FedEx Small Business Grant Contest",
    "title": "Funding Directory: FedEx Small Business Grant Contest",
    "funder": "FedEx Small Business Grant Contest",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.fedex.com/en-us/small-business/grant-contest.html",
    "applicationUrl": "https://www.fedex.com/en-us/small-business/grant-contest.html",
    "eligibility": [
      "Periodic small-business grant competition."
    ],
    "summary": "Periodic small-business grant competition.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-93",
    "botId": "bot-93",
    "botName": "Comcast RISE",
    "title": "Funding Directory: Comcast RISE",
    "funder": "Comcast RISE",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.comcastrise.com/",
    "applicationUrl": "https://www.comcastrise.com/",
    "eligibility": [
      "Small-business support, marketing, and technology awards."
    ],
    "summary": "Small-business support, marketing, and technology awards.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-94",
    "botId": "bot-94",
    "botName": "Visa She's Next",
    "title": "Funding Directory: Visa She's Next",
    "funder": "Visa She's Next",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://usa.visa.com/run-your-business/she-next.html",
    "applicationUrl": "https://usa.visa.com/run-your-business/she-next.html",
    "eligibility": [
      "Programs and periodic grants for women entrepreneurs."
    ],
    "summary": "Programs and periodic grants for women entrepreneurs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-95",
    "botId": "bot-95",
    "botName": "Amber Grant",
    "title": "Funding Directory: Amber Grant",
    "funder": "Amber Grant",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://ambergrantsforwomen.com/",
    "applicationUrl": "https://ambergrantsforwomen.com/",
    "eligibility": [
      "Monthly and annual grants for women-owned businesses."
    ],
    "summary": "Monthly and annual grants for women-owned businesses.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-96",
    "botId": "bot-96",
    "botName": "Cartier Women's Initiative",
    "title": "Funding Directory: Cartier Women's Initiative",
    "funder": "Cartier Women's Initiative",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.cartierwomensinitiative.com/",
    "applicationUrl": "https://www.cartierwomensinitiative.com/",
    "eligibility": [
      "International awards for women impact entrepreneurs."
    ],
    "summary": "International awards for women impact entrepreneurs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-97",
    "botId": "bot-97",
    "botName": "Fast Break for Small Business",
    "title": "Funding Directory: Fast Break for Small Business",
    "funder": "Fast Break for Small Business",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.legalzoom.com/fastbreakforsmallbusiness",
    "applicationUrl": "https://www.legalzoom.com/fastbreakforsmallbusiness",
    "eligibility": [
      "Periodic small-business grants and services."
    ],
    "summary": "Periodic small-business grants and services.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-98",
    "botId": "bot-98",
    "botName": "National Black MBA Association Scale-Up Pitch Challenge",
    "title": "Funding Directory: National Black MBA Association Scale-Up Pitch Challenge",
    "funder": "National Black MBA Association Scale-Up Pitch Challenge",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://nbmbaa.org/scale-up-pitch-challenge/",
    "applicationUrl": "https://nbmbaa.org/scale-up-pitch-challenge/",
    "eligibility": [
      "Pitch competition and funding for Black entrepreneurs."
    ],
    "summary": "Pitch competition and funding for Black entrepreneurs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-99",
    "botId": "bot-99",
    "botName": "Black Ambition Prize",
    "title": "Funding Directory: Black Ambition Prize",
    "funder": "Black Ambition Prize",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://blackambitionprize.com/",
    "applicationUrl": "https://blackambitionprize.com/",
    "eligibility": [
      "Funding and support for underrepresented founders."
    ],
    "summary": "Funding and support for underrepresented founders.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-100",
    "botId": "bot-100",
    "botName": "SoGal Black Founder Startup Grant",
    "title": "Funding Directory: SoGal Black Founder Startup Grant",
    "funder": "SoGal Black Founder Startup Grant",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "5. Small Business, Entrepreneurship, and Innovation",
    "sourceUrl": "https://www.iamsogal.com/black-founder-startup-grant/",
    "applicationUrl": "https://www.iamsogal.com/black-founder-startup-grant/",
    "eligibility": [
      "Grant opportunity for Black women and nonbinary founders."
    ],
    "summary": "Grant opportunity for Black women and nonbinary founders.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-101",
    "botId": "bot-101",
    "botName": "fundsforNGOs",
    "title": "Funding Directory: fundsforNGOs",
    "funder": "fundsforNGOs",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.fundsforngos.org/",
    "applicationUrl": "https://www.fundsforngos.org/",
    "eligibility": [
      "Global NGO grants, calls for proposals, and donor resources."
    ],
    "summary": "Global NGO grants, calls for proposals, and donor resources.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-102",
    "botId": "bot-102",
    "botName": "Opportunities for Youth",
    "title": "Funding Directory: Opportunities for Youth",
    "funder": "Opportunities for Youth",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://opportunitiesforyouth.org/",
    "applicationUrl": "https://opportunitiesforyouth.org/",
    "eligibility": [
      "Global youth grants, fellowships, scholarships, and competitions."
    ],
    "summary": "Global youth grants, fellowships, scholarships, and competitions.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-103",
    "botId": "bot-103",
    "botName": "Devex Funding",
    "title": "Funding Directory: Devex Funding",
    "funder": "Devex Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.devex.com/funding",
    "applicationUrl": "https://www.devex.com/funding",
    "eligibility": [
      "International development funding and procurement intelligence."
    ],
    "summary": "International development funding and procurement intelligence.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-104",
    "botId": "bot-104",
    "botName": "Terra Viva Grants Directory",
    "title": "Funding Directory: Terra Viva Grants Directory",
    "funder": "Terra Viva Grants Directory",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.terravivagrants.org/",
    "applicationUrl": "https://www.terravivagrants.org/",
    "eligibility": [
      "International environment, agriculture, energy, and natural-resource grants"
    ],
    "summary": "International environment, agriculture, energy, and natural-resource grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-105",
    "botId": "bot-105",
    "botName": "UN Partner Portal",
    "title": "Funding Directory: UN Partner Portal",
    "funder": "UN Partner Portal",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.unpartnerportal.org/",
    "applicationUrl": "https://www.unpartnerportal.org/",
    "eligibility": [
      "UN partnership and civil-society opportunities."
    ],
    "summary": "UN partnership and civil-society opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-106",
    "botId": "bot-106",
    "botName": "UN Global Marketplace",
    "title": "Funding Directory: UN Global Marketplace",
    "funder": "UN Global Marketplace",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.ungm.org/",
    "applicationUrl": "https://www.ungm.org/",
    "eligibility": [
      "UN procurement opportunities."
    ],
    "summary": "UN procurement opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-107",
    "botId": "bot-107",
    "botName": "European Commission Funding and Tenders Portal",
    "title": "Funding Directory: European Commission Funding and Tenders Portal",
    "funder": "European Commission Funding and Tenders Portal",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home",
    "applicationUrl": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home",
    "eligibility": [
      "European Union grants and tenders."
    ],
    "summary": "European Union grants and tenders.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-108",
    "botId": "bot-108",
    "botName": "UK Find a Grant",
    "title": "Funding Directory: UK Find a Grant",
    "funder": "UK Find a Grant",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.find-government-grants.service.gov.uk/",
    "applicationUrl": "https://www.find-government-grants.service.gov.uk/",
    "eligibility": [
      "United Kingdom government grant search."
    ],
    "summary": "United Kingdom government grant search.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-109",
    "botId": "bot-109",
    "botName": "Canada Funding Programs",
    "title": "Funding Directory: Canada Funding Programs",
    "funder": "Canada Funding Programs",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.canada.ca/en/government/grants-funding.html",
    "applicationUrl": "https://www.canada.ca/en/government/grants-funding.html",
    "eligibility": [
      "Canadian federal grants and funding programs."
    ],
    "summary": "Canadian federal grants and funding programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-110",
    "botId": "bot-110",
    "botName": "Global Innovation Fund",
    "title": "Funding Directory: Global Innovation Fund",
    "funder": "Global Innovation Fund",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.globalinnovation.fund/apply-for-funding",
    "applicationUrl": "https://www.globalinnovation.fund/apply-for-funding",
    "eligibility": [
      "Development innovation funding."
    ],
    "summary": "Development innovation funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-111",
    "botId": "bot-111",
    "botName": "Grand Challenges",
    "title": "Funding Directory: Grand Challenges",
    "funder": "Grand Challenges",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://grandchallenges.org/grant-opportunities/",
    "applicationUrl": "https://grandchallenges.org/grant-opportunities/",
    "eligibility": [
      "Global health and development grant challenges."
    ],
    "summary": "Global health and development grant challenges.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-112",
    "botId": "bot-112",
    "botName": "MIT Solve",
    "title": "Funding Directory: MIT Solve",
    "funder": "MIT Solve",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://solve.mit.edu/challenges",
    "applicationUrl": "https://solve.mit.edu/challenges",
    "eligibility": [
      "Global innovation challenges and prizes."
    ],
    "summary": "Global innovation challenges and prizes.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-113",
    "botId": "bot-113",
    "botName": "Challenge.gov",
    "title": "Funding Directory: Challenge.gov",
    "funder": "Challenge.gov",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.challenge.gov/",
    "applicationUrl": "https://www.challenge.gov/",
    "eligibility": [
      "U.S. government prize competitions and challenges."
    ],
    "summary": "U.S. government prize competitions and challenges.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-114",
    "botId": "bot-114",
    "botName": "USAID Work with USAID",
    "title": "Funding Directory: USAID Work with USAID",
    "funder": "USAID Work with USAID",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.usaid.gov/work-usaid",
    "applicationUrl": "https://www.usaid.gov/work-usaid",
    "eligibility": [
      "Grants, cooperative agreements, contracts, and partnerships."
    ],
    "summary": "Grants, cooperative agreements, contracts, and partnerships.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-115",
    "botId": "bot-115",
    "botName": "World Bank Procurement and Opportunities",
    "title": "Funding Directory: World Bank Procurement and Opportunities",
    "funder": "World Bank Procurement and Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.worldbank.org/en/about/corporate-procurement/business-opportunities",
    "applicationUrl": "https://www.worldbank.org/en/about/corporate-procurement/business-opportunities",
    "eligibility": [
      "World Bank business and procurement opportunities."
    ],
    "summary": "World Bank business and procurement opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-116",
    "botId": "bot-116",
    "botName": "African Development Bank Business Opportunities",
    "title": "Funding Directory: African Development Bank Business Opportunities",
    "funder": "African Development Bank Business Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.afdb.org/en/projects-and-operations/procurement",
    "applicationUrl": "https://www.afdb.org/en/projects-and-operations/procurement",
    "eligibility": [
      "African development procurement and consultant opportunities."
    ],
    "summary": "African development procurement and consultant opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-117",
    "botId": "bot-117",
    "botName": "Inter-American Development Bank Procurement",
    "title": "Funding Directory: Inter-American Development Bank Procurement",
    "funder": "Inter-American Development Bank Procurement",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "6. International and Global Funding",
    "sourceUrl": "https://www.iadb.org/en/how-we-can-work-together/procurement",
    "applicationUrl": "https://www.iadb.org/en/how-we-can-work-together/procurement",
    "eligibility": [
      "Latin America and Caribbean procurement opportunities."
    ],
    "summary": "Latin America and Caribbean procurement opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-118",
    "botId": "bot-118",
    "botName": "SPIN Funding Opportunities",
    "title": "Funding Directory: SPIN Funding Opportunities",
    "funder": "SPIN Funding Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://spin.infoedglobal.com/",
    "applicationUrl": "https://spin.infoedglobal.com/",
    "eligibility": [
      "Subscription research funding database."
    ],
    "summary": "Subscription research funding database.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-119",
    "botId": "bot-119",
    "botName": "Research Professional News and Funding",
    "title": "Funding Directory: Research Professional News and Funding",
    "funder": "Research Professional News and Funding",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.researchprofessional.com/",
    "applicationUrl": "https://www.researchprofessional.com/",
    "eligibility": [
      "Subscription global research funding intelligence."
    ],
    "summary": "Subscription global research funding intelligence.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-120",
    "botId": "bot-120",
    "botName": "Foundation for Food & Agriculture Research",
    "title": "Funding Directory: Foundation for Food & Agriculture Research",
    "funder": "Foundation for Food & Agriculture Research",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://foundationfar.org/grants-funding-opportunities/",
    "applicationUrl": "https://foundationfar.org/grants-funding-opportunities/",
    "eligibility": [
      "Food and agriculture research funding."
    ],
    "summary": "Food and agriculture research funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-121",
    "botId": "bot-121",
    "botName": "Spencer Foundation",
    "title": "Funding Directory: Spencer Foundation",
    "funder": "Spencer Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.spencer.org/grant_types",
    "applicationUrl": "https://www.spencer.org/grant_types",
    "eligibility": [
      "Education research grants."
    ],
    "summary": "Education research grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-122",
    "botId": "bot-122",
    "botName": "Russell Sage Foundation",
    "title": "Funding Directory: Russell Sage Foundation",
    "funder": "Russell Sage Foundation",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.russellsage.org/how-to-apply",
    "applicationUrl": "https://www.russellsage.org/how-to-apply",
    "eligibility": [
      "Social science research grants."
    ],
    "summary": "Social science research grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-123",
    "botId": "bot-123",
    "botName": "Fulbright Scholar Program",
    "title": "Funding Directory: Fulbright Scholar Program",
    "funder": "Fulbright Scholar Program",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://fulbrightscholars.org/",
    "applicationUrl": "https://fulbrightscholars.org/",
    "eligibility": [
      "International academic fellowships and awards."
    ],
    "summary": "International academic fellowships and awards.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-124",
    "botId": "bot-124",
    "botName": "Institute of International Education",
    "title": "Funding Directory: Institute of International Education",
    "funder": "Institute of International Education",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.iie.org/programs/",
    "applicationUrl": "https://www.iie.org/programs/",
    "eligibility": [
      "Scholarships, fellowships, and exchange programs."
    ],
    "summary": "Scholarships, fellowships, and exchange programs.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-125",
    "botId": "bot-125",
    "botName": "Fastweb",
    "title": "Funding Directory: Fastweb",
    "funder": "Fastweb",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.fastweb.com/",
    "applicationUrl": "https://www.fastweb.com/",
    "eligibility": [
      "Scholarship database."
    ],
    "summary": "Scholarship database.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-126",
    "botId": "bot-126",
    "botName": "Scholarships.com",
    "title": "Funding Directory: Scholarships.com",
    "funder": "Scholarships.com",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "7. Research, Education, Scholarships, and Fellowships",
    "sourceUrl": "https://www.scholarships.com/",
    "applicationUrl": "https://www.scholarships.com/",
    "eligibility": [
      "Scholarship search platform."
    ],
    "summary": "Scholarship search platform.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-127",
    "botId": "bot-127",
    "botName": "Creative Capital",
    "title": "Funding Directory: Creative Capital",
    "funder": "Creative Capital",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://creative-capital.org/award/",
    "applicationUrl": "https://creative-capital.org/award/",
    "eligibility": [
      "Artist grants and professional development."
    ],
    "summary": "Artist grants and professional development.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-128",
    "botId": "bot-128",
    "botName": "Foundation for Contemporary Arts",
    "title": "Funding Directory: Foundation for Contemporary Arts",
    "funder": "Foundation for Contemporary Arts",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.foundationforcontemporaryarts.org/grants/",
    "applicationUrl": "https://www.foundationforcontemporaryarts.org/grants/",
    "eligibility": [
      "Emergency and project funding for artists."
    ],
    "summary": "Emergency and project funding for artists.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-129",
    "botId": "bot-129",
    "botName": "New York Foundation for the Arts Opportunities",
    "title": "Funding Directory: New York Foundation for the Arts Opportunities",
    "funder": "New York Foundation for the Arts Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.nyfa.org/opportunities/",
    "applicationUrl": "https://www.nyfa.org/opportunities/",
    "eligibility": [
      "Artist grants, residencies, and opportunities."
    ],
    "summary": "Artist grants, residencies, and opportunities.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-130",
    "botId": "bot-130",
    "botName": "Film Independent Grants and Awards",
    "title": "Funding Directory: Film Independent Grants and Awards",
    "funder": "Film Independent Grants and Awards",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.filmindependent.org/programs/grants-and-awards/",
    "applicationUrl": "https://www.filmindependent.org/programs/grants-and-awards/",
    "eligibility": [
      "Film project grants and fellowships."
    ],
    "summary": "Film project grants and fellowships.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-131",
    "botId": "bot-131",
    "botName": "International Documentary Association Grants",
    "title": "Funding Directory: International Documentary Association Grants",
    "funder": "International Documentary Association Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.documentary.org/grants",
    "applicationUrl": "https://www.documentary.org/grants",
    "eligibility": [
      "Documentary film funding."
    ],
    "summary": "Documentary film funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-132",
    "botId": "bot-132",
    "botName": "Pulitzer Center Grants",
    "title": "Funding Directory: Pulitzer Center Grants",
    "funder": "Pulitzer Center Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://pulitzercenter.org/grants",
    "applicationUrl": "https://pulitzercenter.org/grants",
    "eligibility": [
      "Journalism and reporting grants."
    ],
    "summary": "Journalism and reporting grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-133",
    "botId": "bot-133",
    "botName": "National Geographic Society Grants",
    "title": "Funding Directory: National Geographic Society Grants",
    "funder": "National Geographic Society Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.nationalgeographic.org/society/grants-and-investments/",
    "applicationUrl": "https://www.nationalgeographic.org/society/grants-and-investments/",
    "eligibility": [
      "Exploration, science, conservation, education, and storytelling grants."
    ],
    "summary": "Exploration, science, conservation, education, and storytelling grants.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-134",
    "botId": "bot-134",
    "botName": "South Arts Opportunities",
    "title": "Funding Directory: South Arts Opportunities",
    "funder": "South Arts Opportunities",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.southarts.org/grants-opportunities",
    "applicationUrl": "https://www.southarts.org/grants-opportunities",
    "eligibility": [
      "Arts grants across the U.S. South."
    ],
    "summary": "Arts grants across the U.S. South.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-135",
    "botId": "bot-135",
    "botName": "Mid Atlantic Arts Grants",
    "title": "Funding Directory: Mid Atlantic Arts Grants",
    "funder": "Mid Atlantic Arts Grants",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.midatlanticarts.org/grants-programs/",
    "applicationUrl": "https://www.midatlanticarts.org/grants-programs/",
    "eligibility": [
      "Regional arts funding."
    ],
    "summary": "Regional arts funding.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  },
  {
    "id": "g-136",
    "botId": "bot-136",
    "botName": "Black Travel Content Creator Grant",
    "title": "Funding Directory: Black Travel Content Creator Grant",
    "funder": "Black Travel Content Creator Grant",
    "fundingAmount": "See Announcement",
    "deadline": "Rolling / TBD",
    "category": "8. Arts, Media, Travel, and Creative Industries",
    "sourceUrl": "https://www.mmgyglobal.com/black-travel-content-creator-grant-application/",
    "applicationUrl": "https://www.mmgyglobal.com/black-travel-content-creator-grant-application/",
    "eligibility": [
      "Travel-content grant opportunity when open."
    ],
    "summary": "Travel-content grant opportunity when open.",
    "extractedAt": "2026-08-31T02:52:04.188Z",
    "isNew": true,
    "matchRequirement": "Not Specified"
  }
];

export const INITIAL_MONITOR_ALERTS: MonitorAlert[] = [];
