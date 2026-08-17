# VEZEWIRE — Client Approval Checklist for Visible SEO Changes

**Created:** 17 August 2026  
**Updated:** 17 August 2026 (Phase 5 consolidation)  
**Status:** Not implemented. These items change what a visitor sees or how the business is described. Approve before any website edit.

**Single source of truth** for visible/business decisions. Strategy detail lives in `docs/VEZEWIRE-MASTER-SEO-GEO-IMPLEMENTATION-PLAN.md`.

Phase 1 (technical foundation) and Phase 2B (schema, **no** `subOrganization`) are already in code. Nothing below has been applied to live pages.

Primary market: **United States**. Bengaluru is manufacturing context, not an India-first SEO program.

For each item: decision → why → current → recommended → priority.

---

## Homepage

### Keep the H1

| | |
|---|---|
| **Decision** | Confirm keep: “Precision Cable Assembly Manufacturing for OEMs.” Do not add wire harness or “USA manufacturer.” |
| **Why** | Matches the U.S. primary topic (OEM cable assembly manufacturer). |
| **Current** | That H1 is live. |
| **Recommended** | Keep. |
| **Priority** | P0 |

### Title vs H1

| | |
|---|---|
| **Decision** | Homepage title should follow the H1 (cable assembly). Wire harness is secondary, with a link to `/capabilities/wire-harness-assembly`. |
| **Why** | Title currently co-targets harness and competes with the dedicated harness URL. |
| **Current** | Title: “VezeWire USA \| Precision Cable Assembly & Wire Harness Manufacturing for OEMs.” |
| **Recommended** | Cable-assembly-first title. One in-body harness link. |
| **Priority** | P0 |

### Hero solar and defense

| | |
|---|---|
| **Decision** | Keep, remove, or build industry pages. Do not leave equal-weight mentions with no routes. |
| **Why** | Search/AI may infer solar/defense programs the IA does not support. |
| **Current** | Hero lists solar energy systems and defense equipment. |
| **Recommended** | Align the list to existing `/industries/*` URLs unless new pages are approved. |
| **Priority** | P0 |

### Homepage stats

| | |
|---|---|
| **Decision** | Keep with methodology, qualify, or remove: 10,000+ units/month, 99.8% pass rate, 25+ countries. |
| **Why** | No source on the site. |
| **Current** | Home and About stat grid. |
| **Recommended** | Do not use in schema. Visible numbers only if true. |
| **Priority** | P0 |

### Workflow “certification” wording

| | |
|---|---|
| **Decision** | Approve replacement wording if “certification” means inspection/test, not a third ISO. |
| **Why** | Stronger than `/quality/testing`. |
| **Current** | Homepage workflow step 5: “Comprehensive validation and certification.” |
| **Recommended** | Match the testing page (continuity + visual/dimension) unless more tests are verified. |
| **Priority** | P1 |

### Quote SLA (also on RFQ / FAQs)

| | |
|---|---|
| **Decision** | Pick **one** true quote-response time for Home, RFQ H1/meta, FAQs, and contact alert. |
| **Why** | Conflicting numbers. |
| **Current** | 48 hours vs 1–2 days vs 24–48h vs 24h alert. |
| **Recommended** | One number, used everywhere. |
| **Priority** | P1 |

---

## Capabilities

### Wire harness vs cable assembly

| | |
|---|---|
| **Decision** | Keep both URLs. Harness owns branched looms / form-board. Cable owns jacketed / overmold / coax. |
| **Why** | Pages currently sell each other’s products. Cable H3 is “Types of Cable Harness Solutions.” |
| **Current** | Overlap in overviews; homepage title mixes both. |
| **Recommended** | Fence copy. Rename cable H3. Each page links the other once. Do not merge URLs. |
| **Priority** | P0 |

### Swapped hub / homepage blurbs

| | |
|---|---|
| **Decision** | Approve swapping (or rewriting) the two `short` strings. |
| **Why** | Hub and homepage showcase teach the wrong service. |
| **Current** | Low-volume `short` = box-build copy. Box-build `short` = prototype/low-volume copy (`extracted-data.json`). |
| **Recommended** | Match each dedicated page overview. |
| **Priority** | P0 |

### Cloned FAQs

| | |
|---|---|
| **Decision** | Approve unique FAQs per capability URL. |
| **Why** | Same four questions on all five pages. No FAQ schema on those URLs (correct until unique). |
| **Current** | Identical Q&A. |
| **Recommended** | Page-specific buyer/technical/RFQ questions. Then consider FAQ schema later. |
| **Priority** | P0 |

### Prototype vs low volume

| | |
|---|---|
| **Decision** | Keep both URLs. Prototype = NPI / 1–50 / speed. Low volume = 50–5,000 / releases. Harmonize lead-time numbers. |
| **Why** | Overviews cross-promise; 7 days vs 1–2 weeks vs 14-day case study. |
| **Current** | Quantity bands already differ; copy overlaps. |
| **Recommended** | Remove cross-promises from overviews. |
| **Priority** | P1 |

### Box-build PCB and software

| | |
|---|---|
| **Decision** | Confirm or remove “PCB assembly and testing” and “Software loading and configuration.” |
| **Why** | Site FAQ describes enclosure/harness integration only. U.S. “box build” SERPs are EMS/PCBA houses. |
| **Current** | Extra bullets on `/capabilities/box-build-assembly`. |
| **Recommended** | Do not target EMS keywords unless this is a real offer. |
| **Priority** | P1 |

### Capability ↔ industry links

| | |
|---|---|
| **Decision** | Approve in-body links (not nav-only). |
| **Why** | Crawlers see nav; buyers and answer systems need on-page relationships. |
| **Current** | Related-capability grids; few industry URLs in body. |
| **Recommended** | Master link list in the implementation plan §12. |
| **Priority** | P1 |

### Capabilities hub chooser

| | |
|---|---|
| **Decision** | Optional short “which page do I need?” copy on `/capabilities`. |
| **Why** | Hub H1 is generic; cards currently have swapped shorts. |
| **Current** | Cards + shorts. |
| **Recommended** | After shorts are fixed. Do not target “wire harness manufacturer” on the hub. |
| **Priority** | P2 |

### Capability titles / H1s (“Solutions” vs manufacturer)

| | |
|---|---|
| **Decision** | Approve later titles/H1s: Custom Cable Assembly Manufacturer; Custom Wire Harness Manufacturer; Low-Volume Cable Assembly Manufacturer. |
| **Why** | U.S. commercial SERPs use “manufacturer.” Changing this is a positioning/title decision, not an invisible tweak. |
| **Current** | e.g. “Custom Cable Assembly Solutions.” |
| **Recommended** | Per-page approval. Do not add “USA” into these H1s (see Location). |
| **Priority** | P1–P2 |

---

## Industries

### Automotive vs EV

| | |
|---|---|
| **Decision** | Automotive owns LV vehicle electrical. EV owns HV / charging / pack. Automotive drops 800V/BMS as owned applications; one link to EV. |
| **Why** | Both pages currently claim overlapping HV/BMS territory. |
| **Current** | Automotive hero/apps include EV/BMS/800V. |
| **Recommended** | Fence + reciprocal links. |
| **Priority** | P1 |

### Medical spec table

| | |
|---|---|
| **Decision** | Verify or retract: IEC 60601-1 tested, ISO 10993, sterilization, FDA as VezeWire’s own. Keep ISO 13485:2016. |
| **Why** | Testing page does not support those methods. High misread risk. |
| **Current** | Spec table and solutions on `/industries/medical-devices`. |
| **Recommended** | Medical page links `/quality/certifications`. |
| **Priority** | P0 |

### Aerospace spec table

| | |
|---|---|
| **Decision** | Keep “AS9100 **aligned**” — never “certified.” Verify or retract MIL-STD-810, M22759, AS50881 as shop standards. Do not chase “aerospace wire harness manufacturer USA” (AS9100+ITAR SERP). |
| **Why** | U.S. aero SERPs are domestic ITAR plants (MAC, Circuit Assembly). VezeWire does not hold those. |
| **Current** | Aligned + MIL language; defense blended; weak gallery module. |
| **Recommended** | High-rel interconnect page, not a fake USA aero plant page. |
| **Priority** | P1 |

### Automotive IATF language

| | |
|---|---|
| **Decision** | Keep “aligned” only. Challenges line currently says “Compliance with … (IATF 16949)” without “aligned.” |
| **Why** | Models flatten “aligned” / “meeting requirements” to certified. Not on the certifications page. |
| **Current** | Spec table vs challenges vs resource card. |
| **Recommended** | One weaker, true wording. Relabel resource card (Resources). |
| **Priority** | P1 |

### Industry H1s

| | |
|---|---|
| **Decision** | Approve per page whether “Solutions” becomes “[industry] … manufacturer” where accurate. |
| **Why** | Query match; must not invent certifications in the H1. |
| **Current** | Several “Solutions” titles; EV title is long/duplicated; medical title ≠ H1. |
| **Recommended** | Manufacturer wording only if the page truly sells manufacturing of that product. |
| **Priority** | P2 |

### Case studies not linked from industries

| | |
|---|---|
| **Decision** | Approve in-body links from medical / industrial / EV pages to `/resources/case-studies`. |
| **Why** | Proof exists on another URL. |
| **Current** | No those links in industry body copy. |
| **Recommended** | Do not invent named customers. |
| **Priority** | P1 |

### Industrial Technical Requirements card

| | |
|---|---|
| **Decision** | Optional spec card if claims are real; otherwise leave thinner. |
| **Why** | Only industry page without that card. |
| **Current** | Generic harsh-environment copy. |
| **Recommended** | Link the industrial case study either way. |
| **Priority** | P2 |

### Power panel vs charging-panel gallery

| | |
|---|---|
| **Decision** | Approve copy and/or image set so MCC/PCC wiring is not illustrated as 60 kV EV charging panels (unless that is the real offer). |
| **Why** | Visual contradicts the page story; overlaps box-build/EV. |
| **Current** | `power-panel-gallery.ts` charging panels. |
| **Recommended** | Fence vs `/capabilities/box-build-assembly`. |
| **Priority** | P2 |

---

## Quality

### Testing page as source of truth

| | |
|---|---|
| **Decision** | `/quality/testing` lists only verified standard methods. Case studies may mention extra tests as **program examples**, not sitewide capability. |
| **Why** | Page has two bullets (continuity + visual/dimension). Case studies say 100% hipot. |
| **Current** | Conflict. |
| **Recommended** | Expand testing **only** with ops-confirmed methods. Do not copy competitor hipot/IR/pull-force lists. |
| **Priority** | P0 |

### Hipot

| | |
|---|---|
| **Decision** | Is hipot standard on every assembly, program-specific, or not public? |
| **Why** | Highest testing inconsistency. |
| **Current** | Case studies only. |
| **Recommended** | Do not add to testing/schema until decided. |
| **Priority** | P0 |

### IPC/WHMA-A-620

| | |
|---|---|
| **Decision** | Add only if the shop actually builds to it (and which class). **Default: do not add.** |
| **Why** | Common on U.S. competitor pages. Not claimed here. |
| **Current** | Absent. |
| **Recommended** | Stay absent unless verified. |
| **Priority** | P0 (as a do-not unless verified) |

### Certifications page depth

| | |
|---|---|
| **Decision** | Which legal entity holds ISO 13485:2016 and ISO 9001:2015? What is the certificate scope? Does “design” stay? |
| **Why** | Logos + copy only. Process page says “aligned controls” vs rest of site “certified.” |
| **Current** | Two ISO names; no registrar, number, PDF, entity. |
| **Recommended** | Scope paragraph after verification. No extra certs in JSON-LD. |
| **Priority** | P0 |

### Process page links and “aligned”

| | |
|---|---|
| **Decision** | Approve in-body links to testing/certs/RFQ, and one true adjective (certified vs aligned). |
| **Why** | Strong process photos; mixed cert wording. |
| **Current** | `/quality/process` quality pillars use “aligned.” |
| **Recommended** | Do not weaken a real certificate or inflate a non-certificate. |
| **Priority** | P2 |

---

## About / Facility

### Facility page names the city

| | |
|---|---|
| **Decision** | Approve a sentence that the plant shown is in Bengaluru. Link certifications. Do not assert which legal entity owns the plant. |
| **Why** | Visual proof URL currently has no city. Meta says “VezeWire USA manufacturing facility.” |
| **Current** | H1 and floor sections only. Address is footer/About. |
| **Recommended** | No `/bengaluru` URL. |
| **Priority** | P1 |

### Bangalore vs Bengaluru spelling

| | |
|---|---|
| **Decision** | Pick one public spelling; mention the other once for search variants. |
| **Why** | About title/H2/meta use Bangalore. Home/footer/`site.ts` use Bengaluru. |
| **Current** | Two strings for one city. |
| **Recommended** | About + Facility only for India-local modifiers. |
| **Priority** | P1 |

### Location / manufacturing FAQs

| | |
|---|---|
| **Decision** | Approve 1–2 unique FAQs on About and/or Home: U.S. office vs Bengaluru plant. |
| **Why** | Current FAQs never ask where VezeWire is or where it manufactures. |
| **Current** | Lead time, ISO, MOQ, engineering, RFQ. |
| **Recommended** | Do not clone onto every capability page. Do not add FAQ schema on cloned FAQs. |
| **Priority** | P1 |

---

## RFQ

### On-page checklist

| | |
|---|---|
| **Decision** | Approve a short list of what to send (drawing, BOM, qty, date, tests). Resolve “drawings not required” in capability FAQs vs RFQ asking for drawings. |
| **Why** | Competitors put RFQ inputs on the money URL. |
| **Current** | Upload UI; no checklist. SLA conflicts (see Homepage). |
| **Recommended** | Copy only in the SEO track. |
| **Priority** | P1 |

### Form does not submit to a backend

| | |
|---|---|
| **Decision** | Treat as **conversion/engineering**, not SEO copy. Do not noindex `/rfq`. |
| **Why** | `ContactForm` `alert()`; files not stored. Ranking the URL will not create stored leads. |
| **Current** | Client-side alert. |
| **Recommended** | Email/CRM in a separate implementation phase. |
| **Priority** | P0 engineering / not SEO |

---

## Resources

### Article cards link to `/contact`

| | |
|---|---|
| **Decision** | Real article URLs **or** change the CTA so it does not imply an article exists. Stop fake corpus counts (15 / 12 / 10). |
| **Why** | Soft-404 / misleading crawl of `/contact`. |
| **Current** | `ResourcesHub` “Read Article” → `/contact`. No `/resources/[slug]`. |
| **Recommended** | Relabel now (small) or write later (P3 bodies). |
| **Priority** | P1 |

### “How to choose a manufacturer” SERP

| | |
|---|---|
| **Decision** | Publish 1–3 factual U.S. buyer guides **or** relabel. Titles already in `resources-articles.ts` (choose a partner; offshore vs domestic). |
| **Why** | Real informational SERP (17 August 2026). Cards are empty. |
| **Current** | Titles, excerpts, no bodies. |
| **Recommended** | Do not mass-generate. Do not write IPC/IATF/hipot guides that over-claim. |
| **Priority** | P1 |

### IATF resource card title

| | |
|---|---|
| **Decision** | Relabel or remove “Meeting IATF 16949 Requirements.” |
| **Why** | Overstates automotive “aligned.” |
| **Current** | Visible card title. |
| **Recommended** | Do not publish that article unless IATF status is verified. |
| **Priority** | P1 |

### Case-study URLs

| | |
|---|---|
| **Decision** | Keep listing-only vs add per-study routes later. |
| **Why** | Three anonymized studies already exist on one URL. |
| **Current** | Slugs in `site.ts` only. |
| **Recommended** | Optional P3. Do not invent customers. |
| **Priority** | P3 |

---

## New Pages

**Do not create without approval:**

| Page | Verdict | Why |
|---|---|---|
| `/folsom`, `/california`, `/sacramento` | **Do not create** | Those SERPs expect a U.S. **plant**. Folsom is sales/engineering. |
| `/bangalore`, `/bengaluru`, `/india`, `/usa` | **Do not create** | Use About + Facility. India is not the primary SEO market. |
| Solar / defense industry URLs | Only if a real program exists | Hero already mentions them. |
| Hipot / IPC / IATF-certified landing pages | **Do not create** | Unsupported or would over-claim. |
| Merged harness+cable or prototype+low-volume | **Do not create** | Two URLs are an advantage. |
| Aerospace-USA+ITAR doorway | **Do not create** | Certs not held. |
| Guide/article bodies | Optional | See Resources. |
| Per-case-study URLs | Optional P3 | Listing exists. |

### Custom 404

| | |
|---|---|
| **Decision** | Approve branded 404 with links to Home, Capabilities, RFQ. HTTP status stays 404. |
| **Why** | Default Next.js 404. |
| **Current** | No `not-found.tsx`. |
| **Recommended** | Visible error chrome only. |
| **Priority** | P2 |

---

## Claims / Certifications

Do not add or upgrade in copy or schema until confirmed:

| Claim | Current | Decision needed | Priority |
|---|---|---|---|
| ISO 13485:2016 / ISO 9001:2015 | Claimed sitewide; no PDF/entity | Confirm holder, scope, “design” | P0 |
| Hipot as standard | Case studies only | Standard vs program vs omit | P0 |
| IATF 16949 **certified** | Says aligned | Do not upgrade | P0 |
| AS9100 **certified** | Says aligned | Do not upgrade | P0 |
| IPC/WHMA-A-620 | Not claimed | Default do not add | P0 |
| IEC 60601-1 / ISO 10993 / sterilization / FDA | Medical table | Verify or retract | P0 |
| UL / CSA / ISO 6469 | EV table | Do not treat as listings | P1 |
| MIL-STD-810 etc. | Aerospace table | Verify or retract | P1 |
| PCB / software | Box-build | Confirm or remove | P1 |
| 10,000+ / 99.8% / 25+ countries | Home, About | Methodology or remove | P0 |
| Solar / defense as equal sectors | Hero, footer | Keep / remove / build pages | P0 |
| IR / pull-force | Not claimed | Do not add by default | — |
| Customer names / logos | Anonymized | Do not invent | — |
| Made in USA | Not in H1 | **Do not add** | P0 |

Insulation resistance and pull-force are **not** on the site. Do not add them to close a competitor gap.

---

## Location / Company Identity

### Dual-footprint sentence (Home / About / Facility)

| | |
|---|---|
| **Decision** | Approve wording: U.S. sales/engineering in Folsom, CA; ISO-certified manufacturing in Bengaluru. Manufacturer, not distributor. Not a made-in-USA factory. |
| **Why** | “Where is VezeWire?” is only partially answerable. U.S. “manufacturer USA” SERPs are domestic plants; VezeWire’s honest analogue is dual-source (Y.C. Cable, Circuit Assembly, ETOP). |
| **Current** | Split across highlight grid, About H2 (“US-Focused Manufacturing from Bangalore”), footer streets. |
| **Recommended** | One reused factual paragraph. No city URLs. |
| **Priority** | P0 |

### Do not add “USA manufacturer” / “Made in USA” to capability or industry H1s

| | |
|---|---|
| **Decision** | Confirm **do not** chase “manufacturer USA” SERPs by stuffing USA/California into service H1s. |
| **Why** | Those results are U.S. factories (MAC, Merit, Omega Leads, RPI). |
| **Current** | Brand is VezeWire USA; service H1s are not “Made in USA.” |
| **Recommended** | Keep it that way. |
| **Priority** | P0 |

### Dual-source vs made-in-USA medical/aero

| | |
|---|---|
| **Decision** | Confirm positioning analogue: U.S. commercial + overseas manufacturing — **not** MAC/Merit “no offshore” unless U.S. production is verified. |
| **Why** | Different SERPs and different proof. |
| **Current** | U.S. brand, India plant. |
| **Recommended** | Geography sentence above. |
| **Priority** | P0 |

### VezeWire USA ↔ VezeWire Technologies Private Limited

| | |
|---|---|
| **Decision** | Define the legal/operating relationship, which entity holds which address/phone, which entity holds ISO. Until then: do not display the India legal name; do not add JSON-LD `subOrganization`. |
| **Why** | Name exists in `site.ts` only. About/Contact/Footer show India **address** (phones on About/Contact). LinkedIn `sameAs` uses the Pvt Ltd slug. |
| **Current** | Relationship **unverified**. Schema correctly omits it. |
| **Recommended** | Optional later: one accurate line on About/Contact **after** legal sign-off. |
| **Priority** | P0 |

### India Office vs production facility label

| | |
|---|---|
| **Decision** | One public label: plant, office, or both. |
| **Why** | `site.manufacturingFacility` label vs description disagree. |
| **Current** | “India Office” + production-facility description. |
| **Recommended** | Visible if labels on About/Contact change. |
| **Priority** | P1 |

### Footer India phones / social links

| | |
|---|---|
| **Decision** | Optional: show India phones in footer; link social profiles after LinkedIn identity is confirmed. |
| **Why** | NAP inconsistency; social is JSON-LD only. |
| **Current** | Footer: both streets, US phone/email, no India phones, no social icons. |
| **Recommended** | Not a crawl blocker. |
| **Priority** | P3 |

---

## Performance / Visible UX

### Homepage showcase chips and facility video

| | |
|---|---|
| **Decision** | Optional: make capability chips links; reduce video preload or use click-to-play. |
| **Why** | Tabs are not links. Facility video is 6.4 MB, `preload="auto"`, autoplay loop. |
| **Current** | `CapabilitiesShowcase` buttons; `FacilityVideo` autoplay. |
| **Recommended** | Compression of existing images can be technical if pixels look the same. Autoplay/click-to-play is visible UX. |
| **Priority** | P1–P2 |

### Custom 404

See New Pages. P2.

---

## Metadata (titles) — still a visible/business decision

Phase 2B did **not** rewrite titles/descriptions. Keyword-aligned titles require the same approvals as H1s (manufacturer vs solutions, harness vs cable, city in About/Facility titles). Do not treat a title-only keyword swap as invisible.

---

## Intentionally not in schema (no approval to add)

| Item | Why omitted |
|---|---|
| `subOrganization` | Relationship unverified. Do not re-add. |
| LocalBusiness | Dual footprint; not one local factory entity. |
| FAQPage on capability URLs | FAQs are cloned. |
| SearchAction | No site search. |
| Product / Review / AggregateRating | No SKUs or review dataset. |
| Cert/test credentials in JSON-LD beyond the Organization description | Not verified. |
| Visible breadcrumb UI | Schema may exist; on-page trail needs design approval. |

---

## Not this checklist (engineering / ops)

RFQ `alert()` backend · Analytics / GTM / Search Console · `.com`↔`.us` or www redirects · WAF / live robots.txt verification · unused `[slug]` templates.

---

*End of client approval checklist. Phase 5 regrouped this file only. No visible website changes were made.*
