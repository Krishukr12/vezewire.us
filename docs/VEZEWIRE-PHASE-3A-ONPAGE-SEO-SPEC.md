# VEZEWIRE Phase 3A — On-Page SEO Specification

**Date:** 17 August 2026  
**Branch inspected:** `seo-phase-1`  
**Phase 2B commit (approved):** `495c021dd109145ba09c7cfaa56217f52c1e5d70`  
**Production domain:** `https://vezewire.us/`  
**Type:** Research and implementation specification only. **No website, metadata, schema, or UI was changed in this phase.**

Sources used:

- Local App Router pages under `src/app/**/page.tsx` (30 files)
- `src/lib/site.ts`, `src/lib/seo.ts`, `src/lib/jsonld.ts`, `src/lib/data.ts`, `src/lib/resources-articles.ts`
- Shared UI: `CapabilityMedia.tsx`, `IndustryMedia.tsx`, `ResourcesHub.tsx`, `ContactForm.tsx`, `Header.tsx`, `Footer.tsx`, `ui.tsx`
- `docs/VEZEWIRE-PHASE-2A-COMMERCIAL-SEO-PLAN.md` (validated, not copied blindly)
- `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md` (extended where Phase 3A found missing visible items)

Search volume, CPC, rankings, and traffic are **not available** from the sources checked. Do not treat keyword assignments as volume-ranked.

---

## 1. Scope

This document specifies **future** on-page SEO work for existing public pages:

- One primary topic per URL
- H1 / section / FAQ / internal-link / metadata recommendations
- Cannibalization fences
- GEO questions each page should eventually answer
- Claims that must not be strengthened without verification

**Out of scope for implementation now (and for this phase entirely):**

- Any edit to `src/**` except that none were made
- New routes, redirects, schema, sitemap, robots, packages
- City pages, article routes, case-study detail routes
- Deciding the legal relationship between VezeWire USA and VezeWire Technologies Private Limited

Every visible recommendation is also listed in `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`. Implementation waits for a single consolidated client approval after later SEO phases.

### What changed since Phase 2A (codebase, not copy)

Phase 2B added **non-visible** JSON-LD. Visible headings, paragraphs, FAQs, CTAs, and images are unchanged from the Phase 2A inspection.

| Item | Current (post-2B) |
|---|---|
| Organization schema | VezeWire USA only. Folsom address, US phone/email, logo, `sameAs`. **No** `subOrganization`. |
| WebSite / WebPage | Present. No `SearchAction`. |
| BreadcrumbList | JSON-LD only. **No visible breadcrumb UI.** |
| Service | Five capability detail URLs only. Names = nav labels in `capabilityNav`. |
| FAQPage schema | `/` (first 5 of `faqs`), `/contact` (`contactFaqs`), `/resources/faqs` (all `faqs`). **Not** on capability pages. |
| Canonical / sitemap / robots | Unchanged from Phase 1. 28 public URLs. Preview `noindex` when `VERCEL_ENV === "preview"`. |

Do not treat JSON-LD as a substitute for on-page answers. AI/search still need visible copy for most questions listed in §16.

---

## 2. Pages Reviewed

**28 public indexable routes** from `publicIndexablePaths` in `src/lib/seo.ts`. Plus two shadowed templates (`src/app/capabilities/[slug]/page.tsx`, `src/app/industries/[slug]/page.tsx`) that `generateStaticParams` still emits; dedicated static `page.tsx` files win for every current slug. They are **not** extra public URLs.

### Homepage

| Route | File |
|---|---|
| `/` | `src/app/page.tsx` |

### Capabilities

| Route | File |
|---|---|
| `/capabilities` | `src/app/capabilities/page.tsx` |
| `/capabilities/wire-harness-assembly` | `src/app/capabilities/wire-harness-assembly/page.tsx` |
| `/capabilities/custom-cable-assembly` | `src/app/capabilities/custom-cable-assembly/page.tsx` |
| `/capabilities/prototype-manufacturing` | `src/app/capabilities/prototype-manufacturing/page.tsx` |
| `/capabilities/low-volume-manufacturing` | `src/app/capabilities/low-volume-manufacturing/page.tsx` |
| `/capabilities/box-build-assembly` | `src/app/capabilities/box-build-assembly/page.tsx` |

### Industries

| Route | File |
|---|---|
| `/industries` | `src/app/industries/page.tsx` |
| `/industries/automotive` | `src/app/industries/automotive/page.tsx` |
| `/industries/ev-battery-systems` | `src/app/industries/ev-battery-systems/page.tsx` |
| `/industries/medical-devices` | `src/app/industries/medical-devices/page.tsx` |
| `/industries/aerospace` | `src/app/industries/aerospace/page.tsx` |
| `/industries/robotics` | `src/app/industries/robotics/page.tsx` |
| `/industries/industrial-equipment` | `src/app/industries/industrial-equipment/page.tsx` |
| `/industries/agricultural-equipment` | `src/app/industries/agricultural-equipment/page.tsx` |
| `/industries/power-panel` | `src/app/industries/power-panel/page.tsx` |

### Quality

| Route | File |
|---|---|
| `/quality` | `src/app/quality/page.tsx` |
| `/quality/certifications` | `src/app/quality/certifications/page.tsx` |
| `/quality/testing` | `src/app/quality/testing/page.tsx` |
| `/quality/process` | `src/app/quality/process/page.tsx` |

### Company

| Route | File |
|---|---|
| `/about` | `src/app/about/page.tsx` |
| `/facility` | `src/app/facility/page.tsx` |

### Conversion

| Route | File |
|---|---|
| `/rfq` | `src/app/rfq/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |

### Resources

| Route | File |
|---|---|
| `/resources` | `src/app/resources/page.tsx` |
| `/resources/case-studies` | `src/app/resources/case-studies/page.tsx` |
| `/resources/faqs` | `src/app/resources/faqs/page.tsx` |
| `/resources/guides` | `src/app/resources/guides/page.tsx` |

No other public marketing routes exist. There is no `/resources/[slug]`, no city page, no solar/defense industry page.

---

## 3. Overall SEO Architecture

The IA is already correct for a manufacturer site. The problem is **role collision inside copy**, not missing URLs.

```
/                          company + OEM cable-assembly partner
├ /capabilities            hub (chooser, not a money query)
│   ├ wire-harness         branched looms / form-board
│   ├ custom-cable         jacketed interconnects / overmold / coax
│   ├ prototype            NPI / first article
│   ├ low-volume           small production lots
│   └ box-build            enclosure + harness integration
├ /industries              hub
│   └ 8 sector pages       application + environment (not a second service catalog)
├ /quality                 hub
│   ├ certifications       ISO 13485 + ISO 9001 only
│   ├ testing              methods actually performed
│   └ process              DFM → FAI → production → ship
├ /about                   who + Folsom + Bengaluru (location intent)
├ /facility                visual proof of the plant
├ /rfq                     transactional
├ /contact                 NAP + human contact
└ /resources               trust content (currently cards without bodies)
```

**Rule for later copy:** homepage owns *who we are*; capability pages own *how we build that product*; industry pages own *why it matters in that sector*; quality pages own *how we prove it*.

Nav (`mainNav` in `src/lib/site.ts`) and footer already list every commercial URL. Body copy almost never cross-links capability ↔ industry ↔ quality. That is the internal-linking gap.

---

## 4. Homepage

**Route:** `/`  
**File:** `src/app/page.tsx`  
**JSON-LD:** Organization + WebSite (layout) + WebPage + FAQPage (5 questions). No BreadcrumbList (homepage only).

### Current

| Field | Actual |
|---|---|
| Title | Layout default: `VezeWire USA \| Precision Cable Assembly & Wire Harness Manufacturing for OEMs` (`pageMetadata({ path: "/" })` does not pass a page title) |
| Description | `site.description` (cable assemblies, wire harnesses, box-build, eight industries, ISO 13485 and ISO 9001) |
| H1 | `Precision Cable Assembly Manufacturing for OEMs` (with “Cable Assembly” in the primary color span) |
| Intro | “high-performance wire harnesses and cable assemblies for medical devices, automotive electronics, **solar energy systems**, aerospace platforms, **defense equipment**, and industrial automation” |
| H2s | Engineering-Grade Cable Assembly Services; Trusted by Leading Industries; A manufacturing partner built for OEM programs; Engineering & Manufacturing Workflow; Technical Certifications & Compliance; See where your harnesses are built.; Programs we've shipped.; Frequently Asked Questions; Ready to Start Your Project? |
| H3s | ISO Certified Quality; Rigorous Testing; Expert Engineering; Scalable Production; ISO 13485:2016; ISO 9001:2015; Quality Testing Procedures; three `caseStudies` titles |
| Stats | 10,000+ Units/Month; 99.8% Pass Rate; 2–4 Weeks Lead Time; 25+ Countries Served. Repeated as Bengaluru / Folsom / 25+ / 99.8% in `companyHighlights` |
| FAQs | First 5 of `faqs` in `src/lib/site.ts` |
| CTAs | Request a Quote → `/rfq`; View Capabilities → `/capabilities`; facility CTA; case-study cards all → `/resources/case-studies`; All FAQs → `/resources/faqs`; phone in footer strip |
| Internal links in body | `/rfq`, `/capabilities`, `/facility`, `/resources/case-studies`, `/resources/faqs`. Showcase components also link capability/industry cards. **No in-body link to `/capabilities/wire-harness-assembly`.** |
| Images | Hero `/assets/hero-harness-Ced01Pw6.jpg` (harness photo, cable-assembly H1); ISO SVGs; `FacilityVideo`; showcase photos |
| Workflow step 5 copy | “Comprehensive validation and **certification**” — stronger than `/quality/testing`, which lists only continuity + visual/dimension |

**Purpose today:** Company + mixed service brochure.  
**Search intent today:** Mixed. Title = cable assembly **and** wire harness. H1 = cable assembly manufacturer for OEMs. Hero image = harness.

**Primary keyword (future):** OEM cable assembly manufacturer  
**Secondary:** US OEM partner; ISO 13485 / ISO 9001; wire harness (link out); box-build (link out); Folsom + Bengaluru as facts, not H1.

**Intent:** Commercial investigation  
**Visitor:** OEM procurement / engineering  
**Action:** Understand who VezeWire is, then RFQ or open a capability page

### KEEP

- H1 cable-assembly-first wording (already matches the recommended primary keyword)
- ISO 13485:2016 and ISO 9001:2015 as the cert story
- Testing bullets that match `/quality/testing` (continuity + visual/dimension)
- Folsom / Bengaluru highlight cells
- Path to `/rfq` and `/capabilities`
- Case-study teasers (as teasers, not as unique URLs)

### MODIFY LATER

- Document title: drop co-primary “Wire Harness” or move it after a separator that does not compete with `/capabilities/wire-harness-assembly`
- Hero industry list: solar and defense have **no industry routes**. Align to existing `/industries/*` or keep only if the client confirms those programs
- Workflow step 5: “certification” overstates the testing page
- CTA “24–48 hours” vs RFQ H1 “48 hours” vs RFQ meta “1–2 business days” vs site FAQ “1–2 business days”

### ADD LATER

- One sentence that says what VezeWire manufactures **and** points harness / box-build to child URLs
- One location sentence (US sales/engineering Folsom; manufacturing Bengaluru) — wording is a client decision; **do not** invent the legal entity relationship
- In-body link: “wire harness manufacturing” → `/capabilities/wire-harness-assembly`

### REMOVE / RECONSIDER

- Treating wire harness as a homepage co-primary keyword
- Solar/defense as if they were built-out sectors
- Stats if operations cannot defend methodology

**Current H1:** Precision Cable Assembly Manufacturing for OEMs  
**Recommended H1:** Keep (minor polish only if the client wants “OEM” earlier)  
**Reason:** H1 already owns the homepage keyword. Changing it to include wire harness would worsen cannibalization.  
**Client approval required:** YES (even a keep decision should be explicit because the title still disagrees)

**Future section structure**

1. Who we are (OEM cable-assembly partner; US-facing; plant as a fact)
2. What we manufacture (cable assembly primary; harness + box-build as linked siblings)
3. Proof (ISO, testing as currently claimed, facility)
4. Industries (existing cards)
5. Process snapshot → `/quality/process`
6. Two or three programs → `/resources/case-studies`
7. Short FAQs (company-level only)
8. RFQ

**Content gap:** A procurement visitor can see *that* VezeWire builds cable assemblies, but cannot see *which URL to open for a branched harness* without using the nav. The hero photograph is a harness; the H1 is cable assembly. That mismatch is the homepage’s main SEO defect.

**Priority:** P0 (title/H1 alignment + child-page handoff). Impact: Critical. Effort: Medium.

---

## 5. Capability Pages

Shared template on all five detail pages:

1. `CapabilityServiceHero` (this is the H1)
2. Service Overview
3. `CapabilityVisualBand`
4. Manufacturing Capabilities (cards)
5. Optional `ManufacturingImageSlider`
6. Manufacturing Process (six steps)
7. Quality Standards & Testing (same three cards: 100% Testing / ISO Certified / Full Traceability)
8. Frequently Asked Questions (same four questions)
9. `CTASection` “Ready to Discuss Your Project?” → `/rfq` + `/contact`
10. Other capabilities (`CapabilityRelatedGrid`, three siblings)

None of these pages link to an industry URL, `/quality/testing`, `/quality/certifications`, `/facility`, or `/rfq` except via the bottom CTA. Related grid is sibling capabilities only.

Cloned FAQs (all five files):

1. What information do you need for a quote?
2. Do you provide engineering support?
3. What are your quality standards?
4. Can you handle both prototype and production?

Phase 2B correctly **did not** attach FAQPage schema to these URLs because the Q&A is duplicated. Visible FAQs still need to become page-specific later; schema can follow only after unique copy exists.

---

### Wire Harness

**Route:** `/capabilities/wire-harness-assembly`  
**File:** `src/app/capabilities/wire-harness-assembly/page.tsx`

| Field | Actual |
|---|---|
| Title | Wire Harness Assembly Manufacturing |
| Description | “Custom Wire Harness Manufacturers for Medical, Automotive, Renewable Energy, robotics & Industrial OEMs…” |
| H1 | Wire Harness Assembly Manufacturing |
| Hero | Same manufacturer line, minus ISO |
| Overview | “custom wire harness manufacturing **and cable assembly solutions**”; lists coaxial, overmolded cables, electromechanical assemblies |
| H3 | Types of Wire Harness Solutions (Custom, Medical, Automotive, EV Battery & Charging, Industrial Control, Aerospace & Defense, Electromechanical) |
| Capabilities | Multi-branch, routing/bundling, connector/crimp, heat shrink, labeling, mounting, weatherproof, custom fixtures |
| Process step 04 | “Form boards and production tooling setup” |
| Visual band | “Form-board routing, branch termination, and full circuit validation.” |
| Images | `wireHarnessGallery` (11 photos) |
| CTA | Ready to Discuss Your Project? |

**Primary keyword:** custom wire harness manufacturer  
**Secondary:** multi-branch / form-board assembly; OEM wire harness; weatherproof/sealed looms (as topics, not extra H1s)

**Intent:** Commercial investigation  
**Visitor:** OEM / EMS procurement + hardware engineer comparing harness suppliers  
**Action:** Confirm they build branched looms, then RFQ

**KEEP:** Multi-branch and form-board language; gallery; ISO + continuity claims that match the rest of the site; separate URL (do not merge with cable).

**MODIFY LATER:** Overview must stop selling coaxial/overmolded **cable assemblies** as if this were the cable page. Types list should not try to rank for medical/EV/aerospace (those belong on industry pages with links).

**ADD LATER:** One paragraph: harness vs cable assembly, with a link to `/capabilities/custom-cable-assembly`. Form-board / pull-sheet explanation (visual band already names form-board). RFQ packing list (drawing, BOM, AWG, connector PN, volume, test spec). Links to automotive, industrial, aerospace, robotics.

**REMOVE / RECONSIDER:** Cable-assembly solutions as a co-equal promise. Do **not** add IPC/WHMA-A-620 unless verified.

**Current H1:** Wire Harness Assembly Manufacturing  
**Recommended H1:** Custom Wire Harness Manufacturer  
**Reason:** Matches the money query; current H1 is process-noun (“assembly manufacturing”) rather than supplier intent.  
**Client approval required:** YES

**Future structure**

1. What a VezeWire harness is (branched loom, form-board)
2. How it differs from a cable assembly (link)
3. Build capabilities (multi-branch, crimp, sleeving, labels)
4. Process (DFM → form board → production → continuity)
5. Industries served (links, not a second product catalog)
6. Prototype vs production (links to those URLs)
7. What to send for an RFQ
8. Page-specific FAQs

**Gap:** A buyer searching “custom wire harness manufacturer” lands on a page that also claims cable assembly, coax, and overmold — the same commercial language as `/capabilities/custom-cable-assembly`.

**Priority:** P0. Impact: Critical. Effort: Medium.

---

### Cable Assembly

**Route:** `/capabilities/custom-cable-assembly`  
**File:** `src/app/capabilities/custom-cable-assembly/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Custom Cable Assembly Solutions |
| Hero | “Engineered for Performance. Built for Reliability.” (slogan, no query value) |
| Overview | Medical, automotive, aerospace, renewable energy, industrial, robotics, defense; overmolding, soldering, crimping, shielding, **harness braiding** |
| H3 | **Types of Cable Harness Solutions** (coax/triax, ribbon, overmolded, braided, potting, electro-mechanical harness assemblies) |
| Capabilities | 14–30 AWG, multi-conductor/coax, custom connectors, overmold/strain relief, EMI/RFI, color coding, length, sealing |
| Process body copy | Labels such as “Initial stage for custom projects” — weaker than the harness page |
| Images | `customCableGallery` |

**Primary keyword:** custom cable assembly manufacturer  
**Secondary:** overmolded cable assembly; shielded / EMI cable; custom interconnects

**Intent:** Commercial investigation  
**Visitor:** Same OEM buyer, but the part is a jacketed or overmolded interconnect rather than a branched loom  
**Action:** RFQ

**KEEP:** Gauge range, overmold, shielding, coax — these actually differentiate the page. Gallery. ISO/testing cards if they stay consistent sitewide.

**MODIFY LATER:** H1 “Solutions” → manufacturer. Hero slogan → a sentence a buyer would search. H3 must drop “Cable Harness.” Process step blurbs need real sentences. Overview should not list “harness braiding” as if this URL owned harnesses.

**ADD LATER:** Link to harness page. Links to medical, EV, robotics. What a cable RFQ should include (drawing, connector series, jacket, shield, overmold yes/no). Overmold tooling/lead-time **only if verified**.

**REMOVE / RECONSIDER:** Defense/renewable as equal to industries that have pages, unless confirmed.

**Current H1:** Custom Cable Assembly Solutions  
**Recommended H1:** Custom Cable Assembly Manufacturer  
**Reason:** “Solutions” is brochure language; the SERP is manufacturer/supplier.  
**Client approval required:** YES

**Overlap with homepage:** Homepage H1 is also cable-assembly manufacturing. Homepage = company; this URL = the service. Titles must not be clones of each other.

**Priority:** P0. Impact: Critical. Effort: Medium.

---

### Prototype

**Route:** `/capabilities/prototype-manufacturing`  
**File:** `src/app/capabilities/prototype-manufacturing/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Prototype Cable Assembly Services |
| Capabilities list | MOQ 1–50; 1–2 weeks; DFM; iteration; transition to production |
| Overview | Also “low-volume production runs” |
| Gallery | None (visual band only) |
| FAQs | Generic set, including “prototype and production?” on a prototype page |

**Primary keyword:** prototype cable assembly  
**Secondary:** first-article / NPI interconnect; prototype wire harness (supporting, with link to harness page)

**Intent:** Commercial / transactional for NPI teams  
**Visitor:** Hardware engineer / startup / R&D  
**Action:** Send a drawing for a first article

**KEEP:** 1–50 and 1–2 week claims **if still true**; DFM; US product-development framing. Keep the URL (do not merge with low-volume).

**MODIFY LATER:** Overview should not promise “low-volume production runs” (that is the sibling page). FAQs should be about first-article loop, revision control, what ships with a prototype.

**ADD LATER:** Link to `/capabilities/low-volume-manufacturing` as the next stage. Link to `/rfq`. Optional gallery later (client/asset decision).

**Current H1:** Prototype Cable Assembly Services  
**Recommended H1:** Prototype Cable Assembly (keep close; optional “Manufacturer” if the client wants consistency)  
**Reason:** Already matches intent. Do not retarget this URL at “wire harness manufacturer.”  
**Client approval required:** YES

**Priority:** P1. Impact: High. Effort: Small–Medium.

---

### Low Volume

**Route:** `/capabilities/low-volume-manufacturing`  
**File:** `src/app/capabilities/low-volume-manufacturing/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Low Volume Cable Manufacturing |
| List | 50–5,000; no tooling amortization; inventory/release; JIT |
| Overview | “prototype, pilot, and specialized production”; “transition from prototype and pilot builds” |
| Description | Repeats prototype/pilot |

**Primary keyword:** low volume cable assembly manufacturer  
**Secondary:** pilot production; inventory/release / JIT (explain, don’t only bullet)

**Intent:** Commercial investigation for specialty/pilot production  
**Visitor:** Procurement managing blanket POs / aftermarket / low-rate production  
**Action:** RFQ with quantity band and release plan

**KEEP:** 50–5,000 vs prototype’s 1–50; no tooling amortization; release/JIT — these are the only real differentiators.

**MODIFY LATER:** Stop using “prototype” as a primary promise. Title could say “cable assembly” rather than “cable manufacturing” if the client agrees (manufacturing is broader/vaguer).

**ADD LATER:** Explain no-amortization and release programs in sentences. Link from/to prototype.

**Current H1:** Low Volume Cable Manufacturing  
**Recommended H1:** Low-Volume Cable Assembly Manufacturer  
**Reason:** Aligns to the query and to “assembly” language used elsewhere.  
**Client approval required:** YES

**Priority:** P1. Impact: High. Effort: Small–Medium.

---

### Box Build

**Route:** `/capabilities/box-build-assembly`  
**File:** `src/app/capabilities/box-build-assembly/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Box Build Assembly Services |
| Overview | Enclosure + harness + mechanical + packaging; medical, robotics, industrial, renewable, automotive, aerospace |
| Capabilities list includes | **PCB assembly and testing**; **Software loading and configuration** |
| Site FAQ (`faqs` in `site.ts`) | Box-build = enclosure stuffing, harness integration, mechanical assembly — **no PCB, no software** |
| Gallery | `boxBuildGallery` (EV charging / power distribution panels) |
| Related industries in body | No links. Power-panel industry page is the only industry URL that already lists box-build under Related Services |

**Primary keyword:** box build assembly manufacturer  
**Secondary:** electromechanical integration; enclosure + harness

**Intent:** Commercial investigation  
**Visitor:** OEM who wants a stuffed enclosure, not a loose harness  
**Action:** RFQ with BOM + enclosure drawing

**KEEP:** Enclosure + harness integration story (matches site FAQ). Distinct URL.

**MODIFY LATER:** Gallery vs copy (charging panels vs generic box-build). Industry list.

**ADD LATER:** Link to `/industries/power-panel` and `/industries/ev-battery-systems` **after** positioning is decided. Link to harness page as the interconnect inside the box.

**REMOVE / RECONSIDER:** PCB assembly and software loading until operations confirms. Do not use schema or copy to sneak those services.

**Current H1:** Box Build Assembly Services  
**Recommended H1:** Box Build Assembly Manufacturer (or keep “Services” if the client prefers a softer claim)  
**Reason:** Manufacturer matches commercial SERPs; PCB/software must not appear in the H1.  
**Client approval required:** YES — **and** PCB/software verification before any capability-list edit

**Priority:** P1 (blocked on claim verification). Impact: High. Effort: Medium.

---

### Capabilities Hub

**Route:** `/capabilities`  
**File:** `src/app/capabilities/page.tsx`

| Field | Actual |
|---|---|
| Title | Manufacturing Capabilities |
| H1 | Engineering-Grade Cable Assembly Services |
| Body | Card grid from `capabilities` in `src/lib/data.ts` (`name`, `short`, `bullets`, `getCapabilityImage`). No explainer of harness vs cable vs box-build |

**Primary keyword:** cable assembly manufacturing capabilities (hub, not a money query)  
**Secondary:** links only

**Intent:** Navigational  
**Visitor:** Someone already on the site, or a query too vague for a money page  
**Action:** Choose a child URL

**KEEP:** Five cards. Do not target “wire harness manufacturer” here.

**ADD LATER:** 3–4 sentence decision guide (branched loom → harness; jacketed interconnect → cable; NPI → prototype; small lots → low volume; enclosed unit → box-build).

**Current H1:** Engineering-Grade Cable Assembly Services  
**Recommended H1:** Keep as hub language, or “Cable Assembly Manufacturing Capabilities”  
**Client approval required:** YES

**Priority:** P2. Impact: Medium. Effort: Small.

---

## 6. Industry Pages

Shared template:

- `IndustryServiceHero` (H1)
- Industry Overview + Technical Requirements card (**industrial page has no spec card**)
- Sidebar: Get Expert Consultation → `/rfq`; Related Services (usually cable + harness + prototype; power-panel adds box-build)
- `IndustryExplainer`, `IndustryVisualBand`, optional gallery
- H2: Industry Challenges We Address / Our Solutions
- Applications
- Quality Standards for Your Industry (same three quality cards as capability pages)
- Other industries (three cards)
- CTA: “Ready to Discuss Your Industry Requirements?”

Related Services never include `/quality/testing`, `/quality/certifications`, `/facility`, or the EV↔automotive sibling.

---

### Industries Hub

**Route / file:** `/industries` · `src/app/industries/page.tsx`  
**Title:** Industries We Serve  
**H1:** Trusted by Leading Industries  
**Intent:** Navigational  
**Primary:** industries we serve (hub)  
**KEEP:** Card grid.  
**MODIFY:** H1 is brand language; acceptable for a hub.  
**ADD:** One line that this is *application* pages, not a second service catalog.  
**Priority:** P2.

---

### Automotive

**Route / file:** `/industries/automotive` · `src/app/industries/automotive/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Automotive Cable Assembly Solutions |
| Hero | “High-Reliability wire harnesses and cable harnesses for automotive **and EV** applications.” |
| Overview | Explicitly includes EV manufacturers, BMS, ADAS |
| Specs | −40°C to +125°C; **12V to 800V DC**; ISO 16750-3; **IATF 16949 aligned** |
| Related | Cable, harness, prototype — **not** EV page |

**Primary keyword:** automotive wire harness manufacturer  
**Secondary:** sealed / LV vehicle electrical; cabin/engine interconnects

**Fence:** This page owns 12/24/48V vehicle electrical. HV / pack / charging belongs on `/industries/ev-battery-systems`.

**KEEP:** Temperature, vibration, sealed-environment story **if true**. “Aligned” not “certified.”

**MODIFY LATER:** Remove 800V and BMS/charging as *owned* applications; one sentence + link to EV. H1 “Solutions” → manufacturer language.

**ADD LATER:** Link to harness (primary capability) and EV page. Do not add PPAP/FAI unless verified.

**Current H1:** Automotive Cable Assembly Solutions  
**Recommended H1:** Automotive Wire Harness Manufacturer  
**Client approval required:** YES  
**IATF:** CLIENT VERIFICATION REQUIRED before any upgrade. Remain “aligned.”

**Priority:** P1. Impact: High. Effort: Medium.

---

### EV & Battery Systems

**Route / file:** `/industries/ev-battery-systems` · `src/app/industries/ev-battery-systems/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | EV & Battery Cable Assembly Manufacturing for EV & Energy Storage Systems (duplicated “EV”) |
| Specs | Up to 1000V DC; 200A–800A+; **UL, CSA, ISO 6469**; LSZH |
| Gallery | Charging guns / HV interconnects (`ev-battery-gallery.ts`) |
| Case study | `ev-prototype-development` (hipot in the study text, not on this page) |

**Primary keyword:** EV cable assembly manufacturer  
**Secondary:** HV interconnect; charging interconnect; pack/BMS sense leads (BMS *sense* can live here; automotive LV BMS cabin wiring should not)

**KEEP:** Voltage/current class that automotive should not own. Gallery.

**MODIFY LATER:** Shorten H1. “UL, CSA, ISO 6469” is labeled as values on a Technical Requirements card — easy to read as product listing. Copy currently implies alignment in the meta; the table does not say “aligned.” **CLIENT VERIFICATION REQUIRED.**

**ADD LATER:** Orange ID, HVIL, shielding, creepage — **only if verified**. Link to automotive (LV) and box-build (charging enclosure) after claim check. Hipot: do not add as a page-level standard test; it appears in a case study only.

**Current H1:** (long duplicate EV title)  
**Recommended H1:** EV Cable Assembly Manufacturer  
**Client approval required:** YES

**Priority:** P1. Impact: High. Effort: Medium.

---

### Medical Devices

**Route / file:** `/industries/medical-devices` · `src/app/industries/medical-devices/page.tsx`

| Field | Actual |
|---|---|
| Title | Medical Device Cable Assembly Manufacturing |
| H1 | Medical Device Cable Assembly & Wire Harness Manufacturing for Healthcare OEMs (**≠ title**) |
| Specs | FDA, ISO 13485, IEC 60601; **ISO 10993 compliant materials**; autoclave/EtO/gamma; **IEC 60601-1 tested** |
| Related | Cable, harness, prototype — **not** `/quality/certifications` or the medical case study |

**Primary keyword:** medical cable assembly manufacturer  
**Secondary:** ISO 13485 cable assembly; lot traceability (the verified QMS story)

**KEEP:** ISO 13485:2016 as the differentiator (sitewide verified). Traceability language that matches `site.ts` FAQs.

**MODIFY LATER:** Align H1 with title. Spec table: IEC 60601-1 tested, ISO 10993, sterilization, FDA as a VezeWire capability — **CLIENT VERIFICATION REQUIRED.** Do not treat them as SEO proof until confirmed. Retract or qualify if untrue.

**ADD LATER:** Link to `/quality/certifications` and `/resources/case-studies` (medical imaging study). Patient-contact vs non-contact **only if verified**.

**Current H1:** Medical Device Cable Assembly & Wire Harness Manufacturing for Healthcare OEMs  
**Recommended H1:** Medical Cable Assembly Manufacturer  
**Reason:** Title/H1 mismatch; dual service in H1 re-opens harness cannibalization. ISO 13485 can live in the first paragraph, not stuffed into H1.  
**Client approval required:** YES

**Priority:** P0 together with certifications (this is the cert-to-market page). Impact: Critical. Effort: Medium.

---

### Aerospace

**Route / file:** `/industries/aerospace` · `src/app/industries/aerospace/page.tsx`

| Field | Actual |
|---|---|
| Title | Aerospace Cable Assembly Manufacturing |
| H1 | Aerospace **& Defense** Cable Assembly Manufacturing |
| Specs | −65°C to +200°C; M22759, MIL-W-16878; **AS9100 aligned**; testing **per MIL-STD-810** |
| Meta | AS9100 alignment, not certified |

**Primary keyword:** aerospace cable assembly manufacturer  
**Secondary:** high-rel interconnect; traceability

**KEEP:** “Aligned” if the client confirms that word is accurate. Do not upgrade to certified.

**MODIFY LATER:** H1 adds Defense; there is no `/industries/defense`. Same issue as homepage solar/defense.

**ADD LATER:** Nothing that implies AS9100 or ITAR unless verified.

**Current H1:** Aerospace & Defense Cable Assembly Manufacturing  
**Recommended H1:** Aerospace Cable Assembly Manufacturer  
**Client approval required:** YES  
**AS9100 / MIL-STD-810 / M22759:** CLIENT VERIFICATION REQUIRED

**Priority:** P2 until claims are verified. Impact: Medium. Effort: Small–Medium.

---

### Robotics

**Route / file:** `/industries/robotics` · `src/app/industries/robotics/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Robotics Cable Assembly Solutions |
| Specs | >10 million flex cycles; continuous flex / torsion / drag chain; 5× bend radius |

**Primary keyword:** robotics cable assembly  
**Secondary:** high-flex / drag-chain cable

**KEEP:** Flex specs — this is the most specific industry page. Gallery.

**MODIFY LATER:** H1 “Solutions” → manufacturer if the client wants query alignment.

**ADD LATER:** Dress-pack vs cabinet wiring **if true**. Link to `/capabilities/prototype-manufacturing` (NPI-heavy programs).

**Current H1:** Robotics Cable Assembly Solutions  
**Recommended H1:** Robotics Cable Assembly Manufacturer  
**Client approval required:** YES  
**Flex-cycle number:** keep only if verified (already on-page; do not inflate).

**Priority:** P1. Impact: High. Effort: Small.

---

### Industrial Equipment

**Route / file:** `/industries/industrial-equipment` · `src/app/industries/industrial-equipment/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Industrial Equipment Cable Assembly |
| Spec card | **Missing** (only industry detail page without `technicalRequirements`) |
| Overview | CNC, process equipment, control panels (overlaps power-panel) |
| Gallery | Cleaning-machine harness kits (`industrial-gallery.ts`) |

**Primary keyword:** industrial wire harness manufacturer  
**Secondary:** machine interconnects / factory equipment harness kits

**KEEP:** Gallery’s actual application (cleaning / factory machines) as the proof.

**MODIFY LATER:** Overview is generic “all industrial.” Narrow to photographed work. Do not own control-panel wiring (power-panel page).

**ADD LATER:** Spec card **only with verified values**. Link to industrial case study on `/resources/case-studies`. Link to harness page.

**Current H1:** Industrial Equipment Cable Assembly  
**Recommended H1:** Industrial Wire Harness Manufacturer  
**Client approval required:** YES

**Priority:** P2. Impact: Medium. Effort: Medium.

---

### Agricultural Equipment

**Route / file:** `/industries/agricultural-equipment` · `src/app/industries/agricultural-equipment/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Agricultural Equipment Cable Assembly Manufacturing |
| Specs | UV/dust/mud; IP67/IP69K available; −40°C to +105°C; chemical/fertilizer |
| Gallery | M12 controller harnesses |

**Primary keyword:** agricultural wire harness  
**Secondary:** IP67/IP69K interconnects (if “available” is true)

**KEEP:** Environment specs if accurate. Niche page is worth keeping.

**MODIFY LATER:** H1 can stay close; optional “Manufacturer.”

**ADD LATER:** Link to harness page. Do not invent OEM names.

**Current H1:** Agricultural Equipment Cable Assembly Manufacturing  
**Recommended H1:** Agricultural Equipment Wire Harness Manufacturer  
**Client approval required:** YES  
**IP ratings:** CLIENT VERIFICATION REQUIRED if used as a general capability rather than “available on some programs.”

**Priority:** P2. Impact: Medium. Effort: Small.

---

### Power Panel

**Route / file:** `/industries/power-panel` · `src/app/industries/power-panel/page.tsx`

| Field | Actual |
|---|---|
| Title / H1 | Power Panel Cable Assembly Solutions |
| Overview | MCC/PCC, switchgear, control panels |
| Specs | MTW, TFFN, THHN; ferrules/lugs; up to 1000V AC |
| Related | Cable, harness, **box-build** (unique) |
| Gallery | 60kV EV charging panels — closer to EV + box-build than UL 508A panel shops |

**Primary keyword:** control panel wire harness / panel wiring kits  
**Secondary:** MTW/THHN; ferrule/lug kits; box-build for power equipment

**KEEP:** Wire types and ferrule language (distinct from EV orange HV). Box-build related link.

**MODIFY LATER:** Gallery vs MCC/PCC copy. Send charging-panel photography to EV + box-build.

**ADD LATER:** Link to industrial case study (panel-harness kits) if the client agrees that study belongs here or on industrial.

**Current H1:** Power Panel Cable Assembly Solutions  
**Recommended H1:** Control Panel Wire Harness Kits (exact wording is a client/positioning choice)  
**Client approval required:** YES

**Priority:** P1. Impact: High. Effort: Medium.

---

## 7. Quality Pages

### Hub — `/quality` · `src/app/quality/page.tsx`

**Title:** Quality & Compliance  
**H1:** Quality you can audit.  
**Body:** Three cards to certifications, testing, process.  
**Intent:** Navigational  
**KEEP:** Hub role.  
**ADD LATER:** One sentence: ISO 13485 + ISO 9001 are the certificates; testing methods live on `/quality/testing`.  
**Priority:** P2.

### Certifications — `/quality/certifications` · `src/app/quality/certifications/page.tsx`

**Title / H1:** Certifications & Compliance  
**Body:** Two cards, ISO 13485:2016 and ISO 9001:2015, SVG logos, short blurbs. No registrar, number, scope, legal entity.  
**Primary keyword:** ISO 13485 cable assembly manufacturer  
**Secondary:** ISO 9001 manufacturing QMS  

**KEEP:** Only these two certificates.  
**ADD LATER:** Scope and which legal entity holds them — **blocked on client verification of VezeWire USA vs VezeWire Technologies Private Limited.**  
**DO NOT ADD:** IPC, IATF, AS9100, UL, ITAR unless verified.  
**Current H1:** Certifications & Compliance  
**Recommended H1:** Keep, or “ISO 13485 and ISO 9001 Certified Cable Assembly Manufacturing”  
**Client approval required:** YES  
**Priority:** P1. Impact: High. Effort: Small (copy) / Large (if certificate files are published).

### Testing — `/quality/testing` · `src/app/quality/testing/page.tsx`

**Title / H1:** Testing Capabilities  
**Description / body:** Exactly two bullets — 100% continuity; manual dimension and visual inspection. No process photo (though `wf-testing.jpg` exists on the process page). No CTA except back to Quality.  

This is still the **thinnest commercial URL** in the repo. Competitors and the medical/EV case studies talk about hipot; this page does not.

**Primary keyword:** cable assembly testing  
**Secondary:** wire harness continuity testing (as a method, not a new claim)

**KEEP:** The two verified methods. They match homepage `testingProcedures` and capability quality cards.

**ADD LATER:** Explain *how* continuity and visual/dimension are done (fixture, 100% vs sample, what fails a lot). Reuse `wf-testing.jpg` if the client wants a photo. Link from capability/industry pages.

**DO NOT ADD unless verified:** hipot, IR, pull-force, crimp-height, IPC class. Hipot appears in `caseStudies` process arrays in `src/lib/site.ts` as program-specific narrative, not as a sitewide method.

**Current H1:** Testing Capabilities  
**Recommended H1:** Keep  
**Client approval required:** YES for any added methods  
**Priority:** P0. Impact: Critical. Effort: Medium (copy only; claims are the blocker).

### Process — `/quality/process` · `src/app/quality/process/page.tsx`

**Title / H1:** Manufacturing Process  
**H2:** Controls that travel with the build  
**H3s:** Consultation, Design review, Prototyping, Production, Testing, Delivery (photographed stages)  
**Links:** `/rfq`, `/quality/testing` in the hero  
**Testing stage copy:** still continuity + visual/dimension only  

**Primary keyword:** wire harness manufacturing process / cable assembly manufacturing process  
**Intent:** Informational with commercial follow-on  

**KEEP:** Six-stage photographed workflow. This is the strongest quality URL.

**ADD LATER:** In-body links to harness, cable, facility. Do not turn process into a second testing encyclopedia.

**Current H1:** Manufacturing Process  
**Recommended H1:** Keep, or “Cable Assembly Manufacturing Process”  
**Client approval required:** YES  
**Priority:** P1. Impact: High. Effort: Small.

---

## 8. About / Facility

### About — `/about` · `src/app/about/page.tsx`

| Field | Actual |
|---|---|
| Title | About VezeWire USA |
| H1 | Engineering Excellence in Cable Assembly Manufacturing |
| H2 | **US-Focused Manufacturing from Bangalore**; Why OEMs Choose VezeWire; Certifications & Standards; Our Locations |
| Stats | Same 10,000+ / 99.8% / 25+ / 2–4 weeks as homepage |
| Locations | Folsom block + `site.manufacturingFacility` (company name, Bengaluru address, India phones) |
| Description | “certified production in Bangalore, India” |

**Primary keyword:** VezeWire / OEM cable assembly manufacturer (company)  
**Secondary (supporting, not H1):** Bangalore / Bengaluru cable assembly manufacturer — **on this page**, not on every capability H1

**Intent:** Navigational + local commercial  
**Visitor:** Someone asking “who is VezeWire” or “where are they”  
**Action:** Contact or RFQ

**KEEP:** Folsom + Bangalore story; ISO pair; US representation. This is the right URL for location intent. **Do not create `/bangalore`.**

**MODIFY LATER:** Title may include Folsom/Bengaluru if the client wants location SERPs. H1 is generic “excellence.” Stats same verification as homepage.

**ADD LATER:** One clear sentence of *operating* footprint (sales vs plant) **without** asserting parent/subsidiary. JSON-LD must stay without `subOrganization` until the client defines the relationship.

**Current H1:** Engineering Excellence in Cable Assembly Manufacturing  
**Recommended H1:** About VezeWire USA — Cable Assembly Manufacturing for US OEMs (exact wording client-owned)  
**Client approval required:** YES  
**Priority:** P1. Impact: High. Effort: Small.

### Facility — `/facility` · `src/app/facility/page.tsx`

| Field | Actual |
|---|---|
| Title | Manufacturing Facility |
| H1 | Inside the facility that ships your program. |
| H2s | Production Floor; Assembly Stations; Testing Equipment; Engineering Team; Quality Inspection; Production Capacity (`facilitySections`); Want to qualify our facility? |
| Testing Equipment copy | Continuity testers and inspection scopes for manual dimension and visual inspection |
| Address | **Not in the page body.** NAP is footer-only |
| Video | `/assets/facility-masks.mp4` |
| Meta | “VezeWire USA manufacturing facility” — does not say Bengaluru |

**Primary keyword:** cable assembly manufacturing facility (Bengaluru as supporting fact)  
**Intent:** Trust / local / GEO  

**KEEP:** Photographed/video floor; form-board / crimp / test language in `facilitySections`; continuity-only testing description (consistent).

**ADD LATER:** City and plant identity on the page (Bengaluru). Link to certifications. Do not invent which legal entity “owns” the building.

**Current H1:** Inside the facility that ships your program.  
**Recommended H1:** Keep the voice, add place if approved: e.g. include Bengaluru in the H1 or first sentence  
**Client approval required:** YES  
**Priority:** P1. Impact: High. Effort: Small.

---

## 9. RFQ / Contact

### RFQ — `/rfq` · `src/app/rfq/page.tsx` · `ContactForm` `type="rfq"`

| Field | Actual |
|---|---|
| Title | Request a Quote |
| H1 | Send drawings. Get a quote in **48 hours.** |
| Hero / meta | DFM + quote in **one to two business days** |
| Form | Name, company, work email, phone, industry select, description, file upload UI (PDF, DXF, STEP, XLSX, up to 10) |
| Submit | `preventDefault` + `alert("Thank you! Our team will respond within one business day.")` — **no backend, no file upload** |
| Other link | Contact our engineering team → `/contact` |

**Primary keyword:** cable assembly RFQ / wire harness RFQ  
**Intent:** Transactional  
**Keep indexed:** YES (already in sitemap). Do not noindex.

#### SEO recommendations (visible copy, later)

- Reconcile 48 hours vs 1–2 business days vs homepage CTA 24–48 hours vs site FAQ 1–2 business days
- Checklist next to the form: drawing, BOM with manufacturer PNs, volume, test spec, target date
- Links to `/quality/process` and `/facility`
- Trust line: ISO 13485/9001 **without** new certs

#### Conversion recommendations

- Same checklist (helps qualified enquiries even before SEO)

#### Engineering / backend (not SEO)

- Form does not submit. Files are not stored. Ranking `/rfq` will not create leads until capture exists.
- **Do not fix in an SEO content phase.** Documented in the approval list as conversion work.

**Current H1:** Send drawings. Get a quote in 48 hours.  
**Recommended H1:** Keep the transactional voice; fix the SLA to one true number after the client picks it  
**Client approval required:** YES  
**Priority:** P1 SEO copy; **separate** P0 conversion/engineering for the `alert()` submit.

### Contact — `/contact` · `src/app/contact/page.tsx`

| Field | Actual |
|---|---|
| Title | Contact VezeWire USA (template also appends `\| VezeWire USA` — duplication noted in Phase 2B approval doc) |
| H1 | Contact Our Engineering Team |
| H2 | Send Us a Message; Direct Contact; Common Questions |
| NAP | US + India phones, `mp@vezewire.com`, both addresses, 9 AM–6 PM PST |
| FAQs | Quote speed 24–48 hours; engineering; MOQ 1 to 10,000+/month; consultation hours |
| Form | Same `alert()` pattern |

**Primary keyword:** contact VezeWire  
**Intent:** Navigational + NAP  

**KEEP:** Dual NAP from `site.ts`. Do not make Contact the Bangalore manufacturer landing page.

**MODIFY LATER:** FAQ overlap with homepage/resources (engineering, MOQ). Quote SLA must match RFQ. Title duplication.

**Current H1:** Contact Our Engineering Team  
**Recommended H1:** Keep  
**Client approval required:** YES if changed  
**Priority:** P2 for copy; backend same as RFQ.

---

## 10. Resources

### Hub — `/resources` · `src/app/resources/page.tsx` + `ResourcesHub.tsx` + `src/lib/resources-articles.ts`

- H1: Cable Assembly Resources & Technical Insights
- Cards with titles, excerpts, dates, read times
- CTA **Read Article → `/contact`**
- No `/resources/[slug]` routes
- `popularTopics` shows counts **15 / 12 / 10** etc. There are 11 objects in `resourceArticles`. Those counts are not a real corpus size.

**Intent today:** Looks informational; behaves like a contact funnel.  
**Future:** Either real articles (new pages — later phase, client approval) or relabel CTAs so they do not claim an article exists.

**Do not create article routes in this spec’s implementation window.** Priority for *real* articles: P3.

**IATF risk:** Card title “Automotive Wire Harness Manufacturing: Meeting IATF 16949 Requirements” overstates the live automotive page (“aligned”). If articles are ever written, that title needs verification.

### Case studies — `/resources/case-studies`

- H1: Programs we've shipped.
- Three studies from `caseStudies` in `site.ts` (medical hipot narrative; industrial UL 508A MTW kits; EV 14-day prototype + hipot)
- Slugs exist in data only (`medical-imaging-assembly`, etc.)
- Homepage cards all link here, not to per-study URLs

**KEEP:** Listing page. Anonymized (no customer names) — do not invent logos.  
**ADD LATER:** Links *from* medical / industrial / EV industry pages to this listing. Per-study URLs are optional P3.  
**Hipot in studies:** Keep as program narrative if true; do not promote to `/quality/testing` as universal.

### Guides — `/resources/guides`

- Three titles (DFM checklist; harsh-environment connectors; HV best practices)
- No article bodies

**Same decision as the hub:** relabel or write later. Do not rank this URL until there is content.

### FAQs — `/resources/faqs`

- All 7 `faqs` from `site.ts`
- JSON-LD FAQPage (Phase 2B) — **do not change schema in this phase**
- Link to `/contact`

**KEEP:** As the canonical FAQ URL. Homepage should keep a subset and point here.  
**MODIFY LATER:** When capability FAQs become unique, do not clone them here unless they are company-level.

---

## 11. Keyword-to-Page Map

One primary topic per URL. No volume numbers.

| Page | Primary topic |
|---|---|
| `/` | OEM cable assembly manufacturer (US) |
| `/capabilities` | Manufacturing capabilities hub |
| `/capabilities/custom-cable-assembly` | custom cable assembly manufacturer |
| `/capabilities/wire-harness-assembly` | custom wire harness manufacturer |
| `/capabilities/prototype-manufacturing` | prototype cable assembly |
| `/capabilities/low-volume-manufacturing` | low volume cable assembly manufacturer |
| `/capabilities/box-build-assembly` | box build assembly manufacturer |
| `/industries` | industries hub |
| `/industries/automotive` | automotive wire harness manufacturer |
| `/industries/ev-battery-systems` | EV cable assembly manufacturer |
| `/industries/medical-devices` | medical cable assembly manufacturer |
| `/industries/aerospace` | aerospace cable assembly manufacturer |
| `/industries/robotics` | robotics cable assembly |
| `/industries/industrial-equipment` | industrial wire harness manufacturer |
| `/industries/agricultural-equipment` | agricultural wire harness |
| `/industries/power-panel` | control panel wire harness / panel kits |
| `/quality` | quality hub |
| `/quality/certifications` | ISO 13485 cable assembly manufacturer |
| `/quality/testing` | cable assembly testing |
| `/quality/process` | cable/wire harness manufacturing process |
| `/about` | VezeWire company + location (Folsom / Bengaluru supporting) |
| `/facility` | manufacturing facility (Bengaluru supporting) |
| `/rfq` | cable assembly / wire harness RFQ |
| `/contact` | contact VezeWire |
| `/resources` | resources hub (not ready to rank) |
| `/resources/case-studies` | cable assembly case studies |
| `/resources/guides` | not ready |
| `/resources/faqs` | manufacturer FAQ |

Location-modified queries (Bangalore/Bengaluru/India): **About + Facility only.** Not capability H1s. No city routes.

---

## 12. Search Intent Map

| Page | Intent | Buyer stage | Visitor | Expected action |
|---|---|---|---|---|
| `/` | Commercial investigation | Awareness / consideration | OEM procurement | Understand partner → RFQ or capability |
| Capability details | Commercial investigation | Consideration | Engineer + buyer | Confirm process fit → RFQ |
| Prototype | Commercial / transactional | NPI | R&D / startup | First-article RFQ |
| Industry details | Industry commercial | Consideration | Sector engineer | Confirm environment fit → RFQ |
| `/quality/testing` | Technical commercial | Evaluation | Quality / NPI | Trust methods → RFQ |
| `/quality/process` | Informational + commercial | Evaluation | Engineer | Understand flow → RFQ |
| `/quality/certifications` | Trust | Evaluation | QA / regulatory | Confirm ISO → RFQ |
| `/about` `/facility` | Navigational + local | Evaluation | Any | Confirm footprint |
| `/rfq` | Transactional | Decision | Buyer | Submit package |
| `/contact` | Navigational | Any | Any | Call / email |
| Resources | Informational | Education | Mixed | Today: dead-end to contact |

---

## 13. Cannibalization Map

| Conflict | Severity | Primary URL | Supporting URL | Each should own |
|---|---|---|---|---|
| Homepage vs cable assembly | High | `/` = company / OEM partner | `/capabilities/custom-cable-assembly` = how custom cables are built | Homepage must not try to rank as the service page; cable page must not rewrite the company story |
| Homepage vs wire harness | High | Harness **service** = `/capabilities/wire-harness-assembly` | Homepage mentions harness once with a link | Do not put “wire harness manufacturer” in the homepage title as co-primary |
| Harness vs cable | High | Harness = branched looms / form-board | Cable = jacketed / overmold / coax | Each mentions the other once. Stop “Cable Harness” H3 on the cable page. Stop coax/overmold as harness-page overview |
| Automotive vs EV | High | Automotive = LV vehicle electrical | EV = HV / charging / pack | Automotive drops 800V/BMS charging as owned apps; one link to EV |
| Prototype vs low volume | Medium | Prototype = NPI / 1–50 / iteration | Low volume = 50–5,000 / releases / no amortization | Remove cross-promises from overviews |
| Box-build vs power-panel vs industrial | Medium | Box-build = enclosure integration | Power-panel = panel wiring kits | Industrial = machine interconnects (gallery). Charging panels → EV + box-build |
| Quality vs testing vs process | Low if fenced | Certs = certificates | Testing = methods | Process = workflow |
| Capabilities hub vs details | Low | Hub = chooser | Details = money queries | Hub H1 must not be “wire harness manufacturer” |
| Industries hub vs details | Low | Hub = index | Details = sector | |
| Medical H1 vs harness page | Medium | Medical = ISO 13485 sector | Harness = product | Medical H1 should not try to rank as the harness manufacturer URL |
| Resources “articles” vs contact | High (UX/SEO) | Contact = contact | Resources = content | “Read Article” to `/contact` is a false destination |
| Cable harness (query) | Medium | Do **not** create a third URL | Split between cable + harness pages | Phrase is mixed in the market; heading “Cable Harness” makes it worse |

Do not merge harness+cable or prototype+low-volume. Do not add city pages to “solve” Bangalore queries.

---

## 14. Future Internal Linking Plan

All of these are **visible**. Do not add them now. Client approval: YES.

| # | Source | Destination | Anchor / topic | Reason |
|---|---|---|---|---|
| L1 | `/` | `/capabilities/wire-harness-assembly` | custom wire harness manufacturing | Handoff the secondary product |
| L2 | `/` | `/capabilities/custom-cable-assembly` | custom cable assemblies | Handoff the primary service URL |
| L3 | `/` | `/capabilities/box-build-assembly` | box-build | Third product, not homepage primary |
| L4 | `/capabilities/wire-harness-assembly` | `/capabilities/custom-cable-assembly` | cable assembly (related, not the same) | Fence |
| L5 | `/capabilities/custom-cable-assembly` | `/capabilities/wire-harness-assembly` | wire harness / branched looms | Fence |
| L6 | `/capabilities/prototype-manufacturing` | `/capabilities/low-volume-manufacturing` | pilot / low-volume production | Stage handoff |
| L7 | `/capabilities/low-volume-manufacturing` | `/capabilities/prototype-manufacturing` | first article / NPI | Reverse handoff |
| L8 | `/capabilities/wire-harness-assembly` | `/industries/automotive`, `industrial-equipment`, `aerospace`, `robotics` | sector names | Types list currently has no links |
| L9 | `/capabilities/custom-cable-assembly` | `/industries/medical-devices`, `ev-battery-systems`, `robotics` | sector names | Overview lists sectors as text only |
| L10 | `/capabilities/box-build-assembly` | `/industries/power-panel` | panel / enclosure programs | Only reverse link exists today |
| L11 | `/industries/automotive` | `/industries/ev-battery-systems` | HV / EV battery interconnects | Cannibalization fence |
| L12 | `/industries/ev-battery-systems` | `/industries/automotive` | LV vehicle electrical | Reverse fence |
| L13 | `/industries/medical-devices` | `/quality/certifications` | ISO 13485 | Trust path |
| L14 | `/industries/medical-devices` | `/resources/case-studies` | medical imaging program | Proof currently orphaned |
| L15 | `/industries/industrial-equipment` | `/resources/case-studies` | industrial harness kit study | Same |
| L16 | `/industries/ev-battery-systems` | `/resources/case-studies` | EV prototype study | Same |
| L17 | `/industries/*` (regulated) | `/quality/testing` | how assemblies are tested | Related Services omits quality |
| L18 | `/quality/process` | `/capabilities/wire-harness-assembly`, `custom-cable-assembly`, `/facility` | process applied to products / plant | Hero only links RFQ + testing |
| L19 | `/rfq` | `/quality/process`, `/facility` | what happens after you send drawings | Form-only page |
| L20 | `/facility` | `/quality/certifications` | ISO at the plant | Facility has no cert link |
| L21 | `/about` | `/facility`, `/contact` | plant tour / NAP | Locations H2 can point to facility |
| L22 | Capability pages | `/quality/testing` | continuity + visual/dimension | Quality cards are not links today |

Footer/nav already list these URLs. The gap is **in-body** links with descriptive anchors.

---

## 15. Future FAQ Strategy

**Do not write or add FAQ sections now. Do not add FAQ schema.** Phase 2B FAQPage on `/`, `/contact`, `/resources/faqs` stays as-is until unique visible FAQs exist elsewhere.

### Duplicated today

| Question theme | Where |
|---|---|
| Engineering support | Homepage/site `faqs`; all 5 capability pages; contact FAQs |
| Quality / ISO | Site `faqs`; all 5 capability pages |
| MOQ | Site `faqs`; contact FAQs (wording differs: 1–10 vs 1 unit; 10,000+) |
| Prototype + production | All 5 capability pages (useless on the prototype URL) |
| Quote speed | Contact 24–48 hours; RFQ 48 hours / 1–2 days; site FAQ 1–2 days; homepage CTA 24–48 hours |

### Weak

- Capability “drawings helpful but not required” under-specifies a manufacturer RFQ
- Capability quality FAQ is a paste of the three quality cards
- Contact “Do you provide engineering support?” is not contact-specific

### Missing (future topics, not copy)

| Page | Future FAQ topics |
|---|---|
| `/` | Who is the US contact vs where product is built (**wording after client verifies relationship**); what you actually manufacture (with links) |
| Harness | Harness vs cable assembly; what a form-board RFQ includes; multi-branch vs point-to-point |
| Cable | Overmold yes/no; shield types; harness vs this page |
| Prototype | MOQ 1–50; revision loop; when you move to low-volume |
| Low volume | 50–5,000; tooling amortization; releases |
| Box-build | What is in scope (enclosure stuffing vs PCB/software — **after verification**) |
| Automotive | LV vs EV page; what “IATF aligned” means (**if client allows that explanation**) |
| Medical | What ISO 13485 covers vs device approval |
| Testing | What 100% continuity means; what is *not* claimed |
| RFQ | What to attach; SLA once there is one number |
| About | Folsom vs Bengaluru roles without legal fiction |

Buyer questions belong on RFQ + capability pages. Technical method questions belong on testing. Company questions belong on About + resources/faqs.

---

## 16. GEO / AI Search Coverage

Visible copy is what models quote. JSON-LD currently identifies VezeWire USA, Folsom, services (capability nav labels), and a subset of FAQs. It does **not** assert the India legal entity as a sub-organization.

### Questions to answer later (by page)

| Question | Best URL | Verified on-page today | Missing | Needs client |
|---|---|---|---|---|
| What does VezeWire manufacture? | `/` + capability URLs | Cable assemblies, harnesses, box-build (scattered) | Clear three-product sentence with links | No |
| Where is manufacturing performed? | `/about`, `/facility` | Bangalore/Bengaluru in About and homepage highlights | Facility page body has no city | Relationship/entity |
| Where is the US office? | `/about`, `/contact` | Folsom NAP | Facility page silent | No |
| Who is VezeWire USA vs VezeWire Technologies Pvt Ltd? | `/about` | Names appear in About/Contact/Footer | Legal relationship | **YES — do not decide in copy or schema** |
| What harnesses? | `/capabilities/wire-harness-assembly` | Multi-branch, form-board | Definition vs cable | No |
| What cable assemblies? | `/capabilities/custom-cable-assembly` | Overmold, coax, AWG | Distinct from harness | No |
| Prototypes? | `/capabilities/prototype-manufacturing` | 1–50, 1–2 weeks | Fence vs low volume | Confirm lead time |
| Certifications? | `/quality/certifications` | ISO 13485:2016, ISO 9001:2015 | Scope, registrar, which entity | **YES** |
| What testing? | `/quality/testing` | Continuity + visual/dimension | Methods detail | Hipot and others **YES** |
| How to RFQ? | `/rfq` | Form UI | Checklist; working submit | Backend is engineering |

Do not add GEO paragraphs in this phase.

---

## 17. Business Claims Requiring Verification

Status for all rows: **CLIENT VERIFICATION REQUIRED** before strengthening. Do not invent answers.

| Claim | Where it lives now | Spec rule |
|---|---|---|
| Hipot / Hi-Pot | Case studies in `src/lib/site.ts` only | Do not add to `/quality/testing` as universal |
| Insulation resistance | Not claimed | Do not add |
| Pull-force testing | Not claimed | Do not add |
| IPC/WHMA-A-620 | Not claimed | Do not add (default) |
| IATF 16949 **certified** | Automotive spec = **aligned**; resources card title implies “meeting requirements” | Do not upgrade; fix article title if articles are written |
| AS9100 **certified** | Aerospace = **aligned** | Do not upgrade |
| IEC 60601-1 tested | Medical spec table | Verify or retract |
| ISO 10993 materials | Medical spec table | Verify or retract |
| Sterilization (autoclave/EtO/gamma) | Medical spec table | Verify or retract |
| FDA as VezeWire capability | Medical spec “Regulatory” | Verify (registration vs customer’s device) |
| UL / CSA / ISO 6469 | EV spec table (not marked “aligned”) | Do not treat as listed product |
| MIL-STD-810 | Aerospace spec | Verify |
| M22759 / MIL-W-16878 | Aerospace spec | Verify |
| ISO 16750-3 | Automotive spec | Verify |
| PCB assembly / software load | Box-build capability list | Verify or remove; contradicts site FAQ |
| 10,000+ / 99.8% / 25+ countries | Home, About, facility capacity blurb | Verify methodology |
| 48h vs 1–2 days vs 24–48h quote SLA | RFQ, contact, homepage, FAQs | Pick one true number |
| Solar / defense / renewable as sectors | Home hero, footer, several overviews | No industry URLs; confirm or narrow |
| Customer names / logos | None (anonymized studies) | Do not invent |
| Flex >10 million cycles | Robotics spec | Keep only if true |
| IP67/IP69K | Agricultural spec “available” | Do not generalize |
| VezeWire USA ↔ VezeWire Technologies Pvt Ltd | About/Contact/Footer visible; **not** in JSON-LD | Do not add `subOrganization` or legal wording |

---

## 18. Metadata Recommendations

Even though metadata is not on-page chrome, **this program is deferring all positioning changes** until client approval. Do not implement these now.

| Page | Current title | Recommended title | Current description (summary) | Recommended description | Reason | Client approval |
|---|---|---|---|---|---|---|
| `/` | Cable Assembly **& Wire Harness** Manufacturing for OEMs | Precision Cable Assembly Manufacturing for OEMs \| VezeWire USA | Mix of all products + ISO | OEM cable assemblies; mention harness as secondary; ISO pair; Folsom/Bengaluru optional | Stop co-primary harness | YES |
| Harness | Wire Harness Assembly Manufacturing | Custom Wire Harness Manufacturer | Manufacturer + many industries + ISO | Branched looms / form-board; ISO; link-bait to RFQ | Money query | YES |
| Cable | Custom Cable Assembly Solutions | Custom Cable Assembly Manufacturer | Slogan + industries + defense | Overmold/shield/coax; not harness | Money query | YES |
| Prototype | Prototype Cable Assembly Services | Close to current | NPI, low MOQ | Keep; drop “low volume” if present | Fence | YES |
| Low volume | Low Volume Cable Manufacturing | Low-Volume Cable Assembly Manufacturer | Mentions prototype/pilot | 50–5,000, releases, no amortization | Fence | YES |
| Box-build | Box Build Assembly Services | Box Build Assembly Manufacturer | Includes US OEMs | Enclosure + harness integration; **no PCB/software until verified** | Claims | YES |
| Automotive | …Solutions | Automotive Wire Harness Manufacturer | Includes EV | LV automotive; not 800V | Fence | YES |
| EV | Long duplicate EV | EV Cable Assembly Manufacturer | UL/CSA/ISO 6469 | HV interconnect; do not claim listings | Claims | YES |
| Medical | …Manufacturing | Medical Cable Assembly Manufacturer | Biocompatible + ISO 13485 | Lead with ISO 13485; drop unverified IEC/10993 from meta until verified | Claims | YES |
| Aerospace | …Manufacturing | Aerospace Cable Assembly Manufacturer | AS9100 alignment | Keep “aligned”; no Defense unless a page exists | Claims | YES |
| About | About VezeWire USA | About VezeWire USA \| Folsom & Bengaluru (optional) | Bangalore production | Location intent without a city URL | YES | YES |
| Facility | Manufacturing Facility | Manufacturing Facility \| Bengaluru (optional) | Does not name city | Name the plant location | GEO | YES |
| RFQ | Request a Quote | Keep | 1–2 days | Match the one approved SLA | Consistency | YES |
| Testing | Testing Capabilities | Keep | Two methods | Stay honest; do not add hipot in meta | Claims | YES |
| Resources | Cable Assembly Resources & Technical Insights | Keep or “Resources” | Implies in-depth guides | Do not promise articles that 404-to-contact | Honesty | YES |

Contact title duplication (`Contact VezeWire USA | VezeWire USA`) is a template issue already on the approval list.

---

## 19. Page-by-Page Future Structure

### Homepage

1. Who VezeWire is  
2. What it manufactures (cable primary; harness + box-build linked)  
3. Proof (ISO, testing as claimed, facility)  
4. Industries (existing)  
5. Process snapshot  
6. Programs  
7. Company FAQs  
8. RFQ  

### Wire harness

1. What we manufacture (harness definition)  
2. Types / applications (with industry links)  
3. Engineering and form-board process  
4. Quality and testing (link)  
5. Prototype and production (links)  
6. RFQ contents  
7. Unique FAQs  

### Cable assembly

1. What a custom cable assembly is here  
2. Types (coax, overmold, shield — **not** “cable harness”)  
3. Process (real sentences)  
4. Industries (links)  
5. RFQ contents  
6. Unique FAQs  

### Prototype / low volume / box-build

Follow the same skeleton: definition → who it’s for → how it differs from the sibling page → process → RFQ → unique FAQs.

### Industry page

1. Sector definition and fence (esp. auto/EV)  
2. Applications actually built (gallery-aligned)  
3. Environment/specs **only if verified**  
4. Related capabilities (links)  
5. Quality path (certs/testing)  
6. Matching case study if any  
7. RFQ  

### Testing

1. What every assembly gets (the two methods)  
2. How it is done  
3. What is program-specific (do not list until verified)  
4. Link to process + RFQ  

### About / Facility

About: who, US buyer, plant as fact, locations, certs, CTA.  
Facility: where, what’s on the floor, testing equipment as currently described, qualify CTA.

### RFQ

1. One SLA  
2. What to send  
3. Form (unchanged until conversion phase)  
4. What happens next  

Do not implement these structures now.

---

## 20. Priority Matrix

| ID | Recommendation | Impact | Effort | Priority | Why |
|---|---|---|---|---|---|
| P0-1 | Fence homepage vs harness vs cable (title, overview, H3 “Cable Harness”) | Critical | Medium | P0 | Two money queries share copy |
| P0-2 | Expand `/quality/testing` with **only verified** methods | Critical | Medium | P0 | Thinnest commercial URL; case studies already say more than this page |
| P0-3 | Verify or retract medical spec-table claims | Critical | Small | P0 | Regulatory over-claim risk |
| P0-4 | Unique capability FAQs (after copy exists, schema can follow in a later phase) | High | Medium | P0 | Pages are indistinguishable in Q&A |
| P1-1 | Automotive vs EV fence + link | High | Medium | P1 | 800V lives on both |
| P1-2 | Prototype vs low-volume overview split | High | Small | P1 | Quantity bands already differ |
| P1-3 | Box-build PCB/software verify or remove | High | Small | P1 | Contradicts site FAQ |
| P1-4 | Power-panel vs charging-panel gallery/copy | High | Medium | P1 | Wrong visual for MCC/PCC story |
| P1-5 | In-body internal links (table §14) | High | Medium | P1 | Nav is not enough |
| P1-6 | Certifications depth (scope/entity) | High | Small | P1 | Blocked on entity relationship |
| P1-7 | About/Facility location sentences + facility city | High | Small | P1 | GEO without city pages |
| P1-8 | RFQ SLA consistency + checklist copy | High | Small | P1 | Three different quote times |
| P1-9 | Industry H1s Solutions → manufacturer (per page) | Medium | Small | P1 | Query match |
| P1-10 | Medical/industrial/EV → case-study listing links | Medium | Small | P1 | Proof is orphaned |
| P2-1 | Capabilities hub decision guide | Medium | Small | P2 | Hub has no chooser copy |
| P2-2 | Industrial spec card + gallery-aligned copy | Medium | Medium | P2 | Generic overview |
| P2-3 | Aerospace claims verify; H1 Defense | Medium | Small | P2 | Certification honesty |
| P2-4 | Robotics H1 + prototype link | Medium | Small | P2 | Already specific specs |
| P2-5 | Agricultural H1 polish | Low | Small | P2 | Niche |
| P2-6 | Contact FAQ / title duplication | Low | Small | P2 | Hygiene |
| P2-7 | Process page product/facility links | Medium | Small | P2 | Strong page, weak linking |
| P3-1 | Real resource articles or relabel “Read Article” | Medium | Large / Small | P3 | False content IA |
| P3-2 | Guide bodies | Low | Large | P3 | Empty titles |
| P3-3 | Per-case-study URLs | Low | Medium | P3 | Optional |
| CONV-1 | RFQ/contact backend | Critical for leads | Large | — | **Not SEO** |

---

## 21. Client Approval Items Added/Updated

Updated `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md` with Phase 3A findings that were missing or only generic:

- Per-page H1 recommendations (not only “industry Solutions vs manufacturer”)
- Quote-SLA contradiction (48h / 1–2 days / 24–48h)
- Homepage workflow “certification” vs testing page
- Facility page missing city/NAP in the body
- ResourcesHub “Read Article” → `/contact` plus fake popular-topic counts
- Resource card IATF title vs “aligned”
- Footer/home solar-defense-renewable vs missing industry routes
- Medical H1 ≠ title
- Aerospace H1 includes Defense
- EV H1 duplicates “EV”
- Specific internal-link list pointer (full table lives in this spec §14)
- Contact vs site FAQ overlap

Existing items (harness/cable split, cloned FAQs, stats, hipot, IPC, entity relationship, PCB/software, no city pages) remain; they were already correct.

---

## 22. Recommended Implementation Order

**After client approval, not now:**

1. **Claims pass** — medical/aerospace/EV/box-build/stats/SLA/entity. Retract or keep. Do not write SEO copy on top of unverified specs.  
2. **Money-page fences** — homepage title, harness overview, cable H3, auto vs EV.  
3. **Testing page** — deepen verified methods only.  
4. **Internal links** — §14, starting with L1–L12 and medical certs.  
5. **Unique FAQs** — capability + RFQ; then (later phase) FAQ schema on those URLs if still unique.  
6. **Hubs and location** — capabilities chooser; About/Facility sentences.  
7. **Resources honesty** — relabel CTAs (small) or articles (large, later).  
8. **RFQ backend** — parallel conversion track, not a copy sprint.

**Do not start Phase 3B or any implementation from this document until the client signs the consolidated approval list.**

---

*End of Phase 3A specification. Zero website files were modified to produce this document other than the two allowed docs.*
