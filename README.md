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
- **OLD / Historical**: reserved for plans whose exact name, tariffs and withdrawal date can be verified. Currently empty rather than falsely labeling other products discontinued.

Sources: user-supplied SharePoint screenshot announces plans from January 1, 2026 and lists composite effective tax rates. Base rentals are from SLTMobitel's 2026 connection application form (linked from `src/data/fibreBroadbandCatalog.ts`). The tax-inclusive amount is an **illustration calculated from the supplied blended rate**, *not* an approved billed rental or legal-tax calculation.

New API: `GET /api/knowledge-hub/fibre`, with `?status=new`, `?status=old`, or `?search=home`.

Catalog: `src/data/fibreBroadbandCatalog.ts`. Do not assign the status OLD or a concrete discontinuation date without an authorized tariff source. Verify speeds, fair-use conditions, allowance limits and actual invoice totals before customer quotation. Fault troubleshooting content remains available on the existing FTTH Broadband page.
