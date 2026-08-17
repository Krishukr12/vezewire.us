# VEZEWIRE Phase 4C — Competitor & SERP Gap Analysis

**Date researched:** 17 August 2026  
**Market:** United States (primary). Bengaluru/India = manufacturing context only.  
**Production domain:** `https://vezewire.us/`  
**Type:** Research only. **No website, metadata, schema, copy, or UI was changed.**

Search volume, CPC, rankings, traffic, backlinks, conversions, and AI visibility: **Not measured.**  
SERP observations below are qualitative results from web search on 17 August 2026. **Position not reliably measured.** Do not treat result order in this document as a ranking report.

Sources:

- Local codebase: `src/app/**/page.tsx`, `src/lib/site.ts`, `src/lib/seo.ts`, `src/lib/data.ts`, `src/lib/resources-articles.ts`, `src/lib/extracted-data.json`
- Prior research: Phase 2A, 3A, 4A, 4B, client-approval checklist
- Live page fetches: `yccable.com`, `mac-cable.com`, `meritcables.com`, `kaweei.com`
- Web search for the U.S. and India query sets in §5

---

## 1. Scope

This phase asks: if a **U.S. OEM procurement or engineering buyer** searches for a cable-assembly or wire-harness manufacturing partner, who appears, what page type Google prefers, and where VezeWire’s current IA fits.

It is **not** an India-local SEO plan. Bangalore/Bengaluru queries were run only to separate manufacturing-context SERPs from U.S. commercial SERPs.

It does **not** implement copy, routes, schema, or metadata.

**Correction vs Phase 2A:** Phase 2A treated Kaweei, Ryan, Trasccon, Jiatel, and OUKETECH as the main commercial set because they appear on generic “custom wire harness manufacturer” queries. U.S. queries that include **USA** or a U.S. state rank a **different set**: domestic plants (MAC, Merit, Omega Leads, RPI, Kord King) and a smaller dual-source group (Y.C. Cable, Circuit Assembly, Meridian, ETOP). Those two SERPs must not be mixed.

---

## 2. U.S. SEO Market Definition

| | |
|---|---|
| **Buyer** | U.S. OEM procurement, engineering, NPI, quality |
| **Job** | Find a manufacturing partner for custom cable assemblies / wire harnesses (and sometimes box-build) |
| **Brand on this site** | VezeWire USA (`site.name`) |
| **Commercial desk** | Folsom, CA — labeled “USA Office” / sales & engineering |
| **Plant** | Bengaluru — labeled “India Office” in `site.ts`, described as production facility |
| **What this site must not claim** | Made in USA, California factory, Folsom plant, AS9100 certified, IATF certified, ITAR, IPC QML — none of these are verified in the current source |

**Two U.S. buyer intents that look similar in keywords and are not the same SERP:**

1. **Domestic-plant intent** — “wire harness manufacturer USA”, “medical cable assembly manufacturer USA”, “aerospace wire harness manufacturer USA”. Google currently prefers **U.S. factories** (Vandalia OH, Santa Ana CA, Santa Monica CA, Racine WI, Stanton KY). Trust language is “Made in USA,” ITAR, AS9100D, IPC Class 3, no offshore.
2. **OEM-partner / dual-source intent** — “OEM cable assembly manufacturer”, “custom cable assembly manufacturer”, “prototype cable assembly manufacturer”. Google mixes **U.S. plants**, **U.S.+Asia dual-source** (Y.C. Cable USA/Taiwan/China; Circuit Assembly Irvine+Shenzhen; Meridian Florida+China; ETOP San Jose+Shenzhen), and **Asia exporters** (Kaweei, Jiatel, OUKETECH).

VezeWire’s honest commercial position is **intent 2**, not intent 1. The brand is U.S.-facing. Manufacturing is in Bengaluru. Copy that tries to win intent 1 with “USA” in every H1 will collide with made-in-USA plants and can be read as a U.S. factory claim (Phase 4B M1).

---

## 3. Competitors Reviewed

### Named in Phase 2A (re-classified for U.S. first)

| Company | Site | Why included |
|---|---|---|
| Kaweei | kaweei.com | Ranks on generic manufacturer titles; China plant; named tests + IPC in FAQs |
| Y.C. Cable | yccable.com | Closest **business-model** analogue: U.S. commercial + Asia plants; certs **by factory**; Fremont CA presence |
| Merit Cables | meritcables.com | U.S. medical OEM; ISO 13485; made in Southern California |
| MAC | mac-cable.com | U.S. high-rel; AS9100D + ISO 13485 + IPC Class 3 + ITAR; Vandalia OH; “no offshore” |
| Ryan Technology | ryantechnologyindia.com | Bangalore local manufacturer SERP |
| Trasccon | trasccon.com | Bangalore plant + equipment storytelling |
| Delta Interconnect | deltainterconnect.in | Bangalore application-list competitor |
| DCX Systems | dcxindia.com | Bengaluru Aerospace SEZ / AS9100 / defense — different league |
| Jiatel | jiatelcn.com | Exact-match exporter titles on generic OEM queries |
| OUKETECH | ouketech.com | Same exporter pattern |

### Added because they repeatedly appeared in **U.S.** SERPs on 17 August 2026

| Company | Where they appeared | Why they matter |
|---|---|---|
| Omega Leads (Santa Monica, CA) | custom wire harness manufacturer USA; California | California plant, IPC/WHMA-A-620 |
| Kord King | custom wire harness manufacturer USA | USA manufacture + IPC + UL |
| RPI Harness (Racine, WI) | custom wire harness manufacturer USA; automotive USA | “Proudly Manufactured in the United States” |
| MJM Industries (OH) | custom wire harness manufacturer USA | Combined harness + cable + box-build |
| Superior Wire Harness (Golden, CO) | custom wire harness manufacturer USA | USA MFG \| OEM DIRECT; also offers offshore + USA warehousing |
| Meridian Cable (FL + China) | custom cable assembly manufacturer USA; prototype | Dual-plant; closest dual-source peer after Y.C. |
| Circuit Assembly (Irvine, CA + Shenzhen) | California; aerospace USA | Dual-facility stated clearly: ITAR stays in US, commercial volume can go offshore |
| ETOP Wire Solutions (San Jose + Shenzhen) | California / Folsom-adjacent SERP | U.S. engineering + global manufacturing — same **shape** as VezeWire |
| Carrio Cabling (Colorado Springs) | medical cable assembly manufacturer USA; ISO 13485 USA | 100% USA medical; anti-offshore copy |
| Cables Unlimited (Yaphank, NY) | custom cable assembly manufacturer USA | U.S. fiber/copper/harness |
| MiniProto (Kingston, NY) | prototype; low volume USA | No-MOQ U.S. prototype shop |
| Stantek (Stanton, KY) | aerospace USA; EV battery USA; low volume | ITAR, CAGE, U.S. plant |
| Lucero Cables (San Jose) | California | High-mix low-volume Silicon Valley plant |
| Calpak USA (Hawthorne, CA) | California | Defines harness vs cable on the same URL; AS9100 + IPC |
| ALF Industries (Manteca, CA) | Folsom / Sacramento | Nearest **California plant** to Folsom in local-ish results |
| Wiringo / cableharnessassembly.com | prototype; OEM (no USA modifier) | Asia “48h / no MOQ” pages |
| Race Electronics, Harnessmap | Bangalore | India-local only |

---

## 4. Competitor Classification

A competitor is **primary** only if it competes for **U.S. commercial OEM** searches and a similar commercial model (U.S. buyer + manufacturing partner), not merely because it is in Bangalore.

| Company | Class | Why |
|---|---|---|
| **Y.C. Cable** | **PRIMARY** | Dual-source U.S.+Asia; ISO 13485 + IATF **by plant**; Fremont commercial story; build-to-print + DFM/NPI; ranks on OEM cable assembly manufacturer |
| **Circuit Assembly** | **PRIMARY** | California HQ + Shenzhen; states which work stays in the US (ITAR) vs what can go offshore — the geography sentence VezeWire lacks |
| **Meridian Cable** | **PRIMARY** | Florida engineering/plant + China plant; prototype + production; appears on USA cable-assembly SERPs |
| **ETOP Wire Solutions** | **PRIMARY** | San Jose/LA engineering + Shenzhen manufacturing; California OEM-facing; IPC/IATF claims |
| **MAC** | **SECONDARY** (U.S. high-rel) | Wins USA/medical/aerospace SERPs VezeWire should **not** copy (AS9100, ITAR, no offshore). Useful as the **buyer checklist** U.S. medical/aero teams are trained on |
| **Merit Cables** | **SECONDARY** (U.S. medical) | ISO 13485 + made in Santa Ana. Counter-position, not a model to imitate on geography |
| **Carrio Cabling** | **SECONDARY** | Same: 100% USA medical; anti-offshore |
| **Omega Leads, Kord King, RPI, MJM, Lucero, Calpak, MiniProto, Stantek** | **SEARCH COMPETITOR** | Rank on “manufacturer USA” / state queries because they **are** U.S. plants. Not the same offer as Folsom desk + Bengaluru plant |
| **Superior Wire Harness** | **SEARCH COMPETITOR** (useful analogue) | U.S. brand that **also** offers offshore production + USA warehousing — rare honest hybrid on a USA SERP |
| **Kaweei, Jiatel, OUKETECH, Wiringo** | **SEARCH COMPETITOR** (generic titles) | Rank when the query has **no** USA modifier. U.S. buyers see them; they are not U.S.-desk competitors |
| **Ryan, Trasccon, Delta, Race, Harnessmap** | **NOT RELEVANT as U.S. primary** | India-local SERP. Manufacturing-context only |
| **DCX Systems** | **NOT RELEVANT as U.S. OEM cable SEO** | Defense/AS9100 listed company. Do not mimic cert language |
| **SEWS / Lear / Yazaki** | **NOT RELEVANT** | Tier-1 automotive volume. Different buyer and MOQ |

---

## 5. U.S. SERP Queries Reviewed

All queries researched **17 August 2026**. Positions: **not reliably measured.**

### CORE (U.S. commercial)

| Query | Observed pattern | Page type Google prefers | VezeWire fit |
|---|---|---|---|
| custom wire harness manufacturer USA | U.S. plants: Omega Leads, Kord King, RPI, MJM, Superior | Combined harness/cable manufacturer homepage or `/wire-harness` | **Do not chase as made-in-USA.** Harness URL can compete on “custom wire harness manufacturer” **without** implying a U.S. plant |
| custom cable assembly manufacturer USA | Meridian, American Circuits, Cables Unlimited, MAC | U.S. manufacturer homepage / cable service page | Same: cable URL owns the service; do not add “USA factory” |
| wire harness manufacturer USA | Same domestic-plant set | Manufacturer homepage | Homepage must not try to own this |
| cable assembly manufacturer USA | Mix of U.S. plants + dual-source | Manufacturer homepage | Homepage = OEM partner, not “USA plant” |
| OEM cable assembly manufacturer | **Y.C. Cable**, Jiatel, Epec, exporter “no MOQ” pages | Combined manufacturer homepage | **Best homepage cluster.** Matches current H1 |
| OEM wire harness manufacturer | Exporters + some U.S. shops | Combined homepage | Harness **page**, not homepage primary |
| custom wire harness supplier USA | Similar to manufacturer USA (supplier ≈ manufacturer in this SERP) | Service page | Capability pages |
| custom cable assembly supplier USA | Same | Service page | Cable URL |

### COMMERCIAL / STAGE

| Query | Observed pattern | Preferred page | VezeWire URL |
|---|---|---|---|
| cable assembly manufacturing partner | Dual-source and OEM-partner language (Y.C., Jiatel) | Homepage / about | `/` + `/about` |
| prototype cable assembly manufacturer | Wiringo, Y.C. quick-turn, MiniProto, Meridian prototyping | Dedicated prototype **or** service subsection | `/capabilities/prototype-manufacturing` (already exists) |
| low volume cable assembly manufacturer USA | MiniProto, Bridgeview, Stantek, American Circuits | Dedicated low-volume or prototype-to-production page | `/capabilities/low-volume-manufacturing` (page exists; hub `short` is wrong — Phase 4A T-02) |
| box build assembly manufacturer USA | **EMS/PCBA houses** (ANZER, PEKO, Sierra, i-TECH), not harness shops | EMS box-build page with PCB + enclosure | VezeWire box-build URL is thinner and must not claim full EMS unless PCB/software is verified |

### INDUSTRY (U.S.)

| Query | Who appears | Implication |
|---|---|---|
| automotive wire harness manufacturer USA | SEWS, RPI, Netcon (IATF), WireAssyTech (IATF + PPAP), roundup blogs | IATF/PPAP language is the table stakes. VezeWire page says **aligned**, not certified. Do not upgrade |
| EV battery cable assembly manufacturer USA | Stantek, Kato, Arimon, Veza; HV + hipot/IR on Amphenol TPI | Dedicated EV URL is correct. UL/CSA/ISO 6469 on VezeWire EV spec table is **unverified** |
| medical cable assembly manufacturer USA | Carrio, MAC, Merit, Bergen, Amphenol Custom Cable | ISO 13485 **plus made in USA**. VezeWire can compete on ISO 13485 as a QMS, **not** on domestic plant |
| ISO 13485 cable assembly manufacturer USA | MAC (certificate PDF on the SERP), Carrio, Merit, Segue | Winners publish **certificate + scope + U.S. address**. VezeWire has logos, no registrar/PDF/entity |
| aerospace wire harness manufacturer USA | Circuit Assembly, MAC, Stantek, RND — **AS9100D + ITAR** | VezeWire aerospace page must not try to win this SERP on cert nouns it does not hold |
| robotics cable assembly manufacturer USA | Buried in industry tiles on manufacturer homepages | VezeWire robotics URL is an IA advantage if flex-life claims are qualified |
| industrial wire harness manufacturer USA | Mix of U.S. plants | Industrial page is thin (no spec table) |

### QUALITY / TECHNICAL

| Query | Observed pattern | Do not pursue unless verified |
|---|---|---|
| ISO 9001 cable assembly manufacturer USA | Commodity; many plants | Supporting phrase on certs page, not a new URL |
| cable assembly testing manufacturer / wire harness testing | Test-method pages and blog explainers (continuity + hipot) | `/quality/testing` should own methods; currently two bullets |
| HIPOT cable assembly manufacturer | HV/EV pages and testing blogs, not a standalone manufacturer SERP | Do not create a hipot landing page. Do not add hipot to testing until ops confirms |
| IPC WHMA A-620 wire harness manufacturer USA | WHMA.org, QML list, MAC, Spartronics explainers | **Do not add** IPC to VezeWire copy unless confirmed (already on approval list) |

### BUYER QUESTIONS (informational SERP)

| Query | Who ranks | VezeWire |
|---|---|---|
| how to choose a cable assembly manufacturer | **Guides** (OurPCB, Romtronic, SUNMON, XACT, Epec blog) | Card title exists in `resources-articles.ts` (`choose-cable-assembly-manufacturer`). **No article URL.** “Read Article” → `/contact` |
| cable assembly RFQ / wire harness RFQ | Manufacturer RFQ forms asking for drawing, BOM, qty, test | `/rfq` exists; form `alert()` only (conversion, not SEO) |
| wire harness manufacturing process | Process / workflow pages | `/quality/process` is VezeWire’s strongest existing process URL |

### LOCATION (U.S.)

| Query | Observed pattern | City-page verdict |
|---|---|---|
| cable assembly manufacturer California / wire harness manufacturer California | California **plants**: Omega Leads, Calpak Hawthorne, Lucero San Jose, Circuit Assembly Irvine, Y.C. Fremont article | Google wants a **California factory**. Folsom sales office is not that. **Do not create `/california`** |
| cable assembly manufacturer Folsom / wire harness manufacturer Folsom | **No VezeWire.** WHMA directory hit on “Folsom St” San Francisco (LeeMAH). ALF Manteca/Sacramento city pages | Folsom is too small and the office is not a plant. **Do not create `/folsom`** |
| custom wire harness Sacramento | ALF Industries city URL (thin) | Example of a tactic VezeWire should **not** copy |

### INDIA / MANUFACTURING CONTEXT (secondary)

| Query | Who appears | Use |
|---|---|---|
| wire harness manufacturer Bangalore / cable assembly manufacturer Bangalore | Ryan, Trasccon, Race, Harnessmap; synthesis also surfaced VezeWire | About + Facility supporting copy only. **Not** a primary keyword. **No** `/bangalore` |

---

## 6. Search Intent Patterns

| Cluster | Intent | Google appears to prefer | VezeWire should use |
|---|---|---|---|
| OEM / custom manufacturer (no USA) | Commercial investigation | Combined manufacturer homepage | `/` for OEM cable partner; capability URLs for the product noun |
| … manufacturer **USA** | Commercial + **domestic plant** | U.S. factory homepage | Existing About/Contact NAP + honest dual-footprint sentence. Not new city URLs |
| Industry + manufacturer USA | Industry commercial | Industry service page **with certs in the H1/hero** (ISO 13485, AS9100, IATF) | Existing industry URLs; do not add unverified certs to H1 |
| Prototype / low volume | Commercial / transactional | Dedicated stage page | Existing prototype and low-volume URLs |
| Box-build USA | EMS commercial | PCBA + enclosure EMS page | Keep box-build as harness-in-enclosure unless PCB is verified |
| How to choose / RFQ / process | Informational + commercial | Guide **or** process page | Process URL exists; guides do not |
| Bangalore | Local India commercial | Local plant homepage | About/Facility only |

Featured snippets, People Also Ask, AI Overviews: **not systematically captured.** Do not claim presence. Informational “how to choose” queries clearly prefer **long guides**, which VezeWire does not have as URLs.

---

## 7. Competitor Page Architecture

### Y.C. Cable (primary analogue) — fetched 17 August 2026

Homepage H1: “Cable Assembly Manufacturer & Wire Harness Specialist.”  
Same page: industry tiles (robotics, automotive, medical, consumer), NPI steps, build-to-print statement, **certification grid by factory** (USA ISO 9001; Taiwan ISO 13485; China ISO 9001 / 13485 / IATF / 14001 / 45001), CTA “send drawings or BOM.”  
Separate: quick-turn prototyping URL that lists what to send (drawing, BOM, pinout, qty, date, testing).

**What a U.S. buyer can answer on one scroll:** who they are, dual-source geography, which plant holds which cert, that they build to print, how to start an RFQ.

**VezeWire today:** ISO pair is sitewide and **not** scoped to a legal entity or plant. Dual footprint is split across Home highlights, About H2 (“US-Focused Manufacturing from Bangalore”), Footer streets, and Facility **with no city**.

### MAC — fetched 17 August 2026

H1 is aerospace/defense trust, not a generic manufacturer slogan. Cert stack in the hero: AS9100D, ISO 9001, ISO 13485, IPC Class 3, ITAR, UL. Facility facts: 64,000 sq ft, headcount, years. Industry pages for medical and aerospace. Certificate PDF appears in ISO 13485 SERP.

**Useful to U.S. buyers as a checklist. Not a template for VezeWire claims.**

### Merit Cables — fetched 17 August 2026

Southern California + ISO 13485 + overmold + medical OEMs + made in USA. Narrower IA than VezeWire (few public industry URLs). Wins medical-USA on **place + cert**.

### Kaweei — fetched 17 August 2026

One URL does the job of VezeWire’s homepage + five capabilities + testing + FAQ: combined H1, industry tiles, named tests (hi-pot, pull-force, IR, air leak, vibration), IPC/WHMA-A-620, no-MOQ, 24-hour proto, RFQ upload. Ranks when the query has **no USA**. Phone is China (`+86`).

**Do not copy the combined-H1 or the unverified test/cert stack.** Useful pattern: **named methods and RFQ inputs on the money URL.**

### Circuit Assembly / ETOP (architecture from SERP, not a full crawl)

Both state **U.S. engineering vs offshore volume** on the same commercial page. That single sentence is the GEO gap Phase 4B already flagged for Home/About/Facility.

### VezeWire architecture (current)

Advantage: **already split** into `/capabilities/*` (5) and `/industries/*` (8) plus `/quality/*` (3) plus `/rfq`. Most U.S. plants and almost all exporters cram this into one homepage.

Disadvantage: facts that U.S. SERP winners put **on the ranking URL** (tests, cert scope, geography, RFQ checklist) are **distributed or missing**.

---

## 8. Keyword Gap Analysis

Coverage vs **current** pages (not future copy).

| Topic | U.S. intent | Current page | Competitor coverage | VezeWire | Future action | P | Client approval |
|---|---|---|---|---|---|---|---|
| OEM cable assembly manufacturer | Commercial | `/` H1 already OEM cable | Y.C., exporters | **PARTIAL** (H1 good; title also says harness; solar/defense in hero) | Keep H1; stop co-primary harness in title | P0 | Yes (title) |
| Custom cable assembly manufacturer | Commercial | `/capabilities/custom-cable-assembly` | Almost every competitor homepage | **PARTIAL** (“Solutions” H1; “Cable Harness” H3) | Manufacturer H1 later; fence vs harness | P0 | Yes |
| Custom wire harness manufacturer | Commercial | `/capabilities/wire-harness-assembly` | Kaweei combined H1; U.S. `/wire-harness` pages | **PARTIAL** (page exists; mixes cable/renewable/defense) | Own branched looms / form-board | P0 | Yes |
| … manufacturer **USA** (domestic plant) | Commercial + local | None that honestly match | U.S. plants dominate | **WEAK** by design | Explain dual footprint on About/Facility; **do not** fake a U.S. plant | P0 | Yes (location copy). **No new URL** |
| Prototype cable/harness | Commercial | `/capabilities/prototype-manufacturing` | Y.C. quick-turn; MiniProto; Meridian | **PARTIAL** (URL exists; lead times conflict) | Harmonize 7 days / 1–2 weeks / 14-day case study | P1 | Yes |
| Low-volume manufacturing | Commercial | `/capabilities/low-volume-manufacturing` | MiniProto, Stantek dedicated pages | **WEAK** on hub (`short` is box-build copy) | Swap `short`; keep quantity band 50–5,000 | P0 | Yes (already listed) |
| Box-build | EMS-heavy SERP | `/capabilities/box-build-assembly` | EMS firms with PCBA | **WEAK** / **UNVERIFIED** PCB-software | Verify scope; fence vs power-panel | P1 | Yes |
| Medical + ISO 13485 | Industry commercial | `/industries/medical-devices` + `/quality/certifications` | MAC/Merit/Carrio with cert PDF + U.S. plant | **PARTIAL** (ISO claimed; extras unverified; no PDF) | Keep ISO; retract IEC/10993/FDA unless verified | P0 | Yes |
| Automotive + IATF | Industry commercial | `/industries/automotive` | IATF-certified U.S. shops | **WEAK** (aligned vs “compliance with IATF”) | Keep aligned; fence EV | P1 | Yes |
| EV / HV cable | Industry commercial | `/industries/ev-battery-systems` | Stantek, Kato, HV test lists | **PARTIAL** | Qualify UL/CSA; hipot stays case-study until verified | P1 | Yes |
| Aerospace USA | Industry + cert | `/industries/aerospace` | AS9100 + ITAR pages | **WEAK** for USA SERP; **do not pursue** that SERP | Keep aligned; no AS9100 certified | P2 | Yes |
| Robotics / high-flex | Industry | `/industries/robotics` | Usually a homepage tile | **PARTIAL** (URL advantage; 10M cycles unverified) | Qualify cycle-life | P2 | Yes |
| Industrial / agricultural / power-panel | Industry | Dedicated URLs | Thin competitor coverage at URL level | **PARTIAL** (IA advantage, thin unique proof) | Depth + case-study links; not new industries | P2 | Yes |
| ISO 13485 manufacturer | Trust | `/quality/certifications` | Certificate PDFs on SERP | **WEAK** evidence | Scope/entity/PDF after client | P0 | Yes |
| Cable/harness testing | Technical commercial | `/quality/testing` | Named method lists | **WEAK** (2 bullets vs case-study hipot) | Single source of truth | P0 | Yes |
| Manufacturing process | Informational + commercial | `/quality/process` | Cartoon workflows | **STRONG** relative (staged photos) | Keep; add “aligned vs certified” consistency | P2 | Yes |
| How to choose a manufacturer | Informational | Fake card → `/contact` | Real guides rank | **MISSING** | Write the guide **or** relabel the card | P1 | Yes |
| RFQ | Transactional | `/rfq` | Drawing/BOM upload + working submit | **PARTIAL** SEO / **broken** conversion | Checklist copy + backend separately | P1 / conversion | Yes for copy |
| California / Folsom manufacturer | Local | About/Contact NAP only | California plants and thin city pages | **MISSING** as a plant — correctly | **Do not create city pages** | — | Yes (confirm) |
| Bangalore manufacturer | India local | About H2 | Ryan, Trasccon | **PARTIAL** | Supporting copy only | P3 | Yes (spelling) |
| IPC/WHMA-A-620 | Trust | Not claimed | MAC QML, Kaweei, Calpak | **MISSING** — correct | **Do not add** | — | Yes (default no) |
| Hipot as a manufacturer keyword | Technical | Case studies only | Testing blogs + HV pages | **AMBIGUOUS** | Do not make a keyword; ops first | — | Yes |

---

## 9. Keyword-to-Page Ownership

Validated against U.S. SERPs. One primary topic per URL. **Market: United States.** India-local modifiers are supporting only.

| Primary topic | Owns it | Does not own it |
|---|---|---|
| OEM cable assembly manufacturer (U.S. buyer) | `/` | Cable capability page (how we build) |
| Custom cable assembly manufacturer | `/capabilities/custom-cable-assembly` | Homepage, harness page |
| Custom wire harness manufacturer | `/capabilities/wire-harness-assembly` | Homepage title, cable H3 |
| Prototype cable assembly | `/capabilities/prototype-manufacturing` | Low-volume page |
| Low-volume cable assembly manufacturer | `/capabilities/low-volume-manufacturing` | Prototype page, box-build `short` |
| Box-build assembly | `/capabilities/box-build-assembly` | Power-panel, EV charging gallery-as-definition |
| Automotive LV wire harness | `/industries/automotive` | EV page |
| EV / HV cable assembly | `/industries/ev-battery-systems` | Automotive 800V/BMS |
| Medical cable assembly + ISO 13485 (sector) | `/industries/medical-devices` | Certs page owns the **certificate**, medical owns the **application** |
| ISO 13485 / ISO 9001 as credentials | `/quality/certifications` | Do not put extra certs here |
| Cable/harness testing methods | `/quality/testing` | Case studies (program examples only) |
| Manufacturing process | `/quality/process` | Testing page |
| Aerospace (high-rel interconnect, **not** AS9100 certified) | `/industries/aerospace` | Do not target “aerospace manufacturer USA” as if ITAR |
| Robotics / high-flex | `/industries/robotics` | |
| Industrial machine interconnects | `/industries/industrial-equipment` | Box-build, power-panel |
| Agricultural / off-highway | `/industries/agricultural-equipment` | |
| Panel wiring kits | `/industries/power-panel` | Box-build |
| Company + Folsom desk + Bengaluru plant | `/about` | Capability H1s |
| Plant visuals | `/facility` | Must eventually name Bengaluru in body |
| RFQ | `/rfq` | Contact |
| Case studies listing | `/resources/case-studies` | Not per-study URLs unless approved |
| Manufacturer FAQ | `/resources/faqs` | Cloned capability FAQs |

**Do not assign** “wire harness manufacturer USA” or “cable assembly manufacturer California” as a **primary** to any current URL. Those SERPs select U.S. plants. Supporting mention on About only.

---

## 10. Page Gap Analysis

### Where VezeWire already has an advantage

- **IA:** 5 capability URLs + 8 industry URLs. U.S. plants often combine harness+cable on one page. Exporters almost always do.
- **`/quality/process`:** staged photos vs competitor cartoon workflows.
- **Galleries** on most industry/capability pages (aerospace is the weak visual).
- **ISO 13485:2016 + ISO 9001:2015 named together** — stronger than Bangalore ISO-9001-only shops (Ryan). Weaker **evidence** than MAC/Merit (no PDF).
- **Dedicated prototype and low-volume URLs** — many U.S. shops bury this in a paragraph.

### Pages competitors have that VezeWire lacks (as real URLs)

- Working RFQ that stores drawings (conversion).
- Certificate PDFs.
- Plant-scoped certification grid (Y.C.).
- Honest dual-source paragraph on the homepage (Circuit Assembly, Y.C., ETOP, Meridian).
- Real guides (“how to choose,” hipot explainer, IPC explainer).
- Per-program case-study URLs (optional).
- Named test-method list on the testing URL.

### Materially thinner than U.S.-relevant peers

| VezeWire URL | Thinner than | Why |
|---|---|---|
| `/quality/testing` | Kaweei FAQ, MAC “every unit,” Yuzhan/Aeromotive method pages | Two bullets vs named electrical tests |
| `/quality/certifications` | MAC PDF on SERP; Y.C. by-plant grid | Logos only |
| `/facility` | MAC sq ft/headcount; Trasccon 40,000 sq ft; Kaweei 70,000 | No city, no size, no equipment list |
| `/resources` and `/resources/guides` | Epec/XACT/OurPCB guides | Titles without bodies |
| Industry spec tables | Competitor cert-in-hero pages | High claim density, weak proof (Phase 4B) |
| `/capabilities/box-build-assembly` | U.S. EMS box-build pages | PCB/software unverified; swapped hub blurb |

### Differentiation opportunity (not new routes)

U.S. buyer + ISO 13485 plant + Folsom commercial desk + prototype-to-production URLs. That is the Y.C. / Circuit Assembly / ETOP **shape**. VezeWire already has the URLs; it does not have the **one-paragraph geography and cert-scope story** those sites put on the ranking page.

**Do not create pages** for California, Folsom, Bangalore, IPC, hipot, solar, defense, or “USA manufacturer” doorways.

---

## 11. Capability Gap Analysis

| Capability | U.S. buyer terms on SERPs | VezeWire today | Gap vs competitors | Action |
|---|---|---|---|---|
| Custom cable assembly | custom cable assembly, overmold, coax, build-to-print | H1 “Solutions”; H3 “Cable Harness Solutions” | U.S. pages say manufacturer; Calpak **defines** cable vs harness | Rename H3; manufacturer H1 later |
| Wire harness | custom wire harness, form-board, multi-branch, IPC/WHMA-A-620 | Dedicated URL; overview still mixes cable types | U.S. USA-SERP pages lead with IPC + U.S. plant | Own looms; mention IPC **only if true** |
| Prototype | quick-turn, NPI, first article, no/low MOQ, 48h–2 weeks | 1–50, 7 days / 1–2 weeks conflict | Asia pages shout 48h; U.S. MiniProto says 2 weeks from NY | Keep honest lead time; do not invent 48h |
| Low volume | HMLV, 1–500, pilot, no tooling amortization | 50–5,000 on page; **wrong `short` on hub** | U.S. shops have dedicated low-volume URLs — VezeWire already does | Fix `short`; fence vs prototype |
| Box-build | EMS: PCBA + enclosure + test + pack | Harness-in-enclosure + **PCB/software bullets** | USA SERP is EMS, not harness shops | Verify PCB/software; do not target EMS keywords if not an EMS house |

---

## 12. Industry Gap Analysis

| Industry | U.S. SERP wants | VezeWire strength | VezeWire risk | Pursue? |
|---|---|---|---|---|
| Medical | ISO 13485 + often made in USA | ISO 13485 already in H1 description; gallery; case study | IEC 60601-1 tested, ISO 10993, FDA as if VezeWire’s | **Yes** as ISO 13485 medical interconnect — not as U.S. plant |
| Automotive | IATF, PPAP, USCAR | Dedicated URL + gallery | “Aligned” flattening; EV overlap | **Yes** as LV custom harness — not IATF-certified |
| EV | HV cable, hipot/IR, orange, charging | Dedicated URL + case study | UL/CSA/ISO 6469 cell | **Yes** with qualified safety language |
| Aerospace | AS9100 + ITAR + Class 3 | Traceability language | Competing on USA aerospace SERP | **Support only.** Do not chase “aerospace manufacturer USA” |
| Robotics | High-flex, drag chain | Dedicated URL (competitor gap) | Unverified 10M cycles | **Yes** if specs are qualified |
| Industrial | Machine interconnects | URL + case study (not linked from the page) | No spec table; panel overlap | **Yes** — link the industrial case study |
| Agricultural | Niche | URL + IP claims | IP67/69K unverified as standard | **P2** |
| Power panel | Panel kits vs EMS box-build | URL + box-build related link | Gallery is EV charging panels | **P2** after visual/copy fence |
| Solar / defense | Appears in VezeWire hero | No routes | Hallucinated programs | **Do not pursue** unless a real program exists |

---

## 13. Quality & Testing Gap

**What U.S. SERP winners make clear**

- Which **legal entity** and **address** the certificate covers (MAC PDF: Manufactured Assemblies Corp, Vandalia OH, scope = harnesses/cables/electro-mechanical for medical).
- Workmanship standard: **IPC/WHMA-A-620** and often the **class**.
- Electrical tests by name: continuity **and** hipot; often IR and pull-force.
- “Every unit” vs sampling (MAC).
- Made in USA / no offshore **or** dual-source by plant (Y.C.).

**What VezeWire already makes clear**

- ISO 13485:2016 and ISO 9001:2015 as a **sitewide claim**.
- Standard tests on `/quality/testing`: 100% continuity; manual dimension and visual inspection. Internally consistent with process + facility equipment line.
- Lot traceability in FAQs.

**What VezeWire could eventually explain — only with verification**

- Certificate holder, registrar, number, scope, whether “design” is in scope.
- Whether hipot/IR/pull-force/crimp-force are **standard**, **program-specific**, or **not public**.
- Whether IPC/WHMA-A-620 is followed (class?). Default: **do not add**.
- Dual footprint in one sentence so U.S. buyers do not think Folsom is the plant.

Do not copy MAC’s AS9100/ITAR/IPC QML stack or Kaweei’s test list.

---

## 14. U.S. Location / Geographic Strategy

**Goal:** U.S. buyers understand Folsom = commercial/engineering and Bengaluru = ISO manufacturing. **Not** hiding India. **Not** pretending California is the factory.

| Tactic | SERP evidence | Verdict |
|---|---|---|
| `/california` or `/folsom` landing pages | California queries rank **plants**. Folsom queries rank unrelated “Folsom St” and Manteca city spam | **Do not create.** Thin and misleading |
| Stuff “USA” into every capability H1 | USA-modifier SERPs are domestic-plant SERPs | **Do not.** Brand already says VezeWire USA in the title template |
| About + Contact NAP (already have Folsom street + phone) | Sufficient for “where is the U.S. office?” | **Keep.** Add one role-split sentence (already on approval list) |
| Facility names Bengaluru | Facility is currently unlocated | **Yes, later** — supporting, not a city URL |
| Bangalore in every H1 | India SERP is a different market | **No.** Supporting on About only |
| Dual-source paragraph like Circuit Assembly / Y.C. / ETOP | Those pages rank on OEM/California commercial queries **without** claiming the Asia plant is in California | **This is the honest U.S. GEO play** |

Legal relationship VezeWire USA ↔ VezeWire Technologies Private Limited: **CLIENT VERIFICATION REQUIRED.** Do not add `subOrganization`. Do not decide it here.

---

## 15. Resource & Content Gap

U.S. informational SERPs for “how to choose a cable assembly manufacturer” are **guides**, not manufacturer homepages.

VezeWire already **named** the right article in `src/lib/resources-articles.ts`:

- “How to Choose a Cable Assembly Manufacturer: Complete Guide for OEM Procurement Managers” (`choose-cable-assembly-manufacturer`)
- “Low Volume Cable Manufacturing: When to Use Offshore vs Domestic Production” (`low-volume-offshore-vs-domestic`) — **directly relevant** to U.S. dual-source positioning
- “ISO 13485 and ISO 9001 Quality Systems…”
- “Cable Assembly Quality Standards: Testing Procedures…”

None have bodies. Cards on `/resources` use “Read Article” → `/contact` (Phase 2A/4A). `/resources/guides` is three titles.

**Future:** either publish a small number of **factual** U.S.-buyer guides (choose a partner; offshore vs U.S. plant; what we actually test) **or** relabel cards so they are not fake articles. Do not mass-generate. Do not write IPC/IATF/hipot guides that over-claim.

---

## 16. Case Study Gap

U.S. competitors that show proof use: named customer **or** named platform (MAC: F/A-18, Apache, C-130), problem, build, test, result, industry.

VezeWire `site.ts` already has three anonymized objects:

| Slug | Industry | Product | Notable claims |
|---|---|---|---|
| medical-imaging-assembly | Medical | Imaging interconnect | 100% hipot + serialized records; crimp-force monitoring |
| industrial-automation-harness | Industrial | Harness kit | UL 508A-compliant MTW; 12 SKU |
| ev-prototype-development | EV | Prototype set | Hi-Pot + continuity; 14-day turnaround |

**Gap vs U.S. peers:** not linked from matching industry pages; hipot in studies contradicts the testing page; no named customers (acceptable if real NDAs); no per-study URLs.

Do not invent customers, logos, or results. Optional later: one URL per study after approval.

---

## 17. RFQ / Commercial Gap

Y.C. prototyping page and Kaweei homepage both list: drawings, BOM, pinout/sample, quantity, date, testing requirements. U.S. plants (MAC, MiniProto) ask for specs and promise a quote window.

VezeWire `/rfq`:

- Visible: “Send drawings. Get a quote in 48 hours.” Meta/H1 also say 1–2 days. Contact FAQ/alert uses 24h. **CONFLICTING SLA** (already listed).
- Form: `ContactForm type="rfq"` — `alert()` only, no backend (Phase 4A conversion, not SEO).
- Capability FAQs: “drawings not required” vs RFQ that asks for drawings.

**SEO later:** on-page checklist of what to send (drawing, BOM, qty, target date, tests) — visible copy.  
**Conversion later:** actual submission. Separate from SEO.  
Do not modify the form in this phase.

---

## 18. Internal Linking Gap

U.S. medical winners put **ISO 13485 on the medical URL** and link to certs. Y.C. links capabilities, industries, and certs from the homepage. VezeWire industry pages link three related **capabilities** and three other **industries**. They do **not** link `/quality/certifications`, `/quality/testing`, or `/resources/case-studies` in body copy (Phase 3A).

Documented future links (visible, client approval, do not add now):

| Source | Destination | Topic |
|---|---|---|
| `/` | `/capabilities/wire-harness-assembly` | Harness as sibling, not co-H1 |
| Cable page | Harness page | Definition fence |
| Automotive | EV | HV/BMS |
| Medical | `/quality/certifications` | ISO 13485 evidence |
| Each industry | Matching case study on `/resources/case-studies` | Proof |
| Testing | RFQ | How to specify tests |
| Capability | `/quality/testing` | Methods |
| About | Facility | Plant proof |

---

## 19. Title / H1 / Content Patterns

Observed on U.S. and OEM SERPs (do not copy wording):

| Pattern | Who | VezeWire now | Future |
|---|---|---|---|
| Combined “Wire Harness & Cable Assembly Manufacturer” H1 | Kaweei, Jiatel, many exporters | Homepage title combines both; **H1 is cable-only** | Keep H1 split. Do not combine like Kaweei |
| “Manufacturer” not “Solutions” | U.S. plants, Y.C. | Cable H1 = Solutions; several industry titles = Solutions | Later H1/title swap — client approval |
| Cert in H1/hero | MAC medical, Carrio | Homepage badge ISO pair — good | Do not add IATF/AS9100 to heroes |
| Made in [City, ST] | MAC Vandalia, Merit SoCal, Lucero San Jose | Brand “USA”; plant not on Facility | Dual-footprint sentence, not a fake city H1 |
| Named tests in FAQ | Kaweei | Cloned four FAQs on every capability URL | Unique FAQs later |
| CTA: send drawing/BOM | Y.C., Kaweei, MAC | Header + `/rfq` | Keep; fix checklist/SLA |

---

## 20. SERP Features

| Feature | This research |
|---|---|
| Organic manufacturer homepages / service pages | Dominant on commercial queries |
| Roundup / “top 10” blogs (Cloom, IndustrySelect, KokoQuest) | Common on industry + USA queries — not a page type VezeWire should imitate |
| Certificate PDFs | ISO 13485 USA query included MAC’s PDF |
| Informational guides | “How to choose” cluster |
| Local pack / Maps | Not verified from this environment for Folsom |
| People Also Ask / featured snippet / video / AI Overview | **Not claimed.** Not systematically observed |

---

## 21. VezeWire U.S. Differentiation

| Claim | Class | Evidence |
|---|---|---|
| U.S.-facing OEM commercial brand (VezeWire USA, Folsom phone/address, `areaServed` US in JSON-LD) | **POTENTIAL DIFFERENTIATOR** | NAP + copy. Not a U.S. factory |
| Custom cable assemblies + wire harnesses as separate URLs | **VERIFIED DIFFERENTIATOR** (IA) | Routes exist; copy still overlaps |
| Prototype-to-production path (dedicated URLs + FAQ) | **POTENTIAL** | URLs + FAQ; lead-time numbers conflict |
| ISO 13485:2016 and ISO 9001:2015 | **VERIFIED as site claims**; **UNVERIFIED** entity/scope | Logos + repeated text; no PDF |
| ISO-certified production in Bengaluru with U.S. desk | **POTENTIAL** | Split across pages; Facility omits city |
| Process photography | **VERIFIED DIFFERENTIATOR** vs stock-only exporters | `/quality/process`, galleries |
| Named tests beyond continuity | **UNVERIFIED** as standard | Case studies only |
| IPC / IATF certified / AS9100 certified / ITAR / made in USA | **UNVERIFIED** — do not use as differentiators | |
| 10,000+ / 99.8% / 25+ countries | **UNVERIFIED** | |
| PCB assembly / software load | **UNVERIFIED** | Box-build bullets |

Honest U.S. story to own later (copy, not a new market invention): **U.S. OEM partner, ISO 13485/9001 manufacturing in Bengaluru, Folsom commercial/engineering, prototype through low-volume, build-to-print.** Same shape as Y.C. / Circuit Assembly / ETOP. Not MAC. Not Ryan.

---

## 22. Cannibalization Refinement

U.S. SERPs **confirm** Phase 3A fences. Additional refinement from USA-modifier queries:

| Conflict | SERP note | Ownership |
|---|---|---|
| Homepage vs cable | “OEM cable assembly manufacturer” is a **homepage** SERP (Y.C.). “Custom cable assembly manufacturer” is a **service** SERP | `/` = who/OEM partner. Cable URL = types/process |
| Homepage vs harness | “Wire harness manufacturer USA” is a **U.S. plant** SERP. Homepage must not use that as co-primary | Harness URL owns harness. Homepage one link |
| Harness vs cable | U.S. shops often combine; VezeWire already split — keep the split | Stop “Cable Harness” H3 |
| Automotive vs EV | Automotive USA SERPs are IATF/vehicle EDS; EV USA SERPs are HV/battery cables | Keep two URLs; fence 800V |
| Prototype vs low volume | Both are real U.S. query clusters with dedicated pages | Keep both; fix `short` |
| Box-build vs power-panel | Box-build USA SERP is EMS; power-panel is not | Do not retarget box-build as EMS |
| Quality vs testing | Testing queries want **methods**; cert queries want **ISO 13485 + PDF** | Already fenced |
| USA vs Bangalore | Completely different SERPs | USA = buyer market on all money pages. Bangalore = About/Facility supporting |
| Resources vs contact | “How to choose” is a **guide** SERP | Stop sending article CTAs to `/contact` |

Do not merge pages. Do not add city pages to “solve” Folsom or Bangalore.

---

## 23. Keyword Ownership Map

**Market: UNITED STATES**

```
OEM cable assembly manufacturer
  → /

custom cable assembly manufacturer
  overmold, coax, shielded interconnect
  → /capabilities/custom-cable-assembly
  related: /capabilities/wire-harness-assembly (definition)

custom wire harness manufacturer
  form-board, multi-branch, OEM harness
  → /capabilities/wire-harness-assembly

prototype cable assembly / prototype wire harness (secondary)
  → /capabilities/prototype-manufacturing

low volume cable assembly manufacturer
  → /capabilities/low-volume-manufacturing

box build assembly (harness-in-enclosure, not EMS unless verified)
  → /capabilities/box-build-assembly

automotive wire harness (LV)
  → /industries/automotive

EV cable assembly / EV battery interconnect
  → /industries/ev-battery-systems

medical cable assembly manufacturer
  → /industries/medical-devices
  supporting: /quality/certifications (ISO 13485)

aerospace cable assembly (not AS9100-certified USA SERP)
  → /industries/aerospace

robotics / high-flex cable
  → /industries/robotics

industrial wire harness
  → /industries/industrial-equipment

agricultural wire harness
  → /industries/agricultural-equipment

control panel / panel wiring kits
  → /industries/power-panel

ISO 13485 / ISO 9001 cable assembly manufacturer (credentials)
  → /quality/certifications

cable assembly testing / wire harness testing (methods)
  → /quality/testing

wire harness / cable assembly manufacturing process
  → /quality/process

how to choose a cable assembly manufacturer (if a real guide is written)
  → /resources/guides or a future article URL
  NOT /contact

cable assembly RFQ / wire harness RFQ
  → /rfq

VezeWire / Folsom office / Bengaluru plant (supporting, not city doorways)
  → /about , /facility , /contact

INDIA-LOCAL (not primary):
  wire harness manufacturer Bangalore
  → /about + /facility only
```

---

## 24. Priority Opportunity Matrix

Search volume: **Not measured.** Scores are qualitative.

| Opportunity | U.S. relevance | Intent | Content fit | Evidence | Competition | Effort | Overall |
|---|---|---|---|---|---|---|---|
| Homepage = OEM cable partner (not USA-plant, not harness co-primary) | HIGH | HIGH | HIGH | HIGH | HIGH | LOW | **P0** |
| Cable vs harness fences + H1/H3 | HIGH | HIGH | HIGH | HIGH | HIGH | MED | **P0** |
| Dual-footprint sentence (Folsom desk / Bengaluru plant) | HIGH | HIGH | HIGH | MED | MED | LOW | **P0** |
| Testing page as method source of truth | HIGH | HIGH | HIGH | MED (continuity strong; hipot unverified) | MED | MED | **P0** |
| ISO scope/entity (copy; no fake certs) | HIGH | HIGH | HIGH | LOW until client | HIGH | MED | **P0** |
| Swap low-volume / box-build `short` | HIGH | MED | HIGH | HIGH (page already correct) | LOW | LOW | **P0** |
| Medical page: keep ISO 13485; cut unverified extras | HIGH | HIGH | HIGH | MED | HIGH | MED | **P0** |
| Unique FAQs + RFQ checklist | HIGH | HIGH | HIGH | HIGH | MED | MED | **P1** |
| Prototype lead-time consistency | HIGH | HIGH | HIGH | MED | MED | LOW | **P1** |
| Automotive vs EV fence | HIGH | HIGH | HIGH | MED | HIGH | MED | **P1** |
| Real “how to choose” / offshore-vs-US guide | HIGH | MED | HIGH | MED | MED | HIGH | **P1** |
| Facility names Bengaluru | HIGH | MED | HIGH | HIGH (address exists) | LOW | LOW | **P1** |
| Industry → certs/testing/case-study links | HIGH | MED | HIGH | MED | LOW | LOW | **P2** |
| Robotics/industrial depth | MED | MED | MED | MED | MED | MED | **P2** |
| Aerospace USA SERP | MED | HIGH | LOW (no AS9100/ITAR) | LOW | HIGH | — | **Do not pursue as P0** |
| Folsom/CA city pages | LOW | HIGH (wrong intent) | LOW | LOW | HIGH | — | **Do not pursue** |
| IPC / IATF certified / hipot keyword pages | HIGH if true | HIGH | LOW until verified | NONE | HIGH | — | **Do not pursue** |

---

## 25. Do Not Pursue

Supported by this SERP pass:

1. **Made-in-USA or “U.S. wire harness manufacturer” as a plant claim.** USA-modifier SERPs are domestic factories. VezeWire’s plant is Bengaluru.
2. **Folsom, Sacramento, or California manufacturer landing pages.** Those SERPs expect a California factory. Folsom is a sales/engineering office. ALF’s Sacramento URL is the thin-city pattern to avoid.
3. **Bangalore/Bengaluru/India city URLs as a U.S. SEO strategy.** Different SERP, different buyer.
4. **India-first SEO** (Ryan/Trasccon/Race as the primary competitor set).
5. **AS9100 certified, ITAR, CAGE, IPC QML, IATF certified** in titles/H1s. Not verified. Required to compete on aerospace-USA and automotive-USA SERPs.
6. **Hipot / IPC / IR landing pages** or adding those nouns to testing copy before operations confirms.
7. **EMS box-build keywords** (PCBA + full system) unless PCB/software is a real offer.
8. **Solar and defense industry URLs** without a real program (hero already over-claims).
9. **Combining harness + cable into one H1** like Kaweei to chase generic exporter SERPs. VezeWire already has two URLs.
10. **48-hour prototype / no-MOQ exporter claims** copied from Kaweei/Wiringo if untrue.
11. **Mass AI articles** and fake resource cards left as “articles.”
12. **Keyword stuffing “USA”** into every title to force USA-modifier SERPs.
13. **Copying competitor certification stacks or test lists.**
14. **Aftermarket “wiring harness for [car model]”** and consumer HDMI/USB (Phase 2A; still valid).
15. **`subOrganization` / LocalBusiness factory-in-Folsom schema.**

---

## 26. Client Approval Items

New decisions from **this** phase (also added to `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`):

1. **Do not use “USA manufacturer” / “California manufacturer” / “Made in USA” in capability or industry H1s** to chase USA-modifier SERPs. Those results are U.S. plants.
2. **Do not create Folsom or California city pages.** About + Contact NAP is the U.S. local signal; Facility + About carry Bengaluru.
3. **Position against dual-source peers (Y.C. Cable, Circuit Assembly, ETOP, Meridian), not against MAC/Merit made-in-USA medical/aero**, unless the client later verifies U.S. production.
4. **Do not chase “aerospace wire harness manufacturer USA”** with AS9100/ITAR language.
5. **“How to choose a cable assembly manufacturer”** is a real U.S. informational SERP. The existing resource card is a false destination — publish or relabel.

Already on the list and confirmed by SERPs: location sentence, Facility city, testing vs hipot, ISO entity/scope, IATF/AS9100 aligned-only, swapped shorts, cloned FAQs, RFQ checklist/SLA, harness vs cable fences, resource cards, no Bangalore URLs.

---

## 27. Recommended Future Implementation Order

When a later phase is allowed to implement **approved** visible changes (not now):

1. Dual-footprint sentence on Home/About/Facility (U.S. desk vs Bengaluru plant).  
2. Keyword fences: homepage vs cable vs harness; automotive vs EV; prototype vs low-volume; swap hub `short`s.  
3. Testing page = only public method list; case studies stay program examples.  
4. Medical/certs: ISO pair only, entity/scope after verification.  
5. Unique FAQs + RFQ checklist; one quote SLA.  
6. In-body links: industry → certs/testing/case study.  
7. Either write 1–3 U.S. buyer guides or relabel resource cards.  
8. Optional: case-study URLs, facility sq ft/equipment **if true**.

Do not start implementation from this document.

---

## 28. Final Conclusions

1. **The U.S. SERP with “USA” in the query is a domestic-plant SERP.** VezeWire should not try to win it by sounding like MAC or Merit.  
2. **The U.S. SERP without “USA” (OEM / custom manufacturer) is the winnable commercial set**, shared with dual-source firms (Y.C. Cable, Circuit Assembly, Meridian, ETOP) and Asia exporters (Kaweei, Jiatel).  
3. **VezeWire’s IA is ahead of most of those competitors.** Five capabilities and eight industries already exist. The gap is **facts on the ranking URL**: geography, cert scope, tests, RFQ inputs — not missing routes.  
4. **Closest honest analogue is Y.C. Cable / Circuit Assembly / ETOP:** U.S. commercial face, overseas manufacturing, ISO 13485, prototype-to-production.  
5. **India competitors are manufacturing-context only.** Do not rebuild the keyword map around Bangalore.  
6. **Do not create city pages.** Do not add unverified IPC/IATF/AS9100/hipot. Do not hide Bengaluru.

---

*End of Phase 4C. Research only. Zero website changes.*
