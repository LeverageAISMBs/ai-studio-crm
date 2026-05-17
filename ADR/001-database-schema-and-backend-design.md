# Architecture Decision Record 001: Database Schema and Backend Design

## Status
Proposed -> Pending User Approval

## Context
Mike has requested a highly capable, sales-focused CRM system meant to research leads, manage outreach campaigns, and dynamically integrate custom fields, data imports, and report generation in a single portal. As per Mike's directive, the foundation of this system **must be flawless** before moving onto frontend or UX construction. 

We are adopting a Next.js App Router paradigm, meaning our Backend is tightly coupled via Server Actions and Next.js API Routes. For the MVP, data persistence relies on **SQLite (`better-sqlite3`)**.

## Decided Data Domains (Tables)

To accommodate the flexibility required of a modern CRM (custom fields, campaigns, scripts), the schema revolves around an Entity-Attribute-Value (EAV) pattern for custom fields alongside robust normalized core tables.

1. **`leads`**: Central record for a prospect.
   - *Rationale*: Hardcodes the most universally required attributes (`first_name`, `email`, `company`, `rating`, `lead_score`). Tracking `rating` and `review_count` allows us to mimic the "Opportunity Analysis" view provided in the design inspiration.
2. **`custom_fields`**: Defines a new custom attribute.
   - *Rationale*: Allows users (or integrations) to define bespoke column equivalents (e.g., "LinkedIn URL", "Last Website Audit Date"). Tagged with an `entity_type` to allow applying custom fields to 'Campaigns' or 'Leads' dynamically.
3. **`custom_field_values`**: The EAV bridge storing the actual custom data.
   - *Rationale*: Points dynamically to `{entity_id, field_id, value}`. EAV allows infinite horizontal scaling of columns without modifying table structures.
4. **`campaigns`**: Encapsulates outreach sprints.
   - *Rationale*: Tracks active batches of outreach.
5. **`communications`**: Represents an atomic interaction.
   - *Rationale*: Connects a Lead to a Campaign. Stores the AI-generated email/script, type of communication ('LinkedIn', 'Email'), and scheduled time.
6. **`scripts`**: Outreach templates powered by AI.
   - *Rationale*: Stores the prompt framework and parses JSON dynamic fields so we can programmatically inject custom data.

## Server & Frontend Interaction Plan

We will leverage the Next.js App router paradigm to guarantee security and performance.

### 1. Data Fetching (Server Components)
- **UI Architecture**: Standard pages (e.g., `app/leads/page.tsx`) will be Server Components. 
- **Fetch Pattern**: Rather than calling REST APIs internally, the Next.js Server Components will import `db.ts` and fetch arrays directly (e.g. `db.prepare('SELECT * FROM leads').all()`). This avoids client-side waterfall requests and makes page loads instantaneous.

### 2. Mutations (Server Actions vs API Routes)
- **Internal Mutations**: Adding a lead, creating a campaign, or generating an AI script will be exposed as **Next.js Server Actions** (`"use server"`). This simplifies forms without needing custom REST wiring.
- **External API Integrations (Webhooks/REST) **: We will expose standard endpoints via `app/api/v1/leads/route.ts` to allow 3rd party tools (like Zapier, Make, or custom scrapers) to push leads dynamically into our system. These external endpoints will utilize Next.js API Routes and standard Token/API Key verification constraints.

### 3. AI & Outreach Logic
- **Server API for Gemini**: Generating highly personalized cold outreach emails (as shown in the inspiration block) will happen via `app/api/ai/generate/route.ts`. The route will inject context about the lead (Rating, Reviews, custom Website strings) into the `gemini-pro` prompt backend.

## Roadmap after Appoval

**1. Verification**: Obtain approval from Mike on this database and architecture strategy.
**2. Data Seeder**: Implement an initial migration and seed script to populate realistic test targets (using local directory style legal firm data like the inspiration) so we can preview the layout.
**3. Layout skeleton**: Establish the Dashboard UI following the brutalist/analytical aesthetic guidelines in the system design config.
**4. Feature Execution**: Incrementally snap on the Leads Table, Detail View, Analytics visualizer, and custom Scripts workflow.
