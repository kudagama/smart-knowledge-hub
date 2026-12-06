# SLT Smart PEARL Knowledge Hub

AI-powered enterprise knowledge management, interactive SOP decision trees, and call center technical support assistance system for Sri Lanka Telecom (SLT-Mobitel).

## Features
- **19 Enterprise Knowledge Hub Domains & Portals**
- **Interactive FTTH Troubleshooting Decision Trees**
  - Wi-Fi Not Working (PON Steady)
  - Browsing Slow (FUP / Speed Drop)
  - LOS Red Indicator (Fiber Cut)
  - ONT Router Dead / Power Fault
  - General Questions & CPE Diagnostics
- **Live Search & Fast Navigation**
- **SOP Quick Decision Trees with Instant Trouble Ticket (TT) Generation**
- **SharePoint & Intranet Documentation Quick Links**

## Tech Stack
- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Lucide React & Framer Motion
- TypeScript

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## 4G LTE tariff API

The 4G LTE pages share the dedicated prepaid and postpaid source modules via `src/data/fourGLteCatalog.ts`. The same catalog powers the read-only endpoint:

- `GET /api/knowledge-hub/4g` — prepaid, postpaid, connection charges, reload validity
- `GET /api/knowledge-hub/4g?section=prepaid`
- `GET /api/knowledge-hub/4g?section=postpaid`
- `GET /api/knowledge-hub/4g?search=anytime`

Each plan includes package name, type, source-page category, numeric LKR price (when present), quota/allowance, validity when available, and status. `priceWithTaxLkr` and `taxIncluded` are supplied only when supported by the source fields. The pricing catalog comes from repository page reference tables rather than a directly connected live tariff database: verify rates with the tariff owner before quoting customers. Marked discontinued packages remain visible for historical support.

## Separate 4G Prepaid and Postpaid data / views

The tariff source is now split into:
- `src/data/fourGPrepaid.ts` — prepaid main packages, data add-ons, connection charges and reload validity.
- `src/data/fourGPostpaid.ts` — postpaid HBB Anytime, volume-based, unlimited, legacy and voice packages.
- `src/data/fourGLteCatalog.ts` — compatibility re-exports for existing pages.

Separate web pages:
- `/knowledge-hub/4g-lte/prepaid`
- `/knowledge-hub/4g-lte/postpaid`

Separate JSON endpoints:
- `/api/knowledge-hub/4g/prepaid` — prepaid only
- `/api/knowledge-hub/4g/postpaid` — postpaid only

The original `/api/knowledge-hub/4g` remains available for AI integrations that require both arrays. Queries with `?section=prepaid` and `?section=postpaid` also remain supported.

## FTTH Fibre Broadband — January 2026 reference catalog

The Fibre → Broadband page now includes two separated views:
- **NEW — 2026**: Fiber Starter, Unlimited Home, Home Plus, Twin, Pro, Edge and Turbo.
- **OLD / Historical**: discontinued-for-new-sales plans documented in the supplied full SharePoint FTTH Broadband text. Existing customers may still retain legacy plans. Detailed dates and limited verified historical rentals are preserved.

Sources: user-supplied SharePoint screenshot announces plans from January 1, 2026 and lists composite effective tax rates. Base rentals are from SLTMobitel's 2026 connection application form (linked from `src/data/fibreBroadbandCatalog.ts`). The tax-inclusive amount is an **illustration calculated from the supplied blended rate**, *not* an approved billed rental or legal-tax calculation.

New API: `GET /api/knowledge-hub/fibre`, with `?status=new`, `?status=old`, or `?search=home`.

Catalog: `src/data/fibreBroadbandCatalog.ts`. Do not assign the status OLD or a concrete discontinuation date without an authorized tariff source. Verify speeds, fair-use conditions, allowance limits and actual invoice totals before customer quotation. Fault troubleshooting content remains available on the existing FTTH Broadband page.

### SharePoint full-text reconciliation (2 December 2026)

An additional SharePoint page transcription identifies explicit new-sales withdrawals:
- **From 1 January 2026:** Any Flix, Any Tide, old Unlimited Family, Boost, Blast, Flash 10, Flash 25, and the legacy speed-based Unlimited Turbo variant.
- **From 1 January 2025:** FTTH volume-based Web Family Plus, Active, Xtra, Booster, Pro, Master, Champ, Life, Inspire and Premier plans.
- **From 31 January 2025:** Any Blaze, Spike, Storm, Glam, Delight and Xtreme, plus legacy Fibre Unlimited 10, 25 and 50.

The **NEW 2026** Unlimited Home / Home Plus / Twin / Pro / Edge / Turbo lineup now includes published bandwidth, VPN support status and Rs.15,000 one-time change fee for Edge and Turbo. These details come from the user-supplied SharePoint page transcription; Fibre Starter is separately documented via the 2026 connection form.

**Do not conflate plan generations:** the discontinued 2025 Unlimited Turbo is not the January 2026 Unlimited Turbo offering. OLD means new sales discontinued, not existing customer disconnection. Historical rental figures are omitted where two competing columns prevent unambiguous identification. The API at `/api/knowledge-hub/fibre?status=old` exposes legacy records and their source dates.


## Smart PEARL Agent Toolkit — prototype modules (December 2026)

- `/knowledge-hub/agent-toolkit`: deterministic typo-aware knowledge search, guided steps from existing SOPs, copyable **draft-only** trouble ticket text, side-by-side Fibre/Trio reference comparison, and browser-local favorites.
- `/knowledge-hub/agent-toolkit/bill-calculator`: **reference** Fibre, Trio and FTTH Voice base rents and existing catalogue tax figures. Trio source-recorded tax components are visible. Historical/composite figures are not validated customer invoices; Voice tax inclusive total is deliberately unavailable, and no pro-rating, multi-service additions or real billing data is processed. The calculator does not double-count bundled Trio allocations.
- `/knowledge-hub/agent-toolkit/peo-tv-guide`: **partial** source-listed PEO TV channel references, optional HD pack, upgrade/new-connection references and service descriptions. This is **not** a complete, verified channel-by-package lineup. Names/availability/fees not supported by KH data are not invented.
- Smart PEARL Voice Studio recognizes phrases such as "calculate Trio Shine monthly bill" and "show PEO TV channels", responds with a friendly prompt and displays a safe link to open the corresponding tool; it does not automatically process customer data or open an authenticated officer session.

**Operational constraints:** Public Vercel pages are fictional/non-confidential demos only, not SLT-approved production systems. All tariff, channel availability, taxes, TT workgroup routing, source dates and policy status require authorized business-owner verification before real use. Browser speech services may send data to vendors. There is no 3CX call capture, real billing connection, live customer data or automatically created TT.
