# Grant Agent Backend Integration Plan (Alpha)

This document outlines the current state of the Dunbar Grant Automation platform and details the exact assets and architectural decisions required for the Alpha Backend Integration.

## 1. Current State of the Application
*   **Frontend UI:** Fully functional React Dashboard with tabs for Robot Extractors, Grant Matrix, Dunbar Recipe Book, and Integrations.
*   **State Management:** Currently utilizing local state for immediate preview. (Cleared of mock data, ready for real ingestion).
*   **Backend Server Skeleton:** Express server (`server.ts`) is set up with endpoints for Gemini AI extraction (`/api/bots/extract`), bot recipe generation (`/api/gemini/generate-bot-recipe`), and matching (`/api/gemini/analyze-match`).

## 2. What the AI Needs from You (Upload Checklist)
When you return after your analysis, please provide the following from your `grant-agent-bundle`:

1.  **The CSV File:** `complete_grant_directory.csv` containing the 136 URLs.
2.  **Scraping Scripts:** The specific Node.js/Python scripts used to crawl or parse the DOM of these target sites. 
3.  **Database Preferences:** If you have a preferred database (e.g., PostgreSQL, Firebase, MongoDB) for persisting the 136+ grants and monitoring logs, please share the schema or let me know so we can provision it.
4.  **Authentication (Optional):** If the scraper requires proxies, API keys, or login credentials for any of the 136 portals.

## 3. The "Two Versions" Architecture Plan
As requested, we can build and evaluate two distinct versions of the backend integration:

### Version A: The Integrated Monolith (Server-Side Executed)
*   **Concept:** We integrate your scraping scripts directly into the existing `server.ts` Express application. 
*   **Execution:** When a user clicks "Run Bot", the Express server fires up the scraper (e.g., using Cheerio or Axios), fetches the HTML, passes it to the Gemini API for structured extraction, and returns the data to the UI.
*   **Pros:** Single codebase, easy to deploy, unified environment.

### Version B: The Decoupled Microservice (Worker Architecture)
*   **Concept:** We treat this web app purely as the **Command Dashboard (Control Plane)**. Your `grant-agent-bundle` runs as a completely separate background worker or external microservice.
*   **Execution:** The dashboard sends a webhook or queues a job. The external agent bundle processes the 136 URLs continuously on its own server/cron-job and pushes the results back to this dashboard's API via Webhooks.
*   **Pros:** Highly scalable, scraping processes won't block the UI server, ideal for heavy headless browser (Puppeteer/Playwright) operations.

---
*Note for AI Studio: Upon user return, parse uploaded bundle assets and proceed with either Version A or Version B based on user directive.*
