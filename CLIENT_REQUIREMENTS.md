# LowPopGrading — Client Requirements & Scope Breakdown

This document organizes all client requests into **Frontend Demo (implemented now)** and **Backend / External Lab Program (requires server, database, or desktop/hardware integration)**.

---

## 1. Website Features (Frontend Demo — Implemented)

| # | Client Requirement | Frontend Demo Implementation | Status |
|---|---|---|---|
| 1 | **Homepage (`Pagina principale`)**: services overview, about the company, visual gallery, best graded cards | Original LowPopGrading hero, company story/pillars, gallery strip, and interactive Best Graded Cards ("Low Pop") showcase | Implemented (Demo) |
| 2 | **Services & Online Ordering**: detailed tiers, prices, turnaround times, online order flow | Detailed service comparison (Standard €20, Express €35) + interactive online order builder | Implemented (Demo) |
| 3 | **Searchable Card Database in Order Flow**: pick cards from a database so card names auto-fill | Searchable & filterable demo database (Pokémon, One Piece, MTG, Lorcana, Flesh and Blood, Digimon, Dragon Ball) with instant add-to-order | Implemented (Demo) |
| 4 | **Packaging & Shipping Tutorial**: how to pack and ship cards safely | Dedicated step-by-step illustrated tutorial (penny sleeve, semi-rigid, cardboard sandwich, bubble wrap, checklist) | Implemented (Demo) |
| 5 | **Affiliates Section**: for card shops & creator pages with discounted rates (e.g., €20 retail → €15 affiliate, €5 margin) | Dedicated Affiliates page with live margin/profit calculator (retail vs affiliate cost) + partner application form | Implemented (Demo) |
| 6 | **Account / Login & Order Tracking**: create account, view orders, track status (*Shipped → Arrived → In Grading → Complete*) | Demo Login/Sign-Up + Collector Dashboard with interactive order list and 5-stage visual progress tracker | Implemented (Demo) |
| 7 | **QR Certificate Page**: scan/open QR to see grades, subgrades, defect photos, explanations & Pop Report | Interactive QR lookup with visual defect map pins, photo/scan inspection cards, subgrade breakdown, and Pop Report distribution | Implemented (Demo) |
| 8 | **Mascot QR Intro Video Concept**: mascot intro → microscope defect clip → final greeting → certificate page, multilingual | Interactive frontend simulation: animated LowPopGrading mascot intro + simulated microscope defect pass with multilingual subtitles (`IT`/`EN`/`DE`/`FR`) + skip-to-certificate | Implemented (Frontend Simulation) |
| 9 | **Automatic Multi-language Translation**: site available in multiple languages | Built-in client-side language switcher (`IT`, `EN`, `DE`, `FR`) translating navigation, hero, and key UI labels (plus browser auto-detect) | Implemented (Demo) |

---

## 2. Backend & External Lab Program (Out of Frontend-Only Scope)

These requirements need a real backend API, database, authentication service, hardware/microscope pipeline, or desktop/internal web app:

| # | Client Requirement | What Is Needed Beyond Frontend |
|---|---|---|
| 1 | **Real User Accounts & Order Persistence** | Backend auth (JWT/OAuth), Postgres/Supabase database, Stripe/payment checkout, email notifications on status changes |
| 2 | **Full Live Card Database** | Synced external TCG APIs (Pokémon TCG API, Scryfall, TCGplayer/Cardmarket catalogs) + admin search index |
| 3 | **External Grading Lab App (Automated Workflow)** | Internal desktop/web app to open an order, auto-load cards from the DB, enter Centering/Corners/Edges/Surface scores, and attach high-res microscope defect photos |
| 4 | **Persistent Population Report (Pop Report 1/5/10+ years)** | Relational database indexing every graded card by `card_id` + `grade` to aggregate live counts (e.g., *Charizard Base Set 1st Ed: Grade 10 = 3, Grade 9 = 50, Grade 8 = 120*) |
| 5 | **Automatic Slab Background Generation** | Image pipeline / template engine (or generative art pipeline) producing custom slab label artwork automatically when a card is selected |
| 6 | **Automatic Shipping Label Generation** | Carrier API integration (DHL, Poste Italiane, Swiss Post, UPS, or Shippo/EasyPost) generating printable PDF labels from the customer's shipping address |
| 7 | **Real Mascot + Microscope Video Pipeline & AI Dubbing** | Video compositing service (FFmpeg / Remotion) stitching: (1) static mascot intro clip, (2) lab microscope capture of the specific card, (3) static outro clip, plus AI voiceover/dubbing (e.g., ElevenLabs / HeyGen) per viewer language |
| 8 | **Full Automatic Translation** | Dynamic translation API (DeepL / Google Cloud Translate) or managed i18n CMS for every dynamic card note and defect description |
