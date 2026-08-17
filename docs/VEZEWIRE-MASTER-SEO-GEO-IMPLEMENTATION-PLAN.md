# VEZEWIRE — Master SEO + GEO Implementation Plan

**Date:** 17 August 2026  
**Site:** https://vezewire.us  
**Primary market:** United States  
**Primary audience:** U.S. OEM procurement and engineering  
**Brand:** VezeWire USA  
**Manufacturing context:** Bengaluru, India (not the primary SEO geography)

**Status of this document:** Research and strategy are complete. **Implementation is not.** This is a roadmap, not a claim that SEO/GEO work on the live site is finished.

**Rule:** Do not implement from this file until the client approves visible items and a later implementation phase is explicitly started.

Sources consolidated (duplicates resolved; U.S. SERP findings from Phase 4C override India-first competitor weighting from Phase 2A):

- `docs/VEZEWIRE-PHASE-2A-COMMERCIAL-SEO-PLAN.md`
- `docs/VEZEWIRE-PHASE-3A-ONPAGE-SEO-SPEC.md`
- `docs/VEZEWIRE-PHASE-4A-TECHNICAL-SEO-AUDIT.md`
- `docs/VEZEWIRE-PHASE-4B-GEO-AI-SEARCH-AUDIT.md`
- `docs/VEZEWIRE-PHASE-4C-COMPETITOR-SERP-GAP-ANALYSIS.md`
- `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`
- Current code: `src/lib/seo.ts`, `src/lib/jsonld.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/layout.tsx`, public `page.tsx` files

Search volume, rankings, traffic, AI visibility: **Not measured.**

---

## 1. Current state

### A. Already implemented (do not redo)

| Work | Where | Phase |
|---|---|---|
| `metadataBase` = `https://vezewire.us` | `src/lib/seo.ts` | 1 |
| Canonical URLs on public pages | `pageMetadata()` | 1 |
| Sitemap of existing public routes only | `src/app/sitemap.ts` | 1 |
| Robots: allow `/`, sitemap URL | `src/app/robots.ts` | 1 |
| Title template `\%s \| VezeWire USA` | `src/app/layout.tsx` | 1 |
| OpenGraph url / siteName / locale / image | `seo.ts` + layout | 1 |
| Twitter `summary_large_image` | `seo.ts` | 1 |
| Preview `noindex` when `VERCEL_ENV === "preview"` | `layout.tsx` | 1 |
| Organization + WebSite JSON-LD (layout) | `jsonld.ts` | 2B |
| WebPage + BreadcrumbList per page | `PageJsonLd` | 2B |
| Service JSON-LD on five capability URLs | `jsonld.ts` | 2B |
| FAQPage only where unique visible FAQs exist (home, contact, `/resources/faqs`) | `jsonld.ts` | 2B |
| **No** `subOrganization` | `jsonld.ts` (removed after review) | 2B follow-up |

### B. Technical / non-visible remaining

Production robots.txt and sitemap.xml **not confirmed live** (4A T-01). Dual host `.us` vs `vezewireus.vercel.app` (T-02). Homepage canonical slash vs sitemap slash (T-03). JSON-LD org URL vs website URL slash (T-11). SVG logo in Organization (T-12). OG/Twitter title not always explicit (T-15/T-16). Unused `[slug]` templates vs static pages (T-05). No `lastmod` (T-19 — leave unless real dates).

### C. Visible website changes

All copy, H1, FAQ, link, resource-card, location-sentence, and title-keyword work. Listed in the client-approval checklist. **Not started.**

### D. Client-dependent

Legal relationship VezeWire USA ↔ VezeWire Technologies Private Limited. ISO holder/scope/“design”. Hipot as standard vs program. Box-build PCB/software. IATF/AS9100 stay “aligned”. Medical/aerospace/EV spec cells. Stats. Solar/defense. Bangalore vs Bengaluru spelling. Dual-source vs made-in-USA positioning.

### E. Future content / new pages

Real resource articles (or relabel). Optional per-case-study URLs. Custom 404. **No** city pages.

### F. Conversion / engineering

RFQ/contact `ContactForm` uses `alert()`; files are not stored. Analytics/GTM/Search Console not in this SEO program. Image/video weight (T-10, T-18).

### G. Do not implement

See §22. Includes `subOrganization`, LocalBusiness, made-in-USA H1s, Folsom/California/Bangalore URLs, IPC/IATF-certified/AS9100-certified without proof, mass AI articles, redirects unless separately approved.

---

## 2. SEO foundation status

| Item | Status | Note |
|---|---|---|
| metadataBase | **COMPLETE** | `https://vezewire.us` |
| Canonical | **COMPLETE** in code; **NEEDS VERIFICATION** live vs slash | Do not add trailingSlash redirects casually |
| Sitemap | **COMPLETE** in repo; **NEEDS VERIFICATION** on production | 28 public paths; no future URLs |
| Robots | **COMPLETE** in repo; **NEEDS VERIFICATION** live | Simple allow; no AI-bot blocking |
| Preview noindex | **COMPLETE** | Does not cover production `*.vercel.app` alias (T-02) |
| Title structure | **COMPLETE** as template; **NEEDS FUTURE CHANGE** for keyword titles | Positioning decision |
| OpenGraph | **COMPLETE** base; **NEEDS FUTURE CHANGE** if titles change | url, siteName, en_US, image |
| Twitter | **COMPLETE** card+image; **NEEDS FUTURE CHANGE** explicit title/desc | T-16 |
| Indexability | **COMPLETE** for public pages | No accidental noindex in page metadata |
| JSON-LD Organization | **COMPLETE** | VezeWire USA; Folsom NAP; no subOrganization |
| WebSite | **COMPLETE** | No SearchAction |
| WebPage | **COMPLETE** | |
| BreadcrumbList | **COMPLETE** (schema only) | No visible trail |
| Service | **COMPLETE** on 5 capability URLs | Names from nav only |
| FAQPage | **COMPLETE** on home/contact/faqs | Not on cloned capability FAQs |

---

## 3. Primary U.S. keyword strategy

**Market: United States.** Bangalore/Bengaluru/India modifiers are supporting copy on About/Facility only.

India-local keywords are **not** primaries.

| URL | Primary topic | Secondary | Intent | Audience | Why this page | Competing pages | Cannibalization |
|---|---|---|---|---|---|---|---|
| `/` | OEM cable assembly manufacturer (U.S. buyer) | ISO pair, dual footprint, box-build mention | Commercial investigation | OEM procurement | H1 is already OEM cable | Cable URL, harness URL | **HIGH** vs cable if title keeps harness co-primary |
| `/capabilities` | Capabilities hub / chooser | Links to five services | Navigational | Engineers browsing | Hub, not a money query | Detail pages | LOW if H1 stays generic |
| `/capabilities/custom-cable-assembly` | Custom cable assembly manufacturer | Overmold, coax, shielding | Commercial | Engineer + buyer | Dedicated service URL | Homepage, harness | **HIGH** until H3 “Cable Harness” is renamed |
| `/capabilities/wire-harness-assembly` | Custom wire harness manufacturer | Form-board, multi-branch | Commercial | Engineer + buyer | Dedicated service URL | Homepage title, cable page | **HIGH** |
| `/capabilities/prototype-manufacturing` | Prototype cable assembly | NPI, 1–50, first article | Commercial / transactional | R&D / NPI | Stage URL | Low-volume | MEDIUM |
| `/capabilities/low-volume-manufacturing` | Low-volume cable assembly manufacturer | 50–5,000, releases | Commercial | Operations / specialty OEM | Stage URL | Prototype; hub `short` is box-build | MEDIUM + **CONFLICTING short** |
| `/capabilities/box-build-assembly` | Box-build (harness-in-enclosure) | Not EMS unless PCB verified | Commercial | Integration buyers | Distinct from a cable | Power-panel, EV gallery | MEDIUM |
| `/industries` | Industries index | — | Navigational | — | Hub | Details | LOW |
| `/industries/automotive` | Automotive LV wire harness | Sealed connectors, 12/24/48V | Industry commercial | Auto OEM/Tier | Sector URL | EV page | **HIGH** (800V/BMS on auto page) |
| `/industries/ev-battery-systems` | EV cable assembly | HV, charging, pack | Industry commercial | EV OEM | Voltage class | Automotive | **HIGH** |
| `/industries/medical-devices` | Medical cable assembly | ISO 13485 application | Industry commercial | Medical OEM | Cert match | Certs page (credentials) | MEDIUM if H1 tries to own “harness manufacturer” |
| `/industries/aerospace` | Aerospace cable assembly (**not** AS9100-certified USA SERP) | Traceability | Industry commercial | Aero commercial (non-ITAR) | Sector URL | Do not chase MAC-style USA aero | LOW if claims stay aligned |
| `/industries/robotics` | Robotics / high-flex cable | Drag chain, torsion | Industry commercial | Robot OEM | URL advantage | — | LOW |
| `/industries/industrial-equipment` | Industrial wire harness | Machine interconnects | Industry commercial | Factory OEM | Gallery + case study | Power-panel, box-build | MEDIUM |
| `/industries/agricultural-equipment` | Agricultural wire harness | Off-highway, IP | Industry commercial | Ag OEM | Niche URL | — | LOW |
| `/industries/power-panel` | Panel wiring kits | MTW/THHN, ferrules | Industry commercial | Panel shops | Distinct from EMS box-build | Box-build, EV charging photos | MEDIUM |
| `/quality` | Quality hub | — | Navigational | QA | Index | — | LOW |
| `/quality/certifications` | ISO 13485 / ISO 9001 credentials | Scope once known | Trust | QA / regulatory | Only two real certs | Medical page | LOW if roles stay split |
| `/quality/testing` | Cable/harness testing methods | Continuity; others only if verified | Technical commercial | Quality / NPI | Method source of truth | Case studies (program hipot) | **HIGH** if hipot is copied here unverified |
| `/quality/process` | Manufacturing process | DFM → FAI → production | Informational + commercial | Engineer | Strongest process URL | Testing | LOW |
| `/about` | Company + Folsom desk + Bengaluru plant (supporting) | Dual footprint | Navigational + GEO | Any | Location story | Facility | LOW |
| `/facility` | Plant visuals (Bengaluru supporting) | Proof | Trust | Any | Photos/video | About | LOW once city is named |
| `/rfq` | Cable/harness RFQ | What to send | Transactional | Buyer | Quote URL | Contact | LOW |
| `/contact` | Contact VezeWire | NAP | Navigational | Any | Phone/email | RFQ | LOW |
| `/resources` | Resources hub (not ready to rank) | — | Informational | Mixed | Cards only | Contact (false CTA) | **HIGH** UX |
| `/resources/case-studies` | Case studies listing | Medical, industrial, EV | Commercial investigation | Buyer | Three studies | Industry pages (unlinked) | LOW |
| `/resources/guides` | Not ready | — | Informational | — | Titles, no bodies | — | N/A |
| `/resources/faqs` | Manufacturer FAQ | Lead time, MOQ, ISO | Informational | Mixed | Unique vs capability clones | Home FAQ subset | LOW until they diverge |

**Do not assign as primary to any URL:** wire harness manufacturer USA (domestic plant SERP), cable assembly manufacturer California, Folsom manufacturer, Bangalore manufacturer, IPC/WHMA-A-620 manufacturer, hipot manufacturer.

---

## 4. Page-by-page plan

Change types: TECHNICAL / NON-VISIBLE / VISIBLE / CLIENT VERIFICATION / CONVERSION.

### `/`

| | |
|---|---|
| **Current purpose** | Company homepage; OEM cable H1; mixed industries including solar/defense |
| **Future SEO purpose** | U.S. OEM cable-assembly manufacturing partner |
| **Primary** | OEM cable assembly manufacturer |
| **Strengths** | H1 already correct; ISO badge; RFQ CTA; process photos; dual-footprint *hints* |
| **Problems** | Title co-targets harness; hero solar/defense; stats unverified; SLA vs RFQ; showcase tabs not links; swapped capability `short`s |
| **Future changes** | Title follows H1; one who/where sentence; trim or justify extra industries; one SLA; stats verify/qualify; link harness once |
| **Type** | VISIBLE + CLIENT VERIFICATION (stats, solar/defense) |
| **Priority** | **P0** |
| **Client approval** | YES |
| **Dependencies** | Dual-source positioning decision (4C) |

### `/capabilities`

Hub chooser. **P2** visible: decision-guide copy. Fix swapped `short`s (**P0**, same strings as homepage showcase). VISIBLE. YES.

### `/capabilities/custom-cable-assembly`

Own jacketed/overmold/coax. Rename H3 “Types of Cable Harness Solutions.” Manufacturer H1 later. Link harness once. Unique FAQs. **P0**. VISIBLE. YES.

### `/capabilities/wire-harness-assembly`

Own branched looms / form-board. Stop selling cable types in the overview. Unique FAQs. **P0**. VISIBLE. YES.

### `/capabilities/prototype-manufacturing`

Own NPI / 1–50 / speed. Harmonize 7 days vs 1–2 weeks vs 14-day case study. Remove low-volume as a primary promise. **P1**. VISIBLE + CLIENT VERIFICATION (lead time). YES.

### `/capabilities/low-volume-manufacturing`

Own 50–5,000 / releases. Swap hub `short`. Fence vs prototype. **P0** (`short`) / **P1** (overview). VISIBLE. YES.

### `/capabilities/box-build-assembly`

Own enclosure + harness integration. Verify or remove PCB/software. Fence vs power-panel. Do not target EMS USA keywords unless verified. **P1**. VISIBLE + CLIENT VERIFICATION. YES.

### `/industries` and eight industry URLs

See §9. Medical **P0** (claims). Automotive/EV fence **P1**. Aerospace stay aligned **P1**. Others **P2**. All VISIBLE. YES.

### `/quality`, `/quality/certifications`, `/quality/testing`, `/quality/process`

Testing **P0** (verified methods only). Certs **P0/P1** blocked on entity/scope. Process **P2** (“aligned” vs certified wording + links). VISIBLE + CLIENT VERIFICATION. YES for copy.

### `/about`, `/facility`

Location sentences; Facility names Bengaluru; spelling; do not print Pvt Ltd until verified. **P0/P1**. VISIBLE + CLIENT VERIFICATION. YES.

### `/rfq`, `/contact`

SEO: SLA + checklist **P1**. Conversion: backend **engineering P0**, not SEO. CONVERSION separate.

### Resources

Relabel or write guides **P1**. IATF card **P1**. Case-study URLs **P3**. VISIBLE. YES.

---

## 5. Homepage — final recommendation

**CURRENT**

- H1: “Precision Cable Assembly Manufacturing for OEMs”
- Title: cable assembly **and** wire harness
- Hero lists medical, automotive, solar, aerospace, defense, industrial
- Highlights: Bengaluru plant + Folsom sales/engineering (grid, not one sentence)
- Stats: 10,000+ / 99.8% / 2–4 weeks / 25+ countries
- CTA: Request a Quote; workflow step says “certification”
- FAQs: sitewide set (lead time, ISO, MOQ, etc.)

**RECOMMENDED**

- Keep H1. Do not add wire harness into H1. Do not add “USA manufacturer” / “Made in USA.”
- Title follows H1 (OEM cable assembly manufacturer). Harness once in body + link to harness URL.
- One factual paragraph: VezeWire USA; cable assemblies / wire harnesses / box-build; Folsom commercial/engineering; ISO manufacturing in Bengaluru; manufacturer not distributor; not a made-in-USA factory.
- Hero industries = routes that exist, unless solar/defense pages are approved.
- Stats: keep only with methodology, or qualify/remove.
- One quote SLA matching RFQ.
- Workflow: do not say “certification” if the meaning is “test/inspection.”
- CTA stays RFQ.

**CLIENT APPROVAL REQUIRED:** all of the above except “keep H1” (still confirm keep).

---

## 6. Capabilities

| URL | Owns | Must not own | Future content | Links | FAQs | Evidence |
|---|---|---|---|---|---|---|
| Hub | Chooser | Manufacturer queries | How to pick cable vs harness vs proto vs LV vs box | Five children | None required | — |
| Cable | Custom cable manufacturer | Harness looms | Types without “cable harness” H3; AWG consistency | Harness, medical/auto/aero, testing, RFQ | Unique: overmold, coax, drawings | Gallery |
| Harness | Custom wire harness manufacturer | Jacketed cable as primary | Form-board, branching | Cable, automotive, testing, RFQ | Unique: loom vs cable, form-board | Gallery; home hero photo is harness |
| Prototype | NPI / 1–50 | Production lots | What “7 days” includes | Low-volume, RFQ | Unique: MOQ 1, lead time | EV case study |
| Low volume | 50–5,000 | Prototype speed as primary | Releases, no amortization | Prototype, RFQ | Unique: vs proto | Page quantity band; **fix short** |
| Box-build | Enclosure integration | EMS/PCBA unless verified; MCC kits | Confirm PCB/software | Power-panel, EV, RFQ | Unique: what is in a box-build | Photos; FAQ narrower than page |

Do not merge cable+harness or prototype+low-volume.

---

## 7. Industries

| URL | Primary | Intent | Capabilities | Gap | Evidence | FAQ later | Links |
|---|---|---|---|---|---|---|---|
| Automotive | LV vehicle harness | Industry commercial | Cable, harness, proto | Drop 800V/BMS as owned apps | Gallery | LV vs EV | → EV, testing |
| EV | HV / charging / pack | Industry commercial | Cable, harness, proto | UL/CSA/ISO 6469 wording | Gallery + EV case study | Hipot if true for HV | → automotive, testing, case studies |
| Medical | Medical cable + ISO 13485 **application** | Industry commercial | Cable, harness, proto | IEC/10993/FDA/sterilization | ISO sitewide + gallery + medical case | What ISO 13485 means for a cable shop | → certs, testing, case studies |
| Aerospace | High-rel interconnect, **aligned** AS9100 | Industry commercial | Cable, harness, proto | MIL-STD-810, AS50881, defense as equal program | Weak visual (no dedicated gallery module) | Aligned ≠ certified | Do not chase USA+ITAR SERP |
| Robotics | High-flex | Industry commercial | Cable, harness, proto | 10M cycles method | Gallery | Flex-life qualifier | → testing |
| Industrial | Machine interconnects | Industry commercial | Cable, harness, proto | No spec table; case study unlinked | Gallery + industrial case | — | → case studies, box-build only if true |
| Agricultural | Off-highway | Industry commercial | Cable, harness, proto | IP as “available” vs standard | Gallery | — | — |
| Power panel | Panel wiring kits | Industry commercial | Cable, harness, **box-build** | Charging-panel gallery vs MCC copy | Copy vs gallery **CONFLICTING** | vs box-build | → box-build, EV if charging |

Do not strengthen IATF/AS9100/IEC/UL to “certified.”

---

## 8. Quality

| URL | SEO purpose | Entity | Evidence | Wording | Links |
|---|---|---|---|---|---|
| `/quality` | Hub | — | — | — | Three children |
| `/quality/certifications` | ISO 13485 + ISO 9001 | Which legal entity holds them: **CLIENT VERIFICATION** | Logos only today | Certified (sitewide) vs process page “aligned” — pick one true adjective | Medical, About |
| `/quality/testing` | **Single source of truth for methods** | Tests VezeWire performs | Continuity + visual/dimension **VERIFIED** as the public standard story | Do not add hipot/IR/pull-force/IPC unless ops confirms | RFQ, case studies (“program example”) |
| `/quality/process` | Workflow | — | Staged photos **STRONG** | “Aligned controls” vs certified | Testing, certs, RFQ |

---

## 9. About / Facility

**U.S.-facing positioning (recommended copy, not implemented):** VezeWire USA is the commercial brand for U.S. OEMs. Folsom, CA is sales and engineering. Manufacturing is performed at the ISO-certified plant in Bengaluru.

**Do not decide** whether VezeWire USA is parent, affiliate, DBA, or customer of VezeWire Technologies Private Limited. That name is in `site.ts` only, **not** in HTML, **not** in JSON-LD. Do not re-add `subOrganization`.

Facility page must eventually name Bengaluru in the body. Do not assert plant ownership by a legal entity until verified.

---

## 10. RFQ / Contact

| Layer | Finding | Action later | Type |
|---|---|---|---|
| **SEO** | `/rfq` should stay indexed. Add what-to-send checklist. One SLA. | Visible copy | VISIBLE P1 |
| **CONVERSION** | CTA and form exist; buyer can reach the URL | Keep | — |
| **ENGINEERING** | `ContactForm` `alert()`; no backend; files not uploaded | Build enquiry capture | CONVERSION — not an SEO phase |

Do not noindex `/rfq`. Do not fix the form in an SEO commit.

Contact: NAP for Folsom; India phones on the page not in footer. Title “Contact VezeWire USA” duplicates the template suffix — minor, NON-VISIBLE/title.

---

## 11. Resources

| URL | Remain | Change | Real content later | Remove/relabel |
|---|---|---|---|---|
| `/resources` | Hub | CTA label; fake counts 15/12/10 | Optional 1–3 U.S. buyer guides | IATF “Meeting requirements” card title |
| `/resources/guides` | Route | Honest empty state or real bodies | DFM, choose-a-partner, offshore vs U.S. plant | Three title-only cards as if articles |
| `/resources/case-studies` | Three anonymized studies | Link from industries | Optional per-study URLs **P3** | Do not invent customers |
| `/resources/faqs` | Unique site FAQs | Location FAQ later | — | Do not clone capability FAQs here |

Phase 4C: “how to choose a cable assembly manufacturer” is a real informational SERP. The slug already exists in data with no body.

---

## 12. Internal linking master plan

All rows are **visible**. **Client approval: YES.** Do not add now.

| P | Source | Destination | Anchor/topic | Reason |
|---|---|---|---|---|
| P0 | `/` | `/capabilities/wire-harness-assembly` | Wire harness manufacturing | Stop homepage from owning harness |
| P0 | Cable page | Harness page | Branched wire harnesses | Definition fence |
| P0 | Harness page | Cable page | Jacketed cable assemblies | Definition fence |
| P0 | Medical | `/quality/certifications` | ISO 13485 | Cert evidence |
| P0 | Testing | `/rfq` | Specify tests on the RFQ | Commercial close |
| P1 | Automotive | EV | HV / battery interconnects | Fence |
| P1 | EV | Automotive | LV vehicle electrical | Fence |
| P1 | Prototype | Low-volume | Production at 50–5,000 | Stage fence |
| P1 | Low-volume | Prototype | NPI / first article | Stage fence |
| P1 | Medical / industrial / EV | `/resources/case-studies` | Matching program | Proof |
| P1 | Each capability | `/quality/testing` | Continuity / inspection | Methods |
| P1 | Each capability | Relevant 1–2 industries | Application | Graph |
| P1 | Each industry | Cable + harness (already related services) | Keep; add testing/certs | Completeness |
| P1 | Box-build | Power-panel | Panel kits vs enclosure build | Fence |
| P1 | About | Facility | Bengaluru plant | GEO |
| P1 | Facility | `/quality/certifications` | ISO at the plant | Trust |
| P2 | Process | Testing + RFQ | Workflow → methods → quote | |
| P2 | Resources cards | Real article URLs **or** contact relabel | Stop false article | |
| P2 | Homepage showcase chips | Capability URLs | Tabs → links | Small UX |

Nav and footer already cover crawl. These links are for **relevance and GEO**, not orphan rescue.

---

## 13. GEO master plan

How the site should **eventually** answer (visible copy + existing schema). Not implemented.

| Question | Today | Future (approved copy only) |
|---|---|---|
| Who is VezeWire? | Brand VezeWire USA; body often “VezeWire” | One paragraph: VezeWire USA, U.S. OEM partner |
| What does it manufacture? | Cable, harness, box-build | Same three nouns; fence cable vs harness |
| Who does it serve? | U.S. OEMs; eight industry URLs | Same; drop solar/defense unless real |
| Where is VezeWire? | Split across Home/About/Footer | Folsom, CA commercial/engineering |
| Where is manufacturing? | Bengaluru on Home/About; **not** on Facility | Bengaluru plant named on Facility + About |
| Certifications? | ISO 13485:2016 and ISO 9001:2015 claimed | Same two; add entity/scope **after** client |
| Testing? | Testing page: continuity + visual; case studies: hipot | Testing page owns the list; case studies = programs |
| Prototypes? | Yes, dedicated URL | Keep; honest lead time |
| Low volume? | Yes, dedicated URL; wrong hub blurb | Fix `short`; keep quantity band |
| How to RFQ? | `/rfq` | Checklist + one SLA; backend separately |

Do not add GEO-only hidden text. Do not add city URLs.

---

## 14. Entity master plan

```
VezeWire USA          → Organization JSON-LD name (keep)
vezewire.us           → WebSite url (keep)
Folsom, CA            → Organization address + visible USA Office (keep)
Bengaluru             → visible plant/office address; NOT in Organization node
Capabilities (5)      → Service nodes (keep)
Industries (8)        → WebPage about those sectors (no extra schema types)
ISO 13485 / 9001      → prose + logos; NOT a schema Credential until entity known
Testing               → prose on /quality/testing
RFQ                   → /rfq WebPage
sameAs LinkedIn       → Pvt Ltd slug; CLIENT VERIFICATION; do not invent relationship
VezeWire Technologies Private Limited → data only; do NOT display; do NOT subOrganization
```

Do not add LocalBusiness, SearchAction, Review, AggregateRating, Product.

---

## 15. Technical fix plan (from Phase 4A)

| ID | Issue | Priority | Fix later | Visible? | Client? |
|---|---|---|---|---|---|
| T-01 | Live `/robots.txt` and `/sitemap.xml` not confirmed | **P0** | Fetch as Google; fix host/WAF if 404/403 for Googlebot | No | No (ops) |
| T-02 | `vezewire.us` vs `vezewireus.vercel.app` | **P1** | Prefer `.us`; optional X-Robots-Tag on alias. **No redirects unless approved** | Redirects yes | Redirects yes |
| T-03 | Homepage canonical slash | **P2** | One representation; no casual trailingSlash | No | No |
| T-04 | Swapped `short` strings | **P0** | Swap to match dedicated pages | Yes | **Yes** |
| T-05 | Static `page.tsx` vs `[slug]` + JSON | **P2** | One source of truth | Only if copy changes | If copy changes |
| T-06 | No `not-found.tsx` | **P2** | Branded 404, HTTP 404 | Yes | **Yes** |
| T-07 | Read Article → `/contact` | **P1** | Relabel or real URLs | Yes | **Yes** |
| T-09 | Thin in-body links | **P1** | §12 | Yes | **Yes** |
| T-10 | Large PNGs + 6.4 MB video | **P1** perf | Compress; optional click-to-play | Compression no; UX yes | UX yes |
| T-11 | Org vs WebSite slash | **P3** | Align `@id` URLs | No | No |
| T-12 | Organization logo SVG | **P3** | PNG if needed | No | No |
| T-13 | LinkedIn sameAs vs USA name | **P1** | Client defines identity | Schema no until verified | **Yes** |
| T-14 | Footer missing India phones | **P3** | Optional NAP consistency | Yes | **Yes** |
| T-15/16 | Implicit OG/Twitter title | **P3** | Explicit fields when titles change | SERP/social | With title approval |
| T-17 | Showcase tabs not links | **P2** | Optional `<Link>` | Yes | **Yes** |
| T-18 | Video `preload="auto"` | **P2** | metadata/none or click-to-play | Behavior | **Yes** if autoplay changes |
| T-19 | No lastmod | — | No action unless real dates | No | No |
| T-20 | Empty next.config | — | No redirects now | — | Redirects yes |
| T-21 | WAF 403 some clients | **P0** if Googlebot | Ops allowlist | No | No |
| T-24 | Duplicate FAQPage home vs faqs | **P3** | After FAQs diverge | No | No |
| T-25 | Reveal JS | — | No action; HTML has text | No | No |

---

## 16. Performance plan

**TECHNICAL PERFORMANCE (may be done without copy change)**

- Compress existing gallery PNGs if pixels look the same.
- Do not fake Core Web Vitals numbers (not measured).

**VISIBLE PERFORMANCE / UX (client approval)**

- Facility video 6.4 MB, `preload="auto"`, autoplay loop.
- Homepage showcase as tabs not links.
- Custom 404.

Do not optimize in this phase. Do not replace images. Do not change fonts/JS bundles unless a later performance phase is opened.

---

## 17. Claims table

| Claim | Current wording | Evidence | Status | Client verification? | Future action |
|---|---|---|---|---|---|
| ISO 13485:2016 certified | Sitewide badge, certs page, About | Logos + copy; no PDF/registrar/entity | Claim **VERIFIED** on-site; holder/scope **UNVERIFIED** | **Yes** | Keep claim; add scope after client; no schema Credential |
| ISO 9001:2015 certified | Same | Same | Same | **Yes** | Same |
| QMS covers **design** | Certs/About | Copy only | **UNVERIFIED** vs certificate scope | **Yes** | Match certificate |
| Hipot 100% every unit | Medical + EV case studies | Not on testing page | **CONFLICTING** | **Yes** | Program-specific or add to testing **only if** standard |
| Continuity 100% | Testing, process, FAQs | Consistent | **VERIFIED** as site standard | No | Keep as source of truth |
| Visual/dimension inspection | Testing + facility | Consistent | **VERIFIED** as site standard | No | Keep |
| IR / pull-force | Not claimed | — | **MISSING** (correct) | Only if adding | **Do not add** by default |
| IPC/WHMA-A-620 | Not claimed | — | **MISSING** (correct) | **Yes** to add | Default: do not add |
| IATF 16949 | “Aligned” + challenges “compliance” + resource card “Meeting…Requirements” | Copy only | **NOT certified**; language **CONFLICTING** | **Yes** | Keep aligned; relabel card; never “certified” |
| AS9100 | “Aligned” | Copy only | **NOT certified** | **Yes** | Keep aligned |
| IEC 60601-1 tested | Medical spec table | No test page support | **UNVERIFIED** | **Yes** | Retract or scope |
| ISO 10993 / sterilization / FDA | Medical table/solutions | — | **UNVERIFIED** | **Yes** | Retract or scope |
| UL / CSA / ISO 6469 | EV “Safety Standards”; meta “alignment” | — | **UNVERIFIED** as VezeWire listings | **Yes** | Customer-called specs if true |
| MIL-STD-810 / M22759 / AS50881 | Aerospace table | — | **UNVERIFIED** | **Yes** | Customer-called if true |
| ISO 16750-3 vibration | Automotive | Not on testing page | **UNVERIFIED** | **Yes** | |
| >10 million flex cycles | Robotics | No method | **UNVERIFIED** | **Yes** | Qualify or remove |
| IP67/IP69K | Agricultural “available” | — | **UNVERIFIED** as standard | **Yes** | |
| PCB assembly / software load | Box-build bullets | Contradicts site FAQ | **UNVERIFIED** | **Yes** | Confirm or remove |
| 10,000+ units/month | Home, About | None | **UNVERIFIED** | **Yes** | Methodology or remove |
| 99.8% pass rate | Home, About | None | **UNVERIFIED** | **Yes** | Same |
| 25+ countries | Home, About | None | **UNVERIFIED** | **Yes** | Same |
| Solar / defense | Hero, footer, overviews | No industry routes | **UNVERIFIED** as equal programs | **Yes** | Keep/remove/build pages |
| Quote SLA | 48h / 1–2 days / 24–48h / 24h alert | **CONFLICTING** | Pick one | **Yes** | One number |
| Customer names | Anonymized studies | None named | Correct | **Yes** to name | Do not invent |
| USA ↔ Pvt Ltd relationship | Address visible; name not in HTML; LinkedIn slug | **UNVERIFIED** | **Yes** | No subOrganization |
| Made in USA / California factory | Not claimed in H1; brand is USA | Folsom is office | Must **not** add | **Yes** (confirm do-not) | Dual-source copy instead |

---

## 18. New page decisions

| Page | Purpose | Keyword | Needed? | Existing insufficient? | P | Approval |
|---|---|---|---|---|---|---|
| Custom 404 | Error UX | — | Useful | Default Next 404 | P2 | YES |
| Real guide URLs (optional) | Informational SERP | how to choose…; offshore vs domestic | Only if written | Cards are fake | P1 | YES |
| Per-case-study URLs | Deeper proof | program names | Optional | Listing exists | P3 | YES |
| Solar / defense industry | Match hero | — | **Only if real program** | Hero over-claims | — | YES |
| `/folsom`, `/california`, `/sacramento` | Local | manufacturer + city | **NO** | About/Contact NAP | — | Confirm **do not create** |
| `/bangalore`, `/bengaluru`, `/india`, `/usa` | Local | India/US doorways | **NO** | About + Facility | — | Confirm **do not create** |
| Hipot / IPC / IATF-certified landing | Trust | those nouns | **NO** | Testing/certs pages | — | Confirm **do not create** |
| Merged harness+cable URL | — | — | **NO** | Two URLs are the advantage | — | — |

---

## 19. Do not pursue

1. Made-in-USA or California-factory claims without a U.S. plant.  
2. India-first SEO (Ryan/Trasccon as the primary competitor set).  
3. City-page spam (Folsom, Sacramento, California, Bangalore).  
4. `subOrganization`, LocalBusiness, SearchAction, Review, AggregateRating.  
5. IATF/AS9100/IPC **certified** (or QML) without certificates.  
6. Hipot/IR/pull-force as sitewide methods without ops sign-off.  
7. EMS box-build (PCBA house) keywords unless PCB is real.  
8. Combining cable+harness into one Kaweei-style H1.  
9. 48-hour / no-MOQ exporter claims if untrue.  
10. Mass AI articles; fake resource corpus counts.  
11. Copied competitor cert/test stacks.  
12. Keyword stuffing “USA” into every title.  
13. Doorway pages for aerospace-USA+ITAR.  
14. Aftermarket “harness for [car model]”, consumer HDMI/USB.  
15. Hiding Bengaluru.  
16. Redirects (www, `.com`↔`.us`, Vercel→apex) unless a separate ops decision.  
17. Analytics/GTM in an SEO copy phase.

---

## 20. Implementation phases (future — do not start now)

Each phase = **small reversible git commit(s)**. Do not mix visible copy with hosting fixes.

### Phase A — Technical, no client copy decision

T-01/T-21 verify Googlebot, live robots, live sitemap. T-02 header noindex on production alias **if** approved as ops (not a redirect). T-03/T-11 slash alignment **without** new redirect rules. Optional PNG compression (same pixels).

**Risk:** Breaking canonicals or blocking crawlers.  
**Validate:** `curl` robots/sitemap as Googlebot; HTML canonicals; `npm run build`.  
**Rollback:** revert the commit; keep Phase 1 generators.

### Phase B — Non-visible SEO leftover

Explicit OG/Twitter titles when metadata is allowed without repositioning. Organization logo PNG. Do **not** add schema types. Do **not** retitle pages to “manufacturer” here (that is visible positioning → C/D).

**Risk:** Title/description drift vs on-page H1.  
**Validate:** view-source metadata vs H1.  
**Rollback:** revert `seo.ts` / layout only.

### Phase C — Approved homepage

Title/H1 keep-or-adjust, location paragraph, solar/defense, stats, SLA, workflow wording, harness handoff link.

**Risk:** Positioning error (made-in-USA overread).  
**Validate:** visual diff of `/`; no layout CSS churn.  
**Rollback:** revert `page.tsx` + any `site.ts` strings.

### Phase D — Approved capabilities

Cable/harness fences, H3 rename, swapped `short`s, prototype vs low-volume, box-build PCB decision, unique FAQs.

**Risk:** Cannibalization if fences are incomplete.  
**Validate:** H1/H3 unique; hub cards match pages.  
**Rollback:** per-route commits preferred.

### Phase E — Approved industry + quality

Auto vs EV; medical/aerospace/EV spec cells; testing as source of truth; certs scope; Facility city; About spelling; in-body links.

**Risk:** Over-claiming tests/certs.  
**Validate:** testing page ≥ any other test mention; “aligned” never becomes “certified.”  
**Rollback:** per-page commits.

### Phase F — Resources / content

Relabel cards or publish 1–3 factual guides; IATF card; optional case-study URLs.

**Risk:** Fake authority if titles stay without bodies.  
**Validate:** no “Read Article” to `/contact`.  
**Rollback:** resources components only.

### Phase G — RFQ conversion / engineering

Backend for `ContactForm`; file upload; email/CRM. Separate from SEO copy. Checklist/SLA copy can ship in E if approved.

**Risk:** Lost leads, PII.  
**Validate:** test submission in staging.  
**Rollback:** feature flag / revert form handler.

### Phase H — Validation

Build, crawl sample HTML, JSON-LD still has no `subOrganization`, sitemap = real routes, visual check that unapproved pages did not change. Search Console setup is **out of band** (not this plan’s implementation unless separately requested).

---

## 21. Risk control (all phases)

| | |
|---|---|
| **What could break** | Canonical host, indexability, visible claims, form, performance |
| **How to validate** | `git diff` before commit; `npm run build`; visual pass on changed routes only; JSON-LD grep `subOrganization` = empty |
| **Commits** | One concern per commit. Never mix homepage copy with WAF/robots. Never mix RFQ backend with H1s |
| **Rollback** | `git revert` that commit. No force-push to main |

---

## 22. Master priority table

| Priority | Page/System | Work | Type | Visible | Client approval | Dependency | Expected impact |
|---|---|---|---|---|---|---|---|
| P0 | Hosting | Confirm Googlebot + live robots/sitemap | TECHNICAL | No | No | Ops access | Crawl/index foundation |
| P0 | `/` | Title = OEM cable (not harness co-primary); keep H1 | VISIBLE | Yes | **Yes** | Positioning | Clear U.S. money query |
| P0 | `/` About Facility | Dual-footprint sentence; not made-in-USA | VISIBLE | Yes | **Yes** | Geography decision | GEO / AI answerability |
| P0 | Cable + harness URLs | Fences + rename “Cable Harness” H3 | VISIBLE | Yes | **Yes** | — | Stop cannibalization |
| P0 | `extracted-data.json` | Swap low-volume / box-build `short` | VISIBLE | Yes | **Yes** | — | Hub/home snippets correct |
| P0 | `/quality/testing` | Source of truth; **no** new tests without ops | VISIBLE | Yes | **Yes** | Hipot decision | Trust vs case-study conflict |
| P0 | Medical | Verify or retract IEC/10993/FDA extras | VISIBLE | Yes | **Yes** | Regulatory | Misinformation risk |
| P0 | ISO | Entity/scope/“design” (copy only) | CLIENT VERIFICATION | Yes if added | **Yes** | Legal/ops | Citation-ready certs |
| P0 | Capabilities FAQs | Unique questions (then schema later) | VISIBLE | Yes | **Yes** | Copy | Page differentiation |
| P1 | Automotive / EV | Fence 800V/BMS | VISIBLE | Yes | **Yes** | — | Two industry queries |
| P1 | Prototype / LV | Overview + lead times | VISIBLE | Yes | **Yes** | Lead-time truth | Stage queries |
| P1 | Box-build | PCB/software confirm or remove | CLIENT VERIFICATION | Yes | **Yes** | Ops | Avoid EMS overread |
| P1 | `/rfq` | One SLA + checklist | VISIBLE | Yes | **Yes** | True SLA | Transactional clarity |
| P1 | RFQ form | Backend | CONVERSION | Behavior | Engineering | Separate phase | Leads |
| P1 | Resources | Relabel or write 1–3 guides; IATF card | VISIBLE | Yes | **Yes** | Writers | Informational SERP |
| P1 | Industries | Links to certs, testing, case studies | VISIBLE | Yes | **Yes** | — | Entity graph |
| P1 | Facility | Name Bengaluru | VISIBLE | Yes | **Yes** | Spelling | GEO hole |
| P1 | Images/video | Compress; video preload/autoplay | PERFORMANCE | UX maybe | UX yes | — | CWV risk (unmeasured) |
| P1 | T-02 | Production alias indexation | TECHNICAL | No | Redirects yes | Hosting | Duplicate host |
| P2 | Industry H1s | Solutions → manufacturer where accurate | VISIBLE | Yes | **Yes** | Per page | Query match |
| P2 | Power-panel | Gallery vs MCC copy | VISIBLE | Yes | **Yes** | — | Visual honesty |
| P2 | Robotics/ag | Qualify 10M cycles / IP | VISIBLE | Yes | **Yes** | Ops | Claim risk |
| P2 | 404 | `not-found.tsx` | VISIBLE | Yes | **Yes** | — | Error UX |
| P2 | Showcase chips | Optional links | VISIBLE | Yes | **Yes** | — | Minor crawl |
| P2 | T-05 | One data source | TECHNICAL | Maybe | If copy | — | Maintainability |
| P3 | Case-study URLs | Optional | VISIBLE | Yes | **Yes** | — | Depth |
| P3 | T-11 T-12 T-14 T-15 | Schema slash, logo PNG, footer phones, OG explicit | TECHNICAL / VISIBLE | Mixed | Phones yes | — | Polish |
| P3 | Aerospace USA SERP | Do not chase | — | — | Confirm no | No AS9100/ITAR | Avoid false certs |

---

## 23. Final status

### ALREADY DONE

Phase 1 technical foundation in **code**. Phase 2B schema in **code** (no subOrganization). Research Phases 2A, 3A, 4A, 4B, 4C. Client-approval checklist exists.

### TECHNICAL WORK REMAINING

T-01 live robots/sitemap verification. T-02 alias. T-03/T-11 slash. Optional compression. Unused `[slug]` cleanup.

### NON-VISIBLE SEO WORK REMAINING

Little that is both safe and useful without a positioning decision. Do not secretly retitle pages. Explicit OG fields when titles are approved. Do not add schema types.

### VISIBLE WORK WAITING FOR CLIENT

Homepage, capability fences, FAQs, industry fences, testing/certs copy, location sentences, resource cards, internal links, 404, video UX. **Single list:** `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`.

### CLIENT VERIFICATION

USA↔Pvt Ltd. ISO holder/scope/design. Hipot. PCB/software. Spec-table cells. Stats. Solar/defense. SLA number. IPC (default no). IATF/AS9100 stay aligned. LinkedIn identity. Bangalore vs Bengaluru.

### ENGINEERING / CONVERSION

RFQ/contact backend. Analytics/Search Console (separate). WAF/Googlebot if blocked.

### FUTURE CONTENT

1–3 factual U.S. guides **or** honest labels. Optional case-study URLs. No city pages.

### DO NOT PURSUE

§19.

---

## 24. How to read this vs “SEO complete”

The **research and strategic audit is complete.** Implementation remains for approved recommendations.

| Phrase | Meaning here |
|---|---|
| SEO/GEO opportunity identified | Documented in Phases 2A–4C and this plan |
| SEO/GEO change implemented | Only Phase 1 + Phase 2B in code. **No on-page copy has been implemented.** |

Do not state that VezeWire “ranks,” has AI citations, or that SEO is 100% complete.

---

*End of master plan. Zero website changes were made while writing this file.*
