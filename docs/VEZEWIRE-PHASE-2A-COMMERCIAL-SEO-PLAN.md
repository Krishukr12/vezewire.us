# VEZEWIRE Phase 2A — Commercial SEO Research

**Date:** 17 August 2026  
**Branch inspected:** `seo-phase-1`  
**Phase 1 commit:** `6dbefcbb288a0b2268aab9f705c1578fc6f38c87`  
**Production domain:** `https://vezewire.us/`  
**Type:** Research and implementation plan only. No website, metadata, schema, or UI was changed.

Keyword search-volume, CPC, ranking, and backlink numbers are **not included**. Paid Keyword Planner / Ahrefs / Semrush data was not available from the sources checked. Evaluation is based on: local page content, competitor page titles/H1s/structures, query intent, and SERP composition.

---

## 1. What I Reviewed

### Local routes and files

| Route | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/capabilities` | `src/app/capabilities/page.tsx` |
| `/capabilities/wire-harness-assembly` | `src/app/capabilities/wire-harness-assembly/page.tsx` |
| `/capabilities/custom-cable-assembly` | `src/app/capabilities/custom-cable-assembly/page.tsx` |
| `/capabilities/prototype-manufacturing` | `src/app/capabilities/prototype-manufacturing/page.tsx` |
| `/capabilities/low-volume-manufacturing` | `src/app/capabilities/low-volume-manufacturing/page.tsx` |
| `/capabilities/box-build-assembly` | `src/app/capabilities/box-build-assembly/page.tsx` |
| `/capabilities/[slug]` | `src/app/capabilities/[slug]/page.tsx` (shadowed by static pages for all current slugs) |
| `/industries` | `src/app/industries/page.tsx` |
| `/industries/automotive` | `src/app/industries/automotive/page.tsx` |
| `/industries/ev-battery-systems` | `src/app/industries/ev-battery-systems/page.tsx` |
| `/industries/medical-devices` | `src/app/industries/medical-devices/page.tsx` |
| `/industries/aerospace` | `src/app/industries/aerospace/page.tsx` |
| `/industries/robotics` | `src/app/industries/robotics/page.tsx` |
| `/industries/industrial-equipment` | `src/app/industries/industrial-equipment/page.tsx` |
| `/industries/agricultural-equipment` | `src/app/industries/agricultural-equipment/page.tsx` |
| `/industries/power-panel` | `src/app/industries/power-panel/page.tsx` |
| `/industries/[slug]` | `src/app/industries/[slug]/page.tsx` (shadowed) |
| `/quality` | `src/app/quality/page.tsx` |
| `/quality/certifications` | `src/app/quality/certifications/page.tsx` |
| `/quality/testing` | `src/app/quality/testing/page.tsx` |
| `/quality/process` | `src/app/quality/process/page.tsx` |
| `/about` | `src/app/about/page.tsx` |
| `/facility` | `src/app/facility/page.tsx` |
| `/rfq` | `src/app/rfq/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| `/resources` | `src/app/resources/page.tsx` |
| `/resources/case-studies` | `src/app/resources/case-studies/page.tsx` |
| `/resources/guides` | `src/app/resources/guides/page.tsx` |
| `/resources/faqs` | `src/app/resources/faqs/page.tsx` |

### Shared code and data

- `src/app/layout.tsx` — title template `%s | VezeWire USA`; default title includes both cable assembly and wire harness
- `src/lib/site.ts` — brand, Folsom + Bengaluru addresses, nav, FAQs, case studies, facility section copy
- `src/lib/seo.ts` — canonicals, sitemap path list
- `src/lib/data.ts` + `src/lib/extracted-data.json` — capability/industry records used by hubs and `[slug]` fallbacks
- `src/lib/capability-images.ts`, `src/lib/industry-images.ts`, gallery files under `src/lib/*-gallery.ts`
- `src/components/Header.tsx`, `Footer.tsx`, `ContactForm.tsx`, `CTASection` in `ui.tsx`
- `CapabilityMedia.tsx`, `IndustryMedia.tsx`, `ManufacturingImageSlider.tsx`, `ResourcesHub.tsx`

### External research

- Commercial SERPs for: wire harness manufacturer, custom wire harness manufacturer, cable assembly manufacturer, custom cable assembly, Bangalore/Bengaluru location variants, industry-modified queries, RFQ/testing queries
- Competitor sites listed in Section 11
- Google Trends documentation (relative interest only; **no absolute volume**)
- Market-size reports (Yazaki/Sumitomo/Aptiv-class automotive harness market). These describe industry size, not search demand, and are not used as keyword volume.

---

## 2. Current Website Structure

The local site is a **US-OEM-facing manufacturer site** branded **VezeWire USA**, with:

- Sales/engineering contact in Folsom, CA (`site.address`)
- Production described as VezeWire Technologies Private Limited in Singasandra, Bengaluru (`site.manufacturingFacility`)
- Certified claims used repeatedly: **ISO 13485:2016** and **ISO 9001:2015**
- Testing claims used repeatedly: **100% continuity testing** and **manual dimension and visual inspection**

Commercial architecture is already correct for SEO:

```
Home
 ├ Capabilities hub → 5 service pages
 ├ Industries hub → 8 industry pages
 ├ Quality hub → certifications / testing / process
 ├ Resources → case studies, guides (cards only), FAQs
 └ About / Facility / Contact / RFQ
```

Navigation in `src/lib/site.ts` exposes all of those routes. Footer repeats capabilities, industries, about, quality, facility, resources, contact, RFQ.

What the architecture does **not** yet do well:

1. Capability pages and industry pages barely link to each other (except a 3-item “Related Services” list on industry pages).
2. Capability pages share the same FAQ block and the same three quality cards.
3. Testing content is thinner than process content, even though buyers search for testing.
4. Resources “articles” in `src/lib/resources-articles.ts` are cards that link to `/contact`, not to article URLs. There are no article routes.
5. Homepage H1 is cable-assembly-first; title and body also push wire harness. That split is the main homepage keyword problem.

Verified commercial identity (from local copy, not invented):

- US OEMs as the buyer
- Bengaluru plant as manufacturing
- Folsom as US office
- Prototype through volume
- No IATF 16949 certification claimed as certified (automotive page says **“IATF 16949 aligned”**)
- No AS9100 certification claimed as certified (aerospace page says **“AS9100 aligned”**)

---

## 3. Homepage Review

**Route:** `/`  
**File:** `src/app/page.tsx`  
**Metadata:** uses `pageMetadata({ path: "/" })` so the document title is the layout default:

> VezeWire USA | Precision Cable Assembly & Wire Harness Manufacturing for OEMs

**Description:** `site.description` — custom cable assemblies, wire harnesses, box-build, US OEMs, eight industries, ISO 13485 and ISO 9001.

**H1:** `Precision Cable Assembly Manufacturing for OEMs`

The H1 does not mention wire harness. The title does. The hero paragraph mentions both: “wire harnesses and cable assemblies for medical devices, automotive electronics, solar energy systems, aerospace platforms, defense equipment, and industrial automation.”

**H2s (visible):**

- Engineering-Grade Cable Assembly Services (`SectionHeader` in capabilities band)
- Trusted by Leading Industries
- A manufacturing partner built for OEM programs
- Engineering & Manufacturing Workflow
- Technical Certifications & Compliance
- See where your harnesses are built.
- Programs we've shipped.
- Frequently Asked Questions
- Ready to Start Your Project? (`CTASection`)

**H3s:** Why-choose items (ISO Certified Quality, Rigorous Testing, Expert Engineering, Scalable Production); ISO 13485:2016; ISO 9001:2015; Quality Testing Procedures; three case-study titles from `caseStudies`.

**Stats in hero:** 10,000+ Units/Month; 99.8% Pass Rate; 2–4 Weeks Lead Time; 25+ Countries Served.

**Location on homepage:** “Bengaluru / ISO-certified plant” and “Folsom, CA / US sales & engineering” in `companyHighlights`. Bangalore is present but not in H1 or title.

**FAQs:** first 5 of `faqs` in `src/lib/site.ts` (lead time, quality standards, MOQ, engineering support, prototype-to-production). Link to `/resources/faqs`.

**CTAs:** `/rfq`, `/capabilities`, `/facility`, `/resources/case-studies`, phone number.

**Internal links:** capabilities showcase, industries showcase, facility, case studies listing (all three cards go to `/resources/case-studies`, not unique URLs), FAQs, RFQ.

**Images:** hero `/assets/hero-harness-Ced01Pw6.jpg` alt “Precision custom wire harness with gold-pin connectors manufactured by VezeWire USA”; ISO SVGs; `FacilityVideo`; capability/industry showcase photos.

**Intent today:** mixed. Title wants both services. H1 wants cable assembly manufacturer for OEMs. Body also sells wire harness, box-build, facility, FAQs.

**Is “wire harness manufacturer” appropriate for the homepage?** As a **secondary** topic, yes — the business builds harnesses and the hero image is a harness. As the **primary** homepage keyword, no. That should live on `/capabilities/wire-harness-assembly`. Putting it on the homepage as co-primary will cannibalize the dedicated page.

**Is “cable assembly manufacturer” appropriate?** Yes, as the homepage primary commercial phrase, matching the H1. Keep OEM in the positioning. That matches Folsom + US OEM copy.

**Should Bangalore/India be on the homepage?** Yes as a **trust/location fact**, already in the Why VezeWire band. It should not become the homepage primary keyword. Location-modified commercial queries belong on `/about` and `/facility`, with a supporting mention on Home.

**Should USA/OEM be emphasized?** Yes. The site is already named VezeWire USA. Homepage copy is already OEM-first. Keep that. Do not reposition the homepage as a Bangalore-only factory site.

**What the homepage should support later:**

- Who VezeWire is (US OEM partner, Bengaluru ISO plant)
- What it manufactures (cable assemblies + wire harnesses + box-build, pointed to child pages)
- Proof (ISO, testing, facility, 2–3 programs)
- Path to RFQ

**What should not be on the homepage:**

- Full test-method encyclopedia
- Full industry spec tables
- Keyword stuffing both “wire harness manufacturer Bangalore” and “US cable assembly manufacturer” into the H1
- Solar/defense as if they were built-out industry pages (hero mentions solar and defense; there are no `/industries/solar` or `/industries/defense` routes)

**Search intent:** Commercial / commercial investigation for an OEM choosing a cable assembly manufacturing partner.

**Priority:** P0 to clarify primary keyword vs H1 vs child pages. Effort: Medium.

---

## 4. Capability Pages Review

Shared pattern on all five detail pages:

1. `CapabilityServiceHero` (H1 = page title)
2. Service Overview
3. `CapabilityVisualBand`
4. Manufacturing Capabilities (bullet cards)
5. Optional `ManufacturingImageSlider`
6. Manufacturing Process (6 steps)
7. Quality Standards & Testing (same 3 cards: 100% Testing / ISO Certified / Full Traceability)
8. FAQs (same 4 questions on every page)
9. `CTASection` “Ready to Discuss Your Project?” → `/rfq` + `/contact`
10. Other capabilities (`CapabilityRelatedGrid`, 3 siblings)

The four FAQs are copy-pasted (quote info, engineering support, quality standards, prototype+production). They are not page-specific. That is a content and GEO problem: Google/AI cannot tell the pages apart from the Q&A block.

Quality cards are also copy-pasted. Testing is never more specific than continuity + visual/dimension.

None of the capability pages link to matching industry pages (automotive, medical, EV, etc.). Cross-linking is footer/nav only.

### 4.1 `/capabilities`

**Title:** Manufacturing Capabilities  
**H1:** Engineering-Grade Cable Assembly Services  
**Intent:** Navigational + commercial investigation (hub)  
**Content:** grid of five cards from `capabilities` in `src/lib/data.ts` (`name`, `short`, `bullets`, image from `getCapabilityImage`). No unique explainer of cable assembly vs wire harness vs box-build.  
**Missing:** a short decision guide (“if you need a branched loom → harness; a jacketed interconnect → cable assembly; an enclosed unit → box-build”).  
**Primary keyword later:** cable assembly manufacturing services / manufacturing capabilities (hub, not a money keyword).  
**Priority:** P2.

### 4.2 `/capabilities/wire-harness-assembly`

**Title:** Wire Harness Assembly Manufacturing  
**Description:** “Custom Wire Harness Manufacturers for Medical, Automotive, Renewable Energy, robotics & Industrial OEMs…”  
**H1:** Wire Harness Assembly Manufacturing  
**Hero description:** same manufacturer phrasing as the meta description, minus ISO.

**Overview actually says:** “Vezewire specializes in custom wire harness manufacturing **and cable assembly solutions**” and lists coaxial assemblies, overmolded cables, electromechanical assemblies. That is cable-assembly language on the harness page.

**H3:** Types of Wire Harness Solutions — Custom, Medical, Automotive, EV Battery & Charging, Industrial Control, Aerospace & Defense, Electromechanical.

**Capabilities list:** multi-branch, routing/bundling, connector/crimp, heat shrink, labeling, mounting hardware, weatherproof, custom fixtures.

**Process:** DFM → routing docs → sourcing → form boards → production → “Electrical testing and validation” described as continuity + final inspection.

**Images:** `wireHarnessGallery` (11 production photos with application-specific alts in `src/lib/wire-harness-gallery.ts`).

**Intent:** Commercial investigation. A buyer searching “wire harness manufacturer” is comparing suppliers, not asking “what is a harness.”

**What is missing (specific):**

- No definition of wire harness vs cable assembly, even though the overview mixes both.
- No RFQ packing list (drawings, BOM, AWG, connector PN, volume, test spec). FAQ says drawings “helpful but not required.”
- No form-board / pull-sheet explanation despite the visual band mentioning form-board routing.
- No industry links, despite listing medical/automotive/EV/aerospace in the types list.
- No IPC/WHMA-A-620 mention. Competitors (Kaweei, Ryan Technology, MAC) use that standard in H1/body. **Do not add it unless the business confirms it.** Marked as a decision.

**Recommended primary keyword:** custom wire harness manufacturer  
**Secondary:** wire harness manufacturing, wiring harness manufacturer, OEM wire harness manufacturer, medical/automotive/industrial as internal links not as this page’s H1.

**Buyer:** OEM / EMS procurement + hardware engineer.

**Priority:** P0. This is one of the two money pages.

### 4.3 `/capabilities/custom-cable-assembly`

**Title / H1:** Custom Cable Assembly Solutions  
**Hero description:** “Engineered for Performance. Built for Reliability.” (slogan, low search value)

**Overview:** custom cable assemblies for medical, automotive, aerospace, renewable energy, industrial, robotics, defense. Mentions overmolding, soldering, crimping, shielding, harness braiding.

**H3:** Types of Cable Harness Solutions — coaxial/triaxial, flat ribbon, overmolded, braided, potting, electro-mechanical harness assemblies. The heading says “Cable Harness,” which blurs the harness page again.

**Capabilities:** 14–30 AWG, multi-conductor/coax, custom connectors, overmold/strain relief, EMI/RFI, color coding, custom length, environmental sealing.

**Process step copy is weaker than the harness page** (“Initial stage for custom projects”, “Focus on procurement and quality”) — labels, not explanations.

**Images:** `customCableGallery`.

**Intent:** Commercial investigation for “custom cable assembly manufacturer.”

**Overlap:** Homepage H1 is also cable assembly manufacturing. This page must become the **service** destination; homepage stays the **company** destination.

**Missing:** overmold tooling/lead-time, shielding types, jacket materials, what a buyer should send for an RFQ, links to medical/EV/robotics.

**Recommended primary keyword:** custom cable assembly manufacturer  
**Secondary:** cable assembly manufacturer, custom cable assemblies, overmolded cable assembly (section, not H1).

**Priority:** P0.

### 4.4 `/capabilities/prototype-manufacturing`

**Title / H1:** Prototype Cable Assembly Services  
**Claims:** MOQ 1–50; turnaround 1–2 weeks; DFM; US product-development teams.

**No gallery.** Visual band only.

**FAQs are the generic set**, including “Can you handle both prototype and production?” on a page that is already about prototypes.

**Overlap with low-volume:** overview says “from proof-of-concept … to low-volume production runs.” Low-volume page also claims prototype/pilot.

**Intent:** Commercial investigation / transactional for NPI teams.

**Recommended primary:** prototype cable assembly / prototype wire harness manufacturer  
**Keep this page.** Do not merge with low-volume. Split by **development stage** (first article / iteration) vs **production volume** (pilot lots).

**Priority:** P1.

### 4.5 `/capabilities/low-volume-manufacturing`

**Title / H1:** Low Volume Cable Manufacturing  
**Quantities in capabilities list:** 50–5,000. Overview still talks about “prototype and pilot builds.”

**Useful differentiators already in the list:** no tooling amortization, inventory/release, JIT. Those are procurement keywords and should be explained, not only bulleted.

**Intent:** Commercial investigation for pilot/specialty production.

**Recommended primary:** low volume cable assembly manufacturer  
**Secondary:** low volume wire harness, pilot production cable assembly.

**Priority:** P1.

### 4.6 `/capabilities/box-build-assembly`

**Title / H1:** Box Build Assembly Services  
**Overview:** enclosure + harness + mechanical integration + packaging.

**Capabilities list includes:** “PCB assembly and testing” and “Software loading and configuration.”

**REVIEW — HUMAN DECISION REQUIRED.** The rest of the site (homepage testing list, quality/testing page, site FAQs box-build answer) describes enclosure stuffing, harness integration, mechanical assembly, continuity testing. PCB assembly and software load are a different factory class. If they are not a confirmed VezeWire capability, they should not be a Phase 2B talking point. If they are confirmed, they need their own proof, not a bullet.

**Related industries in copy:** medical, robotics, industrial, renewable energy, automotive, aerospace. Gallery is EV charging panels / power distribution (`boxBuildGallery`). Closest industry page is `/industries/power-panel`, which is the only industry page that already links to box-build.

**Intent:** Commercial investigation for electromechanical integration / box-build manufacturer.

**Priority:** P1, after the PCB/software claim is confirmed or removed from the future outline (not from the live page in this phase).

---

## 5. Industry Pages Review

Shared pattern:

- `IndustryServiceHero`
- Industry Overview + Technical Requirements card (industrial page is the exception: **no Technical Requirements card**)
- Sidebar: Get Expert Consultation → `/rfq`; Related Services (almost always cable + harness + prototype; power-panel adds box-build)
- `IndustryExplainer` from `src/lib/industry-images.ts`
- `IndustryVisualBand`
- Optional gallery
- Challenges We Solve / How We Deliver (H2s)
- Applications (`IndustryApplicationsSection`)
- Why VezeWire (same 3 quality cards as capability pages)
- Other industries (3 cards)
- CTA

Related Services never include `/quality/testing`, `/quality/certifications`, or `/facility`. That is a linking miss for regulated industries.

### 5.1 `/industries`

**Title:** Industries We Serve  
**H1:** Trusted by Leading Industries  
**Intent:** Navigational hub.  
**Content:** cards using `ind.name`, explainer summary, `getIndustryImage`.  
**H1 is brand language, not a search phrase.** Fine for a hub.

### 5.2 `/industries/automotive`

**Title:** Automotive Cable Assembly Solutions  
**H1:** same  
**Hero:** “High-Reliability wire harnesses and cable harnesses for automotive **and EV** applications.”

**Technical table:** −40°C to +125°C; 12V to 800V DC; vibration per ISO 16750-3; **IATF 16949 aligned**.

**Applications include BMS cables and EV charging interconnects.** That duplicates `/industries/ev-battery-systems`.

**Intent:** Industry-specific commercial investigation (Tier 1 / automotive OEM interconnect buyer).

**Useful later content (not generic quality claims):**

- LV chassis/cabin harness vs HV orange circuits (and a hard handoff to the EV page)
- Sealed connectors, abrasion, fluids
- What “IATF aligned” means vs IATF certified — do not upgrade the claim
- PPAP/FAI documentation if the business actually provides it (**ask**)
- Link to wire-harness page as the primary capability, EV page for HV

**Priority:** P1, with a cannibalization rule against the EV page.

### 5.3 `/industries/ev-battery-systems`

**Title / H1:** EV & Battery Cable Assembly Manufacturing for EV & Energy Storage Systems (long, duplicated “EV”)  
**Description:** UL, CSA, ISO 6469 alignment; 200A–800A+; LSZH.

**Applications:** pack HV interconnects, BMS, DC fast charge, ESS, thermal sensors.

**Intent:** Industry-specific commercial for electrification OEMs.

**Missing for a real EV buyer:** orange ID, HVIL, shielding, creepage, hipot (mentioned in a case study, not here), charging-gun vs pack interconnect split. Gallery already shows charging guns (`ev-battery-gallery.ts`).

**Do not claim UL/CSA product certification unless the assembly is actually listed.** Current copy says “alignment.” Keep that distinction in Phase 2B.

**Priority:** P1.

### 5.4 `/industries/medical-devices`

**Title:** Medical Device Cable Assembly Manufacturing  
**H1:** Medical Device Cable Assembly & Wire Harness Manufacturing for Healthcare OEMs (H1 ≠ title)

**Technical table:** FDA, ISO 13485, IEC 60601; ISO 10993 materials; autoclave/EtO/gamma; **IEC 60601-1 tested**.

**REVIEW — HUMAN DECISION REQUIRED** for “IEC 60601-1 tested” and “ISO 10993 compliant materials” as page-level facts. ISO 13485:2016 is the verified quality-system claim used sitewide. Device-standard testing and biocompatibility of specific materials need confirmation before they are treated as SEO proof.

**Intent:** Industry-specific commercial; regulated-buyer investigation.

**What would make the page useful:** lot traceability / DHR-style docs, clean-build controls, patient-contact vs non-contact cables, link to `/quality/certifications` and the medical imaging case study (`medical-imaging-assembly` in `site.ts`, currently only on the listing page).

**Priority:** P0 together with certifications/testing, because ISO 13485 is the real differentiator vs many Bangalore harness shops that are ISO 9001 only (e.g. Ryan Technology homepage is ISO 9001-2015).

### 5.5 `/industries/aerospace`

**Title / H1:** Aerospace Cable Assembly Manufacturing  
**Description:** “AS9100 alignment” — not AS9100 certified.  
**Technical table:** −65°C to +200°C; M22759, MIL-W-16878; AS9100 aligned; testing per MIL-STD-810.

Same verification issue as medical: wire specs and MIL-STD-810 are useful **if true for programs VezeWire runs**. DCX Systems (Bengaluru Aerospace SEZ) competes here with AS9100 and defense positioning. VezeWire should not try to out-defense DCX on certification language it does not hold.

**Intent:** Industry-specific commercial, high-trust.  
**Priority:** P2 until AS9100 status is a business decision. Keep the page; tighten claims.

### 5.6 `/industries/robotics`

**Title / H1:** Robotics Cable Assembly Solutions  
**Specs:** >10 million flex cycles; continuous flex / torsion / drag chain; 5× bend radius.

This is one of the more specific industry pages. Missing: dress-pack vs static cabinet wiring, torsion vs rolling flex, link to prototype page (robotics programs are often NPI-heavy). Gallery exists (`robotics-gallery.ts`).

**Intent:** Industry-specific commercial.  
**Priority:** P1.

### 5.7 `/industries/industrial-equipment`

**Title / H1:** Industrial Equipment Cable Assembly  
**No Technical Requirements card** (unlike sibling pages). Overview mentions CNC, process equipment, control panels — overlapping power-panel.

Gallery is cleaning-machine harness kits (`industrial-gallery.ts`), which is more specific than the overview.

**Intent:** Broad industry commercial. Risk of being a generic dump.  
**Priority:** P2. Use the gallery’s actual applications (industrial cleaning / factory machines) rather than “all industrial.”

### 5.8 `/industries/agricultural-equipment`

**Title / H1:** Agricultural Equipment Cable Assembly Manufacturing  
**Specs:** UV/dust/mud; IP67/IP69K available; −40°C to +105°C; chemical/fertilizer.  
Gallery: M12 controller harnesses.

**Intent:** Niche industry commercial. Lower competition than automotive/medical; good if the business actually ships ag programs.  
**Priority:** P2.

### 5.9 `/industries/power-panel`

**Title / H1:** Power Panel Cable Assembly Solutions  
**Overview:** MCC/PCC, switchgear, control panels.  
**Specs:** MTW, TFFN, THHN; ferrules/lugs; up to 1000V AC.  
**Related services uniquely include Box Build.** Gallery is 60kV EV charging panels — that is closer to EV/box-build than UL 508A panel shops.

**Overlap:** box-build capability page + industrial page + EV charging gallery.

**Intent:** Commercial for panel/OEM wiring kits.  
**Priority:** P1 to position as **pre-terminated panel harness kits / box-build for power equipment**, and point HV charging work to EV + box-build.

---

## 6. Quality & Testing Review

### `/quality`

Hub only. H1: “Quality you can audit.” Three cards. No unique proof beyond links.

### `/quality/certifications`

H1: Certifications & Compliance. Two cards: ISO 13485:2016 and ISO 9001:2015 with SVG logos and short descriptions. No certificate numbers, registrar names, scope statements, or download. No IPC, IATF, AS9100, UL, ITAR.

Competitors put certificate stacks on the homepage (YC Cable: ISO 9001 / 13485 / IATF / 14001 / 45001 by plant; MAC: ISO 13485 + AS9100D + IPC Class 3).

**Do not invent extra certifications.** Phase 2B should deepen the two real ones (scope, what they mean for a medical vs industrial buyer) and add IPC/IATF/AS9100 only if confirmed.

### `/quality/testing`

This is the weakest commercial page in the repo.

H1: Testing Capabilities  
Body: a `BulletList` of exactly two items:

1. 100% continuity testing on all assemblies  
2. Manual dimension and visual inspection

No hipot, IR, pull-force, crimp-height, hi-pot, insulation resistance — even though:

- Homepage case study `medical-imaging-assembly` discusses hipot failure rates
- `src/lib/site.ts` case study process includes “100% hipot + continuity”
- Competitors list hipot, IR, pull-force, air leak, vibration (Kaweei, Ryan Technology, Trasccon)

**REVIEW — HUMAN DECISION REQUIRED:** Is hipot a current standard process or only used on some programs (as the medical case study implies)? The testing page currently does not mention it. Phase 2B must not add hipot as a universal claim unless operations confirms it.

### `/quality/process`

Strongest quality URL. Six photographed stages (consultation → design review → prototyping → production → testing → delivery) with checkpoints. Links to `/rfq` and `/quality/testing`. This is the page that should rank for “wire harness manufacturing process” / “cable assembly manufacturing process.”

Testing subsection here still only names continuity + visual/dimension.

**Intent:**

| Page | Intent |
|---|---|
| `/quality` | Navigational |
| `/quality/certifications` | Commercial investigation / trust |
| `/quality/testing` | Technical + commercial investigation |
| `/quality/process` | Informational with commercial follow-on |

**Priority:** testing P0 (content depth, not new claims); certifications P1; process P1 (already decent).

---

## 7. RFQ / Contact Review

### `/rfq`

**Title:** Request a Quote  
**H1:** Send drawings. Get a quote in 48 hours.  
**Meta:** DFM review + quote in 1–2 business days.

**Form (`ContactForm type="rfq"`):** full name, company, work email, phone, industry select, project description, file upload UI (PDF, DXF, STEP, XLSX, up to 10 files). Submit handler is `alert("Thank you! Our team will respond within one business day.")` — no backend. That is a conversion issue, not a keyword issue. Do not redesign the form in 2B unless asked; do recommend capturing RFQs.

**Should it stay indexable?** **Yes.** It matches “wire harness RFQ” / “cable assembly quote” intent and is already in the Phase 1 sitemap. Noindex would hide a transactional URL the rest of the site points to.

**What is missing for qualified enquiries (copy around the form, not a new form):**

- What to attach (2D drawing, BOM with manufacturer PNs, volume, target date, test spec)
- What happens next (DFM notes, exceptions, lead time)
- Trust strip: ISO 13485/9001, Folsom + Bengaluru, NDA note if offered (**ask**)
- Link to `/quality/process` and `/facility`

**Intent:** Transactional.

### `/contact`

**Title:** Contact VezeWire USA  
**H1:** Contact Our Engineering Team  
Shows US and India phones, email `mp@vezewire.com`, both addresses, hours 9 AM–6 PM PST, contact FAQs (quote speed, engineering, MOQ, consultation). Same `alert()` form.

**Intent:** Navigational + local commercial (Folsom / Bengaluru NAP).  
Keep NAP consistent with `site.ts`. Do not make Contact the Bangalore manufacturer landing page; that is About/Facility.

### `/about`

**H1:** Engineering Excellence in Cable Assembly Manufacturing  
**H2:** US-Focused Manufacturing from Bangalore  
This is the only page whose H2 is explicitly Bangalore. Title does not include Bangalore. Good candidate for location intent **without** turning every capability page into a city page.

### `/facility`

**H1:** Inside the facility that ships your program.  
Sections from `facilitySections` in `site.ts`: Production Floor, Assembly Stations, Testing Equipment, Engineering Team, Quality Inspection, Production Capacity. Video: `/assets/facility-masks.mp4`. No address on the page itself (address is in footer). For local/GEO, the facility page should eventually state Bengaluru plant + what is on the floor, and link certifications.

---

## 8. Keyword Research

**Volume: Data not available from the sources checked.**  
No Keyword Planner/Ahrefs/Semrush export was used. Below is demand **type**, not fabricated monthly volume.

Qualitative signals used:

- Competitor titles repeatedly use “Custom Wire Harness & Cable Assembly Manufacturer” (Kaweei, Jiatel, OUKETECH).
- US medical competitors use “ISO 13485” in titles (Merit Cables, MAC).
- Bangalore SERPs surface local factories (Ryan Technology, Trasccon, Delta Interconnect, NS Engineers, DCX).
- Dual-region manufacturers (YC Cable USA/Taiwan) target “cable assembly manufacturer” + plant certifications, similar to VezeWire’s US+India story.

### Core

| Keyword | Intent | Relevance | Notes |
|---|---|---|---|
| custom cable assembly manufacturer | Commercial investigation | High | Best homepage + cable page family |
| cable assembly manufacturer | Commercial | High | Broader; homepage/company |
| custom cable assembly | Commercial | High | Service page |
| custom wire harness manufacturer | Commercial investigation | High | Harness page, not homepage primary |
| wire harness manufacturer | Commercial | High | Harness page |
| wiring harness manufacturer | Commercial | High | Synonym, same page |
| cable harness manufacturer | Commercial | Medium | Often mixed with cable assembly; do not give it its own page |
| OEM cable assembly manufacturer | Commercial | High | Homepage / about |
| OEM wire harness manufacturer | Commercial | High | Harness page |

### Location

| Keyword | Intent | Relevance | Notes |
|---|---|---|---|
| wire harness manufacturer Bangalore / Bengaluru | Local commercial | High for plant, medium for US OEM site | About + facility, not every H1 |
| cable assembly manufacturer Bangalore / India | Local commercial | High for plant | Same |
| custom wire harness Bangalore | Local commercial | Medium | Supporting phrase on About |
| wire harness manufacturer India | Commercial | Medium | Competitive; many exporters. Use only as supporting copy |

Do **not** build `/bangalore` city pages in 2B. The current IA already has About + Facility.

### Industry

| Keyword | Target page |
|---|---|
| automotive wire harness manufacturer | `/industries/automotive` |
| EV wire harness / EV cable assembly manufacturer | `/industries/ev-battery-systems` |
| medical cable assembly manufacturer | `/industries/medical-devices` |
| ISO 13485 cable assembly manufacturer | `/quality/certifications` + medical |
| aerospace cable assembly manufacturer | `/industries/aerospace` |
| robotics cable assembly / high flex cable assembly | `/industries/robotics` |
| industrial wire harness manufacturer | `/industries/industrial-equipment` |
| agricultural wire harness | `/industries/agricultural-equipment` |
| power panel wiring harness / control panel harness | `/industries/power-panel` |

### Buyer intent

| Keyword | Target |
|---|---|
| custom wire harness supplier / cable assembly supplier | Capability pages (supplier ≈ manufacturer for this SERP) |
| prototype wire harness manufacturer | `/capabilities/prototype-manufacturing` |
| low volume cable assembly manufacturer | `/capabilities/low-volume-manufacturing` |
| box build assembly manufacturer | `/capabilities/box-build-assembly` |
| wire harness RFQ / cable assembly RFQ | `/rfq` |
| wire harness BOM | `/rfq` + future guide |

### Technical

| Keyword | Target |
|---|---|
| wire harness manufacturing process | `/quality/process` |
| cable assembly testing / wire harness testing | `/quality/testing` |
| hipot testing cable assembly | `/quality/testing` **only if hipot is a standard process** |
| insulation resistance cable assembly | same |
| IPC/WHMA-A-620 cable assembly | certifications/process **only if confirmed** |

### Additional queries observed in competitor FAQs / SERP copy (not a volume list)

prototype lead time; MOQ wire harness; DFM cable assembly; overmolded cable assembly; form board wire harness; box build vs panel wiring; medical cable biocompatibility; EV orange cable; high flex robotic cable.

**Irrelevant high-volume terms to avoid:** consumer HDMI/USB cables, automotive aftermarket “wiring harness for [car model]”, fiber ISP installation, generic “electrical contractor.”

**Keywords researched in this document: 72 distinct phrases** (core 9, location 8, industry 9, buyer 6, technical 6, plus ~34 secondary/synonym/FAQ phrases named in page sections).

---

## 9. Page-to-Keyword Map

One primary intent per page.

| Page | Primary keyword | Search intent | Secondary topics | Why this page |
|---|---|---|---|---|
| `/` | OEM cable assembly manufacturer (US) | Commercial | Wire harness (point to child), box-build, ISO, Folsom + Bengaluru | H1 is already cable assembly for OEMs; company-level query |
| `/capabilities` | cable assembly manufacturing capabilities | Navigational | Links to 5 services | Hub, not a money page |
| `/capabilities/custom-cable-assembly` | custom cable assembly manufacturer | Commercial investigation | Overmold, coax, shielding | Dedicated service URL |
| `/capabilities/wire-harness-assembly` | custom wire harness manufacturer | Commercial investigation | Multi-branch, form board, OEM harness | Dedicated service URL |
| `/capabilities/prototype-manufacturing` | prototype cable assembly | Commercial / transactional | First article, DFM, 1–50 pcs | Stage = NPI |
| `/capabilities/low-volume-manufacturing` | low volume cable assembly manufacturer | Commercial investigation | 50–5,000, no tooling amortization | Stage = pilot/specialty |
| `/capabilities/box-build-assembly` | box build assembly manufacturer | Commercial investigation | Electromechanical integration, panel | Distinct from a harness |
| `/industries` | industries hub | Navigational | — | Index of sectors |
| `/industries/automotive` | automotive wire harness manufacturer | Industry commercial | LV vehicle electrical, sealing | Not HV battery (see EV) |
| `/industries/ev-battery-systems` | EV cable assembly manufacturer | Industry commercial | HV interconnect, charging, BMS sense | Distinct voltage/safety class |
| `/industries/medical-devices` | medical cable assembly manufacturer | Industry commercial | ISO 13485, traceability | Strongest cert match |
| `/industries/aerospace` | aerospace cable assembly manufacturer | Industry commercial | High-rel, traceability | Do not pretend AS9100 certified |
| `/industries/robotics` | robotics cable assembly | Industry commercial | High-flex, torsion, drag chain | Specs already unique |
| `/industries/industrial-equipment` | industrial wire harness manufacturer | Industry commercial | Factory machines, vibration/oil | Narrow to real gallery apps |
| `/industries/agricultural-equipment` | agricultural wire harness | Industry commercial | IP67/69K, UV | Niche |
| `/industries/power-panel` | control panel wire harness / panel wiring kits | Industry commercial | MTW/THHN, ferrules, box-build | Distinct from EV charging |
| `/quality` | quality hub | Navigational | — | |
| `/quality/certifications` | ISO 13485 cable assembly manufacturer | Trust / commercial | ISO 9001 | Only two real certs |
| `/quality/testing` | cable assembly testing | Technical commercial | Continuity; hipot **if confirmed** | Currently too thin |
| `/quality/process` | wire harness manufacturing process | Informational + commercial | DFM → FAI → production | Best existing process URL |
| `/about` | VezeWire / cable assembly manufacturer Bangalore (supporting) | Navigational + local commercial | US office + India plant | Location story |
| `/facility` | cable assembly manufacturing facility Bengaluru | Local / trust | Floor, test benches | Visual proof |
| `/rfq` | cable assembly RFQ / wire harness RFQ | Transactional | What to send | Keep indexed |
| `/contact` | contact VezeWire | Navigational | NAP | |
| `/resources` | resources hub | Informational | — | Articles are not real URLs |
| `/resources/case-studies` | cable assembly case studies | Commercial investigation | Medical, industrial, EV programs | No per-study URLs |
| `/resources/guides` | DFM cable assembly (weak) | Informational | Cards only, no articles | Not ready to rank |
| `/resources/faqs` | cable assembly manufacturer FAQ | Informational | Lead time, MOQ | Supports GEO |

---

## 10. Keyword Cannibalization Risks

### Wire harness vs cable assembly — HIGH

Homepage title includes both. Harness page overview also sells cable assemblies. Cable page H3 is “Types of Cable **Harness** Solutions.”

**Recommendation:** Homepage = company + OEM cable assembly. Harness URL = branched looms / form-board. Cable URL = jacketed/custom interconnects, overmold, coax. Each page may mention the other once with a link. Stop using “cable harness” as a heading on the cable page.

Do not delete either page. **REVIEW only if** the business considers them one service commercially — they are not one search intent.

### Automotive vs EV — HIGH

Automotive hero and applications include EV/BMS/800V. EV page exists for that.

**Recommendation:** Automotive = 12/24/48V vehicle electrical, cabin/engine, sealed connectors. One sentence + link for HV/battery. EV page owns 400–800V+, orange, charging, pack interconnects.

### Prototype vs low volume — MEDIUM

Both overviews mention prototype and low volume. Quantity bands already differ (1–50 vs 50–5,000).

**Recommendation:** Keep both. Prototype page = speed, iteration, engineering. Low volume = production process at small lots, releases, no tooling amortization. Remove “low-volume production runs” from prototype overview in a future rewrite; remove “prototype” as a primary promise from low-volume overview.

### Box-build vs power-panel vs industrial — MEDIUM

Box-build gallery is charging panels. Power-panel gallery is the same family. Industrial overview mentions control panels.

**Recommendation:** Box-build = electromechanical integration inside an enclosure. Power-panel = pre-terminated wiring for MCC/PCC/control panels. Industrial = machine interconnects (use cleaning-machine gallery as the proof, not panels). EV charging panels should be referenced from EV + box-build, not as the definition of power-panel.

### Quality vs testing vs process — LOW if roles stay strict

Process page already outranks testing on substance. Testing must become methods; process stays workflow; certifications stay certificates.

### Capabilities hub vs detail pages — LOW

Hub H1 is generic. Detail pages should keep unique H1s. Hub should not target “wire harness manufacturer.”

### Homepage vs custom cable assembly page — HIGH

Both can rank for “cable assembly manufacturer.”

**Recommendation:** Homepage intent = who we are (OEM partner). Capability page intent = how we build custom assemblies (types, gauges, overmold). Titles/H1s must not be clones.

No page deletions recommended.

---

## 11. Competitor Research

Competitors were taken from commercial SERPs, not a pre-set list.

### Kaweei (`kaweei.com`)

**Visible for:** “custom wire harness & cable assembly manufacturer.”  
**H1:** Custom Wire Harness & Cable Assembly Manufacturer.  
**Structure:** combined harness+cable homepage, industry tiles, workflow, testing lab list, FAQ, RFQ upload.  
**Testing named:** continuity, IR, hipot, pull-force, air leak, vibration, RoHS.  
**Certs named:** ISO 9001, IATF 16949, ISO 13485, IPC/WHMA-A-620.  
**Useful for VezeWire:** FAQ specificity and named test methods. Not useful: copying China-exporter “no MOQ / 24-hour proto” claims.

### Y.C. Cable (`yccable.com`)

**Closest business-model analogue:** US + Asia dual source, build-to-print, DFM/NPI, ISO 13485 + IATF by plant.  
**H1:** Cable Assembly Manufacturer & Wire Harness Specialist.  
**Structure:** industry solutions, capability list, certification grid by factory, RFQ.  
**Useful:** certification-by-location pattern (VezeWire can truthfully do Folsom commercial + Bengaluru ISO plant without inventing extra certs).

### Merit Cables (`meritcables.com`)

**US medical OEM competitor.** ISO 13485, made in Santa Ana, overmold, medical lead wires.  
**Useful:** medical trust language and “made in USA” as the thing VezeWire will **not** claim. VezeWire’s counter is ISO 13485 plant + US commercial desk.

### MAC (`mac-cable.com/medical`)

**US high-rel.** ISO 13485, AS9100D, IPC/WHMA-A-620 Class 3, hipot/end-of-line testing, “no offshore.”  
**Useful:** shows what US medical/aerospace buyers are trained to look for. VezeWire should not compete on AS9100/ITAR unless certified.

### Ryan Technology (`ryantechnologyindia.com`)

**Bangalore local.** ISO 9001-2015, IPC/WHMA-A-620, harness + box-build, hipot + continuity, aerospace/defence/medical/automotive.  
**Useful:** local SERP competitor for Bangalore queries. VezeWire’s ISO 13485 is a real differentiator vs this ISO-9001-only homepage.

### Trasccon (`trasccon.com`)

Bangalore, 40,000 sq ft, automatic cut, HV testing, IR, RF testing, cabinet integration. Stronger **test-equipment** storytelling than VezeWire’s two-bullet testing page.

### Delta Interconnect (`deltainterconnect.in`)

Bangalore custom cable/harness, long capability laundry list (military, overmold, fiber, robotic flex, Siemens/Fanuc). Depth via **application list**, not brand design.

### DCX Systems (`dcxindia.com`)

Bengaluru Aerospace SEZ, AS9100, defense/aerospace cable and harness, listed company. Different league for defense RFQs. VezeWire aerospace page should not mimic DCX certification claims.

### Jiatel / OUKETECH

Exporter pages ranking on exact-match manufacturer titles, DFM, prototype days, connector brand lists (JST, Molex, TE). They win on **specificity of manufacturing parameters** (AWG ranges, CFM crimp monitoring, lead times).

---

## 12. Competitor Gaps

What others publish that this repo currently does not (or publishes too thinly):

1. **Named electrical tests** beyond continuity (hipot, IR, pull-force) — Kaweei, Ryan, Trasccon, MAC  
2. **IPC/WHMA-A-620** as a workmanship standard — Ryan, Kaweei, MAC, YC  
3. **Certification stack and scope** (registrar, plant, IATF/AS9100 where real) — YC, MAC, DCX  
4. **Facility specifics** (sq ft, lines, equipment) — Kaweei 70,000 sq/ft; Trasccon 40,000; DCX SEZ. VezeWire facility page has six generic section titles, no size/equipment list  
5. **RFQ that actually collects files to a backend** — competitors treat drawings as the product; local `ContactForm` alerts only  
6. **Technical articles that exist as URLs** — VezeWire `resourceArticles` are dead-end cards to `/contact`; guides page has three titles with no body  
7. **Industry × capability interlinking**  
8. **Customer proof with named logos** — Ryan shows testimonials; VezeWire case studies are anonymized program stories (acceptable, but thin)

---

## 13. VEZEWIRE Advantages

Do not treat competitors as uniformly stronger.

1. **ISO 13485:2016 + ISO 9001:2015 together**, already in layout, homepage, about, certifications. Many Bangalore harness sites show ISO 9001 only.  
2. **Clear US OEM commercial model** (Folsom + Bengaluru) already written on About and Home. YC Cable is the analogue; most Bangalore sites are India-domestic.  
3. **Real IA:** 5 capability URLs + 8 industry URLs already exist. Exporter homepages often cram everything into one URL.  
4. **Production photography** in galleries (`wire-harness-gallery.ts`, industry galleries) — better than stock-only sites.  
5. **Process page with staged photos** (`/quality/process`) is already closer to a “how we build” page than many competitors’ cartoon workflows.  
6. **Honest testing claim surface** (continuity + visual/dimension) is narrower than competitors, but it is consistent. Expanding tests is an operations decision, not a copy decision.  
7. **Case study objects** already contain challenge/solution/process/outcome for medical, industrial, EV — even if they all live on one URL.

---

## 14. Content Gaps

For each major page: missing information / proof / search coverage / GEO answers. Kept separate as requested.

### Homepage

- **Missing information:** explicit split “we manufacture cable assemblies and wire harnesses; see each page.” Solar/defense mentioned with no destinations.  
- **Missing proof:** stats (10,000+, 99.8%, 25+ countries) have no methodology.  
- **Missing search coverage:** OEM manufacturer intent is close; wire harness manufacturer intent leaks from the title.  
- **Missing GEO answers:** “Where is VezeWire located?” is only in a highlight grid, not a clear sentence with both addresses.

### Wire harness

- **Missing information:** harness vs cable assembly; form-board; what belongs in an RFQ.  
- **Missing proof:** IPC class, crimp monitoring — only if true.  
- **Missing search coverage:** “custom wire harness manufacturer.”  
- **Missing GEO:** “Does VezeWire manufacture wire harnesses in Bangalore?” — plant is not named on this page.

### Custom cable assembly

- **Missing information:** types explained (why overmold, when coax), AWG/connectors as prose not only bullets.  
- **Missing proof:** same as harness.  
- **Missing search coverage:** manufacturer queries vs slogan hero.  
- **Missing GEO:** same plant question.

### Prototype / low volume

- **Missing information:** actual turnaround rules, what “1–2 weeks” depends on, how prototype converts to the low-volume SKU.  
- **Missing proof:** a single anonymized NPI example (EV prototype case study already exists on the listing).  
- **Missing search coverage:** prototype wire harness vs prototype cable — pick cable as primary, mention harness.  
- **Missing GEO:** “Can I get a prototype from VezeWire?”

### Box-build

- **Missing information:** what is in / out of scope (PCB/software **decision**).  
- **Missing proof:** gallery is charging panels; explain relationship to power-panel/EV.  
- **Missing search coverage:** box-build manufacturer.  
- **Missing GEO:** “Does VezeWire do box-build?” (site FAQ already says yes).

### Industry pages (shared)

- **Missing information:** which capability to buy first; which tests apply in that industry.  
- **Missing proof:** case study only links from homepage/listing, not from medical/EV/industrial pages.  
- **Missing search coverage:** “[industry] wire harness manufacturer” in H1s that currently say “solutions.”  
- **Missing GEO:** “Does VezeWire make medical/EV/automotive harnesses?” — implied, not answered in one sentence.

### Testing

- **Missing information:** methods, sampling vs 100%, what a failing unit does.  
- **Missing proof:** photos of test benches exist on process page (`wf-testing.jpg`) but not here.  
- **Missing search coverage:** almost all testing queries.  
- **Missing GEO:** “What testing does VezeWire perform?”

### Certifications

- **Missing information:** scope, legal entity (VezeWire Technologies Private Limited vs VezeWire USA).  
- **Missing proof:** certificate PDFs / numbers.  
- **Missing search coverage:** ISO 13485 manufacturer.  
- **Missing GEO:** “Is VezeWire ISO 13485 certified?”

### RFQ

- **Missing information:** RFQ checklist.  
- **Missing proof:** response-time claim is in copy; form does not actually send.  
- **Missing search coverage:** RFQ queries are matchable if on-page checklist exists.  
- **Missing GEO:** “How can an OEM request a quote?”

### Resources

- **Missing information:** guides have titles and no bodies; articles have slugs and no routes.  
- **Missing proof:** n/a until content exists.  
- **Missing search coverage:** DFM, connector selection, HV best practices — all unserved.  
- **Do not create those article URLs in 2B unless approved.** This plan flags them as later informational support, not Phase 2B must-do commercial rewrites.

---

## 15. Internal Linking Opportunities

Current: nav + footer cover the IA. In-body links are weak. Industry pages link to 3 capabilities. Capability pages link only to sibling capabilities. Case studies do not link to industry URLs. Homepage case cards all go to `/resources/case-studies`.

Recommended future (do not implement now):

**Wire harness →** automotive, industrial, aerospace, robotics, agricultural; quality/testing; process; RFQ. One link to custom cable assembly (“not a jacketed cable? see…”).

**Custom cable assembly →** medical, EV, robotics, industrial; testing; RFQ. One link to wire harness.

**Prototype →** low volume; custom cable; wire harness; EV case study; RFQ.

**Low volume →** prototype; capabilities hub; RFQ.

**Box-build →** power-panel; EV; industrial; wire harness; RFQ.

**Each industry →** the 1–2 capabilities that match, plus testing and certifications for medical/aerospace/automotive, plus the matching case study if any.

**Testing / certifications / process →** wire harness, cable assembly, medical, RFQ, facility.

**About / facility →** capabilities hub, certifications, RFQ.

**Guides/articles (if they become real URLs later) →** commercial pages, not only contact.

Avoid: every page linking to all 8 industries (dilution).

---

## 16. GEO / AI Search Opportunities

Questions an AI system should be able to answer from a given URL after a future content pass. Not schema. Not implementation.

| Page | Entity / facts it should state | Questions it should answer |
|---|---|---|
| Home | VezeWire USA; OEM cable assemblies and wire harnesses; Folsom + Bengaluru; ISO 13485 & 9001 | What does VezeWire manufacture? Who is it for? |
| Wire harness | Product = multi-branch harnesses; plant in Bengaluru | Who manufactures custom wire harnesses for OEMs? Difference vs cable assembly? |
| Cable assembly | Custom interconnects, overmold, coax | Who manufactures custom cable assemblies? |
| Prototype | MOQ 1–50, 1–2 week claim **if kept** | Does VezeWire support prototypes? |
| Low volume | 50–5,000 | Does VezeWire do low volume without huge MOQ? |
| Box-build | Enclosure + harness integration | Does VezeWire do box-build? |
| Medical | ISO 13485 | Does VezeWire manufacture medical cable assemblies? |
| EV | HV interconnects | Does VezeWire support EV battery harnesses? |
| Automotive | Vehicle electrical (LV) | Automotive wire harnesses? |
| Certifications | Two ISO certificates | What certifications does VezeWire have? |
| Testing | Continuity + visual/dimension; hipot only if confirmed | What testing does VezeWire perform? |
| Process | Six stages | How does manufacturing work? |
| About | Legal/commercial identity, Bangalore plant, Folsom office | Who manufactures custom wire harnesses in Bangalore? (supporting, with US OEM context) |
| Facility | What’s on the floor | Where are harnesses built? |
| RFQ | How to request a quote, 1–2 day DFM/quote claim | How can an OEM request a quote? |

**Evidence gaps for GEO:** hipot in case studies vs absent on testing page; IATF/AS9100 “aligned” vs certified; PCB assembly on box-build. AI systems will flatten “aligned” into “certified” if the prose is sloppy. Future copy must keep that distinction.

---

## 17. Recommended Future Page Structures

Recommendations only. Do not implement.

### Homepage

1. Who we are (US OEM partner, Bengaluru ISO plant)  
2. What we manufacture (cable assemblies, wire harnesses, box-build — three links)  
3. Proof strip (ISO, testing, lead time — no new stats)  
4. Industries (existing showcase)  
5. Process snapshot → `/quality/process`  
6. Facility → `/facility`  
7. 1–2 programs → case studies  
8. FAQ (location, MOQ, certs)  
9. RFQ  

### Wire Harness Assembly

1. What VezeWire builds (definition vs cable assembly)  
2. Types / applications (link out to industries)  
3. How a harness is built (form board, cut/strip/crimp, routing)  
4. Materials/connectors (only named families the business uses)  
5. Testing/quality (link to testing page)  
6. Prototype through production  
7. RFQ contents  
8. Page-specific FAQs  
9. Related capabilities + industries  

### Custom Cable Assembly

1. What a custom cable assembly is here  
2. Types (coax, ribbon, overmold, shielded) with one-sentence use  
3. Build process  
4. Specs the plant actually runs (AWG range already listed)  
5. Testing  
6. Industries  
7. RFQ  
8. FAQs  

### Prototype / Low volume / Box-build

Follow the same skeleton: definition → who it’s for → how it works → quality → related pages → RFQ → unique FAQs. Delete the shared FAQ clone.

### Industry template (future)

1. Who the buyer is  
2. What fails in the field (industry-specific)  
3. What VezeWire actually builds (tie to gallery, not a universal list)  
4. Relevant capability links  
5. Relevant tests/certs (medical → ISO 13485; automotive → do not say IATF certified)  
6. One program story if it matches  
7. RFQ  

### Testing

1. What every assembly gets (the two verified methods)  
2. Additional methods **only if confirmed**  
3. Photo of test setup (already exists at `wf-testing.jpg`)  
4. Link to process and RFQ  

### RFQ

1. What to send  
2. What you get back  
3. Trust (certs, locations)  
4. Form (unchanged unless a later conversion phase)

---

## 18. Priority Matrix

| ID | Item | Impact | Effort | Priority | Why |
|---|---|---|---|---|---|
| KW-1 | Split homepage vs cable vs harness primary keywords | Critical | Medium | P0 | Stops cannibalization of the two money queries |
| HAR-1 | Rework wire-harness page: definition, RFQ, industry links, unique FAQs | Critical | Medium | P0 | Highest commercial query match |
| CAB-1 | Rework cable-assembly page: types, drop slogan hero as only message | Critical | Medium | P0 | Matches H1 already on homepage child |
| TST-1 | Expand testing page with verified methods only | Critical | Small–Medium | P0 | Largest competitor content gap; GEO “what testing” |
| MED-1 | Medical page: ISO 13485 path, link certs + case study; verify IEC/10993 claims | High | Medium | P0 | Cert is a real differentiator |
| CAN-1 | Automotive vs EV content fence | High | Small | P1 | Prevents two pages ranking for the same EV terms |
| PRT-1 | Prototype vs low-volume role split in copy | High | Small | P1 | Quantity bands already exist |
| BOX-1 | Confirm/remove PCB & software bullets; link power-panel/EV correctly | High | Small | P1 | Accuracy + GEO |
| CERT-1 | Certifications page: entity, scope, what ISO 13485 means for buyers | High | Small | P1 | Trust queries |
| PRC-1 | Process page: add internal links to capabilities/RFQ; keep as process URL | Medium | Small | P1 | Already strong |
| IND-1 | Industry pages: unique FAQs, related testing, one case study link | High | Medium | P1 | Template sameness |
| RFQ-1 | On-page RFQ checklist + trust; keep indexable | High | Small | P1 | Transactional |
| ABO-1 | About/Facility as location-intent pair (Bangalore + Folsom) | High | Small | P1 | Location keywords without new city pages |
| ROB-1 | Robotics page: flex/torsion depth | Medium | Small | P1 | Specs already unique |
| PWR-1 | Power-panel vs box-build vs EV charging | Medium | Small | P1 | Gallery mismatch |
| HUB-1 | Capabilities hub decision guide | Medium | Small | P2 | Helps internal PageRank, low keyword value |
| IND-2 | Industrial/ag/aerospace claim cleanup | Medium | Medium | P2 | Lower demand or higher cert risk |
| RES-1 | Real guide/article URLs | Medium | Large | P3 | Supports later; not required to rank commercial pages |
| SCH-1 | Schema/JSON-LD | Medium | Medium | — | Out of 2A/2B commercial copy; GEO phase |

---

## 19. Recommended Phase 2B Work

Phase 2B = visible content/SEO on **existing** commercial pages. Still no new routes unless you approve them separately.

### Must do

- Assign one primary keyword per money page (table in §9) and align title/H1/first paragraph without stuffing.  
- Rewrite wire-harness and custom-cable pages so they stop selling each other’s product in the opening.  
- Replace cloned capability FAQs with page-specific questions.  
- Expand `/quality/testing` using only confirmed tests.  
- Fence automotive vs EV.  
- Add in-body links: capability ↔ matching industries; medical → certifications + case study; all money pages → RFQ.  
- Add an RFQ checklist around the existing form.  
- Put a clear location sentence on Home/About/Facility (Folsom commercial, Bengaluru plant).  
- Strip or qualify unverified spec-table claims (IEC 60601-1 tested, MIL-STD-810, IATF/AS9100 as certified).

### Should do

- Prototype vs low-volume copy split.  
- Box-build scope decision and gallery/industry alignment.  
- Certifications page depth (scope/entity).  
- Robotics and power-panel unique sections.  
- Case study cards linking to the matching industry URL (still one case-study route).  
- Homepage H1/title consistency (cable assembly primary; wire harness secondary with link).

### Could do later

- Individual case-study URLs.  
- Real bodies for the three guides.  
- Article routes from `resourceArticles` (currently Contact dead-ends).  
- Facility equipment/size facts if operations provides them.  
- IPC/WHMA-A-620, hipot-as-standard, IATF, AS9100 — **only after confirmation**.

### Do not do

- New city pages (`/bangalore`, `/india`).  
- New industry pages for solar/defense just because the homepage mentions them.  
- Merging harness + cable into one URL.  
- Merging prototype + low volume.  
- Noindexing `/rfq`.  
- Claiming IATF 16949, AS9100, UL listing, IPC class, or hipot-on-every-unit without operations sign-off.  
- Copying competitor certification stacks.  
- Keyword stuffing Bangalore into every H1.  
- Schema in 2B (separate GEO/entity phase, per original program).  
- Form redesign / backend RFQ (conversion phase, unless you expand 2B).  
- Design/layout/CSS changes.

---

## 20. Questions / Decisions Required From Us

1. **Hipot:** Standard on every assembly, used on some programs (as the medical case study says), or not a public claim? This controls the testing page.  
2. **IPC/WHMA-A-620:** Do you build to it? Class 2 or 3? If no, do not add it.  
3. **IATF 16949 / AS9100:** Remain “aligned” only, or is certification planned? Do not upgrade language in 2B without a certificate.  
4. **Medical specs:** Confirm or retract IEC 60601-1 tested, ISO 10993 materials, sterilization compatibility as general capabilities.  
5. **Box-build:** Confirm or retract PCB assembly and software loading.  
6. **Homepage primary:** Confirm cable-assembly-manufacturer-for-OEMs as homepage primary, wire harness as child page.  
7. **Bangalore in commercial titles:** Keep location on About/Facility only, or allow one supporting phrase on Home? Recommend About/Facility only.  
8. **Stats:** 10,000+ units/month, 99.8% pass, 25+ countries — keep, footnote, or remove in future copy?  
9. **Case studies:** Keep anonymized on one URL, or approve per-study routes later?  
10. **RFQ backend:** Out of SEO 2B, but the current `alert()` means ranking the RFQ page will not create real leads until capture works.  
11. **Legal names in GEO copy:** “VezeWire USA” vs “VezeWire Technologies Private Limited” — how should About state the relationship?  
12. **Solar and defense** on the homepage: remove in a future homepage pass, or is an industry page planned? Do not create those pages in 2B without approval.

---

*End of Phase 2A. No code or content was modified. No Phase 2B implementation started.*
