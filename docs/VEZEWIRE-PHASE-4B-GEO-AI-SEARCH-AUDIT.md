# VEZEWIRE Phase 4B — GEO / AI Search Audit

**Date:** 17 August 2026  
**Branch inspected:** `seo-phase-1`  
**Phase 1 commit:** `6dbefcbb288a0b2268aab9f705c1578fc6f38c87`  
**Phase 2B commit:** `495c021dd109145ba09c7cfaa56217f52c1e5d70`  
**Production domain (intended):** `https://vezewire.us/`  
**Type:** Research / audit only. **No website, metadata, schema, copy, or UI was changed.**

Answerability was evaluated from the website’s available evidence in the local codebase. **ChatGPT, Gemini, Perplexity, Google AI Overviews, and Copilot were not queried.** Do not treat this document as measured AI-citation or ranking data. Search volume, traffic, and competitor AI visibility: **Not measured.**

Sources validated against current files (not assumed from prior docs):

- `src/lib/site.ts`, `src/lib/seo.ts`, `src/lib/jsonld.ts`, `src/lib/data.ts`, `src/lib/extracted-data.json`, `src/lib/resources-articles.ts`
- `src/app/**/page.tsx` (28 public routes + 2 shadowed `[slug]` templates)
- `src/app/layout.tsx`, `src/components/Footer.tsx`, `src/components/ContactForm.tsx`, `src/components/ServiceVisuals.tsx`
- Prior research: Phase 2A, 3A, 4A, and the client-approval checklist

---

## 1. Scope

This phase asks whether a search or answer system that reads **this website** can correctly answer who VezeWire is, what it manufactures, who it serves, where it operates, what it is certified to, and how an OEM requests a quote.

It is **not** an implementation plan for schema, hidden AI copy, or new routes.

**28 public indexable routes** were reviewed, plus:

- Sitewide chrome: header, footer, Organization/WebSite JSON-LD
- Data-only strings in `extracted-data.json` (hub cards / homepage showcase `short` fields)
- Unused legal name `site.manufacturingFacility.company`
- Case-study objects in `site.ts` (rendered on `/resources/case-studies` and homepage teasers)
- Resource article **titles** (no article bodies exist)

**Out of scope:** live AI answers, Search Console, AI Overview screenshots, schema edits, `subOrganization`, LocalBusiness, city pages.

Status labels used throughout:

| Label | Meaning |
|---|---|
| **VERIFIED** | Stated in current source and internally consistent enough to treat as a site fact |
| **NOT VERIFIED** | Stated or implied, but no certificate, method, photo, or second independent page supports it |
| **AMBIGUOUS** | Two or more readings are reasonable from the current copy |
| **MISSING** | A buyer/AI question the IA should be able to answer, but the site does not |
| **CONFLICTING** | Two pages (or page vs data file) disagree |
| **CLIENT VERIFICATION REQUIRED** | Operations/legal must decide before any future copy or schema change |

---

## 2. Current Entity Understanding

### If an AI system crawled only this website, what would it believe VezeWire USA is?

A **US-branded OEM cable-assembly and wire-harness manufacturer** named **VezeWire USA**, selling custom interconnects (and some box-build) to U.S. OEMs in medical, automotive/EV, aerospace, robotics, industrial, agricultural, and power-panel markets, with **ISO 13485:2016 and ISO 9001:2015** claimed as company certifications.

It would also believe:

- There is a **Folsom, CA** “USA Office” used for sales and engineering (`site.address`, About, Contact, homepage highlights).
- There is an **India Office / plant in Bengaluru (also spelled Bangalore on About)** with a street address in Singasandra (`site.manufacturingFacility`, About, Contact, Footer).
- Manufacturing happens “offshore” / in Bengaluru; the US side is “representation” (About “US Representation”; homepage “US representation, ISO-certified production in Bengaluru”).
- The website is `https://vezewire.us`; sales email is `mp@vezewire.com`.
- The LinkedIn `sameAs` target is **VezeWire Technologies Private Limited**, not VezeWire USA (`src/lib/jsonld.ts` → `site.social.linkedin`).
- Primary products are **custom cable assemblies** (homepage H1) **and** **wire harnesses** (title, hero paragraph, capability URL, footer).

It would **not** reliably believe:

- A parent/subsidiary relationship (JSON-LD has **no** `subOrganization`; the India legal name is **not rendered** in page HTML).
- That the plant is in Folsom (homepage labels Folsom as sales/engineering). It **might** still say “US manufacturer” because the brand is VezeWire USA and Organization address is Folsom only.
- Square footage, registrar, certificate number, IPC class, IATF/AS9100 **certification**, or a named customer list.

**Likely concise entity description an AI would generate today (not a recommended tagline):**

> VezeWire USA is an ISO 13485 and ISO 9001 certified cable assembly and wire harness manufacturer for U.S. OEMs, with a sales office in Folsom, California and production in Bengaluru, India.

That sentence is **directionally right** and **dangerously underspecified**: it treats the two ISOs as facts about “VezeWire USA,” flattens harness vs cable, and does not name which legal entity holds the certificates or owns the plant.

---

## 3. Company Identity Analysis

| Attribute | Current site evidence | Status |
|---|---|---|
| Company name (primary) | `site.name` = “VezeWire USA”. Layout title template, OG `siteName`, footer copyright, Logo `alt`/`aria-label`, Organization JSON-LD `name`. | **VERIFIED** as the public brand |
| Short name | Body copy often says “VezeWire” (About H1 intro, FAQs, CTAs). | **AMBIGUOUS** vs VezeWire USA vs India legal name |
| India legal name | `site.manufacturingFacility.company` = “VezeWire Technologies Private Limited”. **Not printed** on About, Contact, Footer, or JSON-LD. | **MISSING** on the public page; **present only in source data**. **CLIENT VERIFICATION REQUIRED** before displaying or relating in schema |
| Business type | Manufacturer of cable assemblies, wire harnesses, box-build. Process page, facility video, galleries. | **VERIFIED** as claimed manufacturing (not a catalog distributor) |
| Primary geography | U.S. OEMs (`site.description`, ContactPoint `areaServed: "US"`). | **VERIFIED** as target market |
| US presence | Folsom, CA address + US phone `+1 (279) 278-4126`. Labeled sales/engineering, not plant. | **VERIFIED** as office/NAP; **NOT** verified as a factory |
| India presence | Bengaluru street address + two India phones on About/Contact. Footer has address, **not** India phones. | **VERIFIED** as published NAP; role of “India Office” vs plant **AMBIGUOUS** (label is “India Office”, description is “production facility”) |
| Manufacturing location | Homepage: “Bengaluru / ISO-certified plant”. About: “facility in Bangalore, India”. Facility page **does not name the city**. Meta: “VezeWire USA manufacturing facility.” | **PARTIALLY** clear; facility URL is a GEO hole |
| Website domain | `https://vezewire.us` | **VERIFIED** in code |
| Email domain | `mp@vezewire.com` | **CONFLICTING** with `.us` site (not wrong; confusing to entity resolution) |
| Social | LinkedIn company URL (Pvt Ltd slug); Facebook numeric page ID; `https://www.x.com/vezewire`. In JSON-LD `sameAs` only. **Not linked in the footer.** | LinkedIn identity **CONFLICTING** with VezeWire USA name |

**Intended positioning from Phase 2A/3A:** US OEM commercial partner; cable-assembly-first homepage; harness as a sibling capability; Folsom commercial + Bengaluru ISO plant; do not create city pages; do not invent the two-company relationship.

**Gap vs that intent:** the site never states the dual footprint in **one** sentence. An AI must join homepage highlights + About H2 + footer address. Facility and Organization schema pull toward “VezeWire USA / US address.”

**Do not resolve** VezeWire USA ↔ VezeWire Technologies Private Limited here. **CLIENT VERIFICATION REQUIRED.** Do not add `subOrganization`.

---

## 4. Entity Consistency

### 4.1 Names

| Pair | Evidence | Risk | Future resolution | Client approval? |
|---|---|---|---|---|
| VezeWire USA vs VezeWire | Brand vs body shorthand | Systems may merge with other “VezeWire” entities | Use “VezeWire USA” on first mention of who/where pages | Yes if copy is rewritten |
| VezeWire USA vs VezeWire Technologies Private Limited | Legal name in `site.ts` only; LinkedIn `sameAs` uses Pvt Ltd slug | Knowledge graphs may treat LinkedIn as the canonical org and attach Folsom NAP to the India company, or vice versa | Client defines relationship; until then **do not** put the legal name in schema; optional visible “India office operated as …” **only after** legal sign-off | **CLIENT VERIFICATION REQUIRED** |
| vezewire.us vs vezewire.com email | `site.url` vs `site.email` | Two web identities | Keep if both are real; one sentence on Contact that `.com` mail is the sales inbox | Yes if explained on-page |
| Bangalore vs Bengaluru | About title/H2/meta: **Bangalore**. `site.ts`, homepage, footer city: **Bengaluru**. | Same city, two strings; weaker local matching | Pick one public spelling (Bengaluru is the official city name; Bangalore is the common search form). Mention the other once. | Yes (visible) |
| “India Office” vs “production facility” | `label` vs `description` in `site.manufacturingFacility` | AI may think the India listing is a sales office only | One label: plant vs office vs both | Yes |
| “US-Focused Manufacturing from Bangalore” (About H2) vs “US sales & engineering” (Home) | About H2 can be read as US manufacturing located in Bangalore, or US-focused customers served from Bangalore | “Made in USA” hallucination **or** “no US presence” | Replace H2 with a role-split sentence (already on the approval list as location copy) | Yes |
| Organization address = Folsom only | `jsonld.ts` `organizationNode()` | LocalBusiness-style answers may place the factory in Folsom | Do not add a second Organization. Do not add LocalBusiness until the client picks a NAP model. Visible location sentence is the GEO fix. | Schema: no. Copy: yes |

**Correction vs Phase 4A / 3A:** those docs stated the India **company name** appears on About/Contact/Footer. In current `about/page.tsx`, `contact/page.tsx`, and `Footer.tsx`, **`manufacturingFacility.company` is never rendered.** What is visible is the India **address** (and India phones on About/Contact only).

### 4.2 JSON-LD vs page vs metadata

| Channel | Name | Address | Phone | Email | Certs | Products |
|---|---|---|---|---|---|---|
| Organization JSON-LD | VezeWire USA | Folsom | US | mp@vezewire.com | In `description` string only | `knowsAbout` = five nav labels |
| Layout / OG | VezeWire USA | — | — | — | In `site.description` | Cable + harness + box-build + eight industries |
| Homepage visible | VezeWire (implied) | Bengaluru + Folsom highlights | Footer US phone | Footer | ISO pair in badge + section | H1 cable; body harness+cable; solar/defense in hero |
| About visible | VezeWire | Both offices | US + India phones | — (footer) | ISO pair | Cable + harness; no solar in About intro |
| Footer | VezeWire USA copyright | Both streets; **no India phones**; **no legal name**; **no social links** | US phone | Email | ISO 13485 + 9001 list | Footer blurb includes renewable energy, aerospace, **defense** |
| Facility | “your harnesses” | **No city** | — | — | CTA mentions certifications, no names in body | Harness-oriented intro |

---

## 5. Capability Entity Map

Hub cards and homepage `CapabilitiesShowcase` use `capabilities[].short` from `extracted-data.json`. Dedicated `page.tsx` files own the long copy. **CONFLICTING** on low-volume vs box-build shorts (Phase 4A T-02).

### Custom Cable Assembly — `/capabilities/custom-cable-assembly`

| | |
|---|---|
| **What it is (site)** | Jacketed / multi-conductor / coax / overmold / shielded interconnects built to drawing |
| **Current language** | H1 “Custom Cable Assembly Solutions.” Overview also lists “harness braiding” and H3 **“Types of Cable Harness Solutions.”** Meta lists medical, automotive, aerospace, industrial, robotics, **defense**. |
| **Related terms** | Overmold, coaxial, ribbon, potting, EMI/RFI, 14–30 AWG (page) vs JSON specs 30 AWG–4/0 (**CONFLICTING** gauge range) |
| **Industries connected** | Medical, automotive, aerospace, robotics, industrial, defense, renewable (copy). Related-capability grid is **siblings**, not industries. |
| **Evidence** | Gallery `custom-cable-gallery.ts`; process steps; ISO + continuity FAQs (cloned) |
| **Missing** | Definition vs wire harness; in-body industry links; unique FAQs |
| **AI error risk** | Treats this URL as a harness page because of “Cable Harness” H3 |

### Wire Harness Assembly — `/capabilities/wire-harness-assembly`

| | |
|---|---|
| **What it is (site)** | Multi-branch looms, form-board, bundling, lacing, taping, conduit |
| **Current language** | H1 “Wire Harness Assembly Manufacturing.” Description still sells medical, automotive, **renewable energy**, robotics, industrial. Overview on some competitor-style pages also mixes cable types (Phase 2A). JSON overview is form-board focused. |
| **Related terms** | Deutsch, Molex, TE, mil-spec (JSON specs); EV battery harnesses; aerospace & defense harness systems (solution list) |
| **Industries connected** | Automotive, medical, EV, industrial, aerospace/defense (lists). No industry URLs in body. |
| **Evidence** | `wire-harness-gallery.ts`; homepage hero **photo** is a harness while homepage **H1** is cable |
| **Missing** | Explicit “not a jacketed cable assembly” fence |
| **AI error risk** | Merges with cable page; infers renewable/defense programs as equal to the eight industry URLs |

### Prototype Manufacturing — `/capabilities/prototype-manufacturing`

| | |
|---|---|
| **What it is (site)** | Fast-turn first articles, 1–50 units, 1–2 weeks (page) / 7–14 days (JSON) / “as little as 7 days” (site FAQ) |
| **Current language** | H1 “Prototype Cable Assembly Services.” Still mentions path to production. |
| **Related terms** | NPI, R&D, first article, DFM |
| **Industries connected** | Implied via cloned FAQs only. Industry pages all link here as third related service (except power-panel). |
| **Evidence** | EV case study “14-Day Turnaround” (`site.ts`) |
| **Missing** | Unique FAQ (MOQ, what “7 days” includes); fence vs low-volume |
| **AI error risk** | Treats prototype and low-volume as the same product |

### Low Volume Manufacturing — `/capabilities/low-volume-manufacturing`

| | |
|---|---|
| **What it is (page)** | 50–5,000 units, no tooling amortization, releases, JIT |
| **What hub/homepage `short` says** | **“Complete box build solutions…”** — **CONFLICTING** / swapped with box-build |
| **Related terms** | Pilot, pre-production, blanket PO (JSON) |
| **Industries connected** | Overview mentions electronics, renewable, aerospace, defense |
| **Evidence** | Quantity band on the dedicated page is the strongest differentiator |
| **Missing** | Correct `short`; unique FAQ |
| **AI error risk** | Showcase/hub teach that low-volume **is** box-build |

### Box Build Assembly — `/capabilities/box-build-assembly`

| | |
|---|---|
| **What it is (page)** | Electromechanical integration: enclosure, harness install, pack/ship |
| **What hub/homepage `short` says** | **“Prototype and low-volume cable assembly…”** — swapped |
| **What FAQ says** (`faqs` in `site.ts`) | Enclosure stuffing, harness integration, mechanical assembly — **narrower** than the page |
| **Page extra claims** | “PCB assembly and testing”; “Software loading and configuration”; “Functional system testing” |
| **Industries connected** | Power-panel is the only industry that links box-build. Gallery is EV charging panels (`box-build-gallery.ts`) |
| **Evidence** | Photos of charging-style panels; FAQ; process steps |
| **Missing** | Confirmation of PCB/software; fence vs power-panel vs EV |
| **AI error risk** | Infers EMS/PCBA house; infers box-build = prototype service because of swapped `short` |

---

## 6. Industry Entity Map

Industry pages share a template: overview, spec table (industrial **lacks** one), challenges/solutions, applications, quality trio (ISO + continuity + traceability), three related capabilities, three other industries.

**Default related capabilities (7 of 8 industries):** Custom Cable, Wire Harness, Prototype.  
**Exception:** Power Panel → Cable, Harness, **Box Build**.

None of the industry pages link `/quality/certifications`, `/quality/testing`, or `/resources/case-studies` in body copy (Phase 3A). That weakens AI construction of “medical → ISO 13485 evidence.”

### Automotive — `/industries/automotive`

- **Stated relationship:** Custom harnesses and cable assemblies for OEMs, Tier 1, EV manufacturers.
- **Capabilities:** Cable, harness, prototype (links). Copy also covers BMS, 800V, charging.
- **Claims:** −40°C to +125°C; 12V–800V DC; vibration **per ISO 16750-3**; **IATF 16949 aligned**; challenges line “Compliance with automotive quality standards (IATF 16949)” **drops “aligned.”**
- **Certs:** Sitewide ISO pair in quality cards — not IATF certified.
- **Testing:** “Testing per automotive industry standards” (solutions) vs sitewide continuity + visual.
- **Evidence:** `automotive-gallery.ts`.
- **Ambiguity:** Automotive vs EV page ownership of HV/BMS.
- **Unsupported / unverified:** IATF as a requirement they “meet”; ISO 16750-3 as a performed test; 800V as a standard build.

### EV Battery Systems — `/industries/ev-battery-systems`

- **Stated relationship:** HV/HC cables for EV OEMs, battery makers, charging, energy storage.
- **Claims:** Up to 1000V DC; 200A–800A+; **UL, CSA, ISO 6469** as “Safety Standards”; LSZH; JSON highlights “crimp-force-monitored” and orange HV.
- **Evidence:** `ev-battery-gallery.ts`; EV prototype case study (hipot in the story, not on this page).
- **Ambiguity:** Alignment vs listing/certification for UL/CSA/ISO 6469.
- **Unsupported:** Treating UL/CSA as VezeWire product certifications.

### Medical Devices — `/industries/medical-devices`

- **Stated relationship:** Medical-grade interconnects; ISO 13485-certified manufacturing in H1 description.
- **Claims:** FDA, IEC 60601, **IEC 60601-1 tested**, ISO 10993 materials, autoclave/EtO/gamma, USP Class VI / cleanroom **in `extracted-data.json` highlights (shadowed template only)**.
- **Evidence:** ISO 13485 repeated sitewide; `medical-gallery.ts`; medical imaging case study (hipot, FDA documentation language).
- **Ambiguity:** ISO 13485 QMS vs device-standard testing vs FDA as VezeWire’s own registration.
- **Unsupported unless verified:** IEC 60601-1 tested as a general capability; ISO 10993; sterilization; cleanroom; USP Class VI.

### Aerospace — `/industries/aerospace`

- **Stated relationship:** Aerospace **and defense** cable/harness; avionics, UAV, satellite, military platforms.
- **Claims:** **AS9100 aligned**; M22759 / MIL-W-16878; testing **per MIL-STD-810**; precision crimping **per AS50881**; −65°C to +200°C.
- **Evidence:** Industry page copy. **No dedicated aerospace gallery import** in `aerospace/page.tsx` (unlike automotive/medical/EV). Visual band may still use `industry-images.ts` (“Avionics & defense harness”).
- **Ambiguity:** Aligned vs certified; defense as a served industry without `/industries/defense`.
- **Unsupported unless verified:** MIL-STD-810 as performed; AS50881 as a shop standard; space/satellite work.

### Robotics — `/industries/robotics`

- **Stated relationship:** High-flex robotic cables and harnesses.
- **Claims:** **>10 million flex cycles**; continuous flex / torsion / drag chain; bend radius 5×; oil/chemical/UV.
- **Evidence:** `robotics-gallery.ts`. Cycle-life number has **no test method** on `/quality/testing`.
- **Ambiguity:** Marketing spec vs measured capability.
- **Status:** Flex-life figure **NOT VERIFIED**.

### Industrial Equipment — `/industries/industrial-equipment`

- **Stated relationship:** Machine/automation interconnects; overview also mentions control panels.
- **Claims:** Generic harsh-environment language. **No technical-requirements card.**
- **Evidence:** `industrial-gallery.ts` (cleaning-machine harnesses per Phase 2A); industrial case study (UL 508A-compliant MTW, 12 SKU kit).
- **Ambiguity:** Industrial vs power-panel vs box-build.
- **Missing:** Specs, link to the industrial case study.

### Agricultural Equipment — `/industries/agricultural-equipment`

- **Stated relationship:** Farm/off-highway harnesses and cables.
- **Claims:** IP67 / IP69K **available**; −40°C to +105°C; UV/dust/mud.
- **Evidence:** `agricultural-gallery.ts`.
- **Status:** IP ratings **NOT VERIFIED** as a standard offering vs “available.”

### Power Panel — `/industries/power-panel`

- **Stated relationship:** MCC/PCC/control-panel wiring.
- **Claims:** MTW, TFFN, THHN; ferrules/lugs; up to 1000V AC.
- **Evidence:** Copy vs `power-panel-gallery.ts` (**60kV EV charging panels** per Phase 2A/4A) — **CONFLICTING** visual vs text.
- **Capabilities linked:** Includes box-build (**only industry that does**).

---

## 7. Capability → Industry Matrix

Relationships are marked only from **current site evidence** (explicit copy, related-service links, galleries, case studies). Commercial logic alone is not enough.

Legend: **VERIFIED** = named on both sides or a dedicated case/gallery. **IMPLIED** = listed in capability overview or industry applications without a reciprocal link. **WEAK** = one passing mention. **MISSING** = no on-page connection. **UNVERIFIED** = claimed in a way that overstates proof.

| Capability | Automotive | EV | Medical | Aerospace | Robotics | Industrial | Agricultural | Power |
|---|---|---|---|---|---|---|---|---|
| Custom Cable | IMPLIED (related link + auto copy) | IMPLIED (related + EV copy) | IMPLIED (related + medical copy) | IMPLIED | IMPLIED | IMPLIED | IMPLIED | IMPLIED (related) |
| Wire Harness | IMPLIED (related + auto copy) | IMPLIED | IMPLIED | IMPLIED (lists; no gallery file) | IMPLIED | VERIFIED (case study + related) | IMPLIED | IMPLIED |
| Prototype | IMPLIED (related on 7 industries) | VERIFIED (EV 14-day case study) | IMPLIED | IMPLIED | IMPLIED | IMPLIED | IMPLIED | MISSING (power-panel related set omits prototype) |
| Low volume | WEAK (not in relatedServices) | WEAK | WEAK | WEAK | WEAK | WEAK | WEAK | WEAK |
| Box-build | WEAK (auto/EV charging overlap in gallery) | IMPLIED (charging-panel gallery) | IMPLIED (page applications list medical sub-systems) | WEAK | WEAK | IMPLIED (control enclosures in JSON) | MISSING | IMPLIED (related link; gallery mismatch) |

**AI implication:** Repeated “cable + harness + prototype” on almost every industry page teaches a **uniform** capability graph. Low-volume and box-build look like orphans except power-panel → box-build. That is a relationship the site **constructs**, not one it **proves**.

---

## 8. Quality / Certification Analysis

### ISO 13485:2016

| | |
|---|---|
| **CURRENT CLAIM** | Certified. Homepage badge “An ISO 13485:2016 & ISO 9001:2015 Certified Company.” Certifications page + About: QMS “covering **design**, manufacturing, testing, and shipping.” Alt text: “ISO 13485:2016 Certified Company.” |
| **EVIDENCE** | Repeated copy + SVG logos at `/quality/certifications` and About. No registrar, certificate number, scope, issue date, or legal entity. |
| **STATUS** | **VERIFIED** as a **sitewide claim**. **NOT VERIFIED** as to **which entity** holds the certificate, **scope**, or whether “design” is in scope. |
| **AI MISINTERPRETATION RISK** | High. Systems will attach the cert to **VezeWire USA** and to **medical device manufacturing**, not merely cable assembly under a medical QMS. “Design” may be read as device design. |
| **CLIENT VERIFICATION REQUIRED?** | **Yes** — entity, scope, whether “design” stays. |

### ISO 9001:2015

Same pattern as 13485. **VERIFIED** as a claim; **NOT VERIFIED** entity/scope. Lower medical-hallucination risk; still attachable to the Folsom Organization node.

### IATF 16949

| | |
|---|---|
| **CURRENT CLAIM** | Automotive spec table: “IATF 16949 **aligned**.” Challenges: “Compliance with automotive quality standards (IATF 16949)” — **stronger**. Resource card title: “Meeting IATF 16949 Requirements” (`resources-articles.ts`). |
| **EVIDENCE** | Copy only. Not on certifications page. |
| **STATUS** | **NOT** certified. **CONFLICTING** strength of language. |
| **AI RISK** | **High** — “aligned” and “meeting requirements” flatten to **certified**. |
| **CLIENT VERIFICATION?** | Yes. Default: do not upgrade. Relabel resource card. |

### AS9100

Aerospace spec: “AS9100 **aligned**.” Meta: “AS9100 alignment.” Not on certifications page. **NOT** certified. **High** flatten-to-certified risk. **CLIENT VERIFICATION** for “aligned.”

### IEC 60601 / IEC 60601-1 / ISO 10993 / sterilization / FDA

Medical spec table and solutions. **NOT VERIFIED.** **High** risk of “VezeWire is IEC 60601-1 certified / FDA registered.” ISO 13485 is the only medical claim that is **internally consistent** sitewide.

### UL / CSA / ISO 6469

EV spec “Safety Standards.” Meta says “alignment.” **NOT VERIFIED** as VezeWire listings. **CLIENT VERIFICATION.**

### IPC/WHMA-A-620

**MISSING.** Not claimed. Correct. Do not add. Competitors use it (Phase 2A: Kaweei, Ryan, MAC, YC).

### MIL-STD-810 / M22759 / MIL-W-16878 / AS50881

Aerospace table/solutions. **NOT VERIFIED** as shop standards vs “we can build to customer-called specs.”

### ISO 16750-3

Automotive vibration line. **NOT VERIFIED** as a test VezeWire performs (testing page does not list vibration).

### Process page wording

`/quality/process` quality pillars: “ISO 13485:2016 and ISO 9001:2015 **aligned** controls” vs rest of site **certified**. **CONFLICTING** adjective. Minor for humans; models may treat “aligned” as weaker and get the right idea, or ignore it.

### Homepage workflow step 5

“Comprehensive validation and **certification**.” Stronger than `/quality/testing`. Already on the approval list.

---

## 9. Testing Analysis

### Canonical testing page (`/quality/testing`)

Exactly two bullets:

1. 100% continuity testing on all assemblies  
2. Manual dimension and visual inspection  

Hero: “Every assembly is tested before it ships. No exceptions.”

Facility section “Testing Equipment”: “Continuity testers and inspection scopes for manual dimension and visual inspection.” **Consistent** with the testing page.

Process stage 05: same two methods. **Consistent.**

Capability FAQs and quality cards: same two methods. **Consistent** on the “standard test” story.

### Conflicts and extras

| Claim | Where | Relation to testing page |
|---|---|---|
| 100% hipot + serialized records | Medical case study (`site.ts`) | **CONFLICTING** / extra |
| Hi-Pot + continuity on every assembly | EV prototype case study | **CONFLICTING** / extra |
| Crimp-force monitoring | Medical case study; EV JSON highlights | **MISSING** on testing page |
| “Functional testing development” | Prototype capability list | Unspecified method |
| “Functional system testing” | Box-build list | Unspecified |
| “Electrical safety testing per IEC 60601” | Medical solutions | **MISSING** on testing page |
| “Testing per automotive industry standards” | Automotive solutions | **MISSING** |
| “Per MIL-STD-810 requirements” | Aerospace spec | **MISSING** |
| “Maximum insulation resistance under extreme voltages” | Aerospace solutions | Sounds like IR testing; **not** on testing page |
| Workflow “validation and certification” | Homepage | **CONFLICTING** |
| Resource excerpt “custom validation procedures for critical applications” | `resources-articles.ts` (no body) | Unspecified |

**GEO conclusion:** An AI asked “what testing does VezeWire perform?” has a **clear two-bullet answer** on the dedicated URL and a **richer, contradictory answer** if it also reads case studies and industry spec tables. That is the highest-risk factual split on the site after geography/entity.

Do not resolve by adding hipot to the testing page until operations says it is standard, program-specific, or not public. Already **CLIENT VERIFICATION REQUIRED.**

---

## 10. Facility / Geography Analysis

**Can an AI clearly understand where the company is based and where manufacturing occurs?**

**Partially.** A careful reader of Home + About + Footer can reconstruct: Folsom = US sales/engineering; Bengaluru = ISO plant. A crawler that hits **only** `/facility` or **only** Organization JSON-LD cannot.

| URL | What it teaches |
|---|---|
| `/` | Bengaluru = ISO-certified plant; Folsom = US sales & engineering; “US representation, ISO-certified production in Bengaluru” |
| `/about` | H2 “US-Focused Manufacturing from **Bangalore**”; facility in Bangalore + US representation in Folsom; location cards with both addresses and India phones |
| `/contact` | USA Office phone + India Office phones; USA full street; India card is **city/region/country only** (no street, no company name) |
| `/facility` | Visual plant; **no city, no country, no legal entity**. Meta attributes the plant to **VezeWire USA** |
| Footer | Both streets; US phone/email only |
| JSON-LD Organization | Folsom only |

**Why it fails as a single GEO answer:**

1. No one-sentence “who/where” block reused sitewide.  
2. Facility page is the visual proof URL and omits the place name.  
3. Schema NAP is US-only.  
4. Bangalore vs Bengaluru.  
5. Brand “USA” + Organization Folsom → “US manufacturer” overread.  
6. India legal name unused in HTML, but LinkedIn `sameAs` points at Pvt Ltd.

**Do not create** `/bangalore` or `/bengaluru`. Future GEO fix is copy on About + Facility (+ optional Home sentence), not new routes.

---

## 11. GEO Query Set

Buyer questions used for §12. No live AI runs.

### Company

- What is VezeWire?
- What does VezeWire manufacture?
- Where is VezeWire located?
- Is VezeWire a manufacturer or a supplier?

### Capability

- Who manufactures custom wire harnesses for OEMs?
- Does VezeWire manufacture custom cable assemblies?
- Does VezeWire support prototype cable assemblies?
- Does VezeWire support low-volume production?
- Does VezeWire provide box-build assembly?

### Industry

- Does VezeWire manufacture automotive wire harnesses?
- Does VezeWire support EV battery systems?
- Does VezeWire manufacture medical cable assemblies?
- Does VezeWire support aerospace cable assemblies?
- Does VezeWire manufacture robotics harnesses?

### Quality

- Is VezeWire ISO 13485 certified?
- Is VezeWire ISO 9001 certified?
- What testing does VezeWire perform?
- Does VezeWire perform HIPOT testing?
- Does VezeWire follow IPC/WHMA-A-620?

### Geography

- Who manufactures wire harnesses in Bangalore?
- Is VezeWire a US wire harness manufacturer?
- Where does VezeWire manufacture cable assemblies?

### Commercial

- How do I request a VezeWire quote?
- What information does VezeWire need for an RFQ?
- Does VezeWire work with OEMs?
- Does VezeWire support prototype-to-production?

**31 queries.** Agricultural, industrial, and power-panel “does VezeWire serve X?” would score like robotics: **PARTIALLY** (page exists, thin unique proof). Not double-counted below.

---

## 12. AI Answerability Results

Answerability was evaluated from the website’s available evidence.

| # | Question | Verdict | Evidence (where) | Confidence | Missing / conflict | Future recommendation |
|---|---|---|---|---|---|---|
| 1 | What is VezeWire? | **PARTIALLY ANSWERABLE** | `site.description`; Home H1; About intro | Medium | Two-company story; USA vs India; cable vs harness co-primary | One factual paragraph on Home or About. **VISIBLE — CLIENT APPROVAL** |
| 2 | What does VezeWire manufacture? | **CLEARLY ANSWERABLE** | Description + five capability URLs + FAQs | High | Box-build PCB extras; swapped shorts | Keep three product nouns; fix shorts |
| 3 | Where is VezeWire located? | **PARTIALLY ANSWERABLE** | Home highlights; About locations; Footer | Medium | Facility omits city; schema US-only; Bangalore/Bengaluru | Location sentence on Home/About/Facility |
| 4 | Manufacturer or supplier? | **PARTIALLY ANSWERABLE** | Process, facility, “manufacturing partner” | Medium | “US representation” + “offshore” can read as trading company | One line: build-to-print manufacturer, not a distributor |
| 5 | Who manufactures custom wire harnesses for OEMs? | **PARTIALLY ANSWERABLE** | `/capabilities/wire-harness-assembly`; Home title/hero | Medium | Home H1 is cable-only; harness page mixes renewable/defense | Keep harness URL; fence vs cable |
| 6 | Custom cable assemblies? | **CLEARLY ANSWERABLE** | Home H1 + cable URL | High | “Cable Harness” H3 | Rename H3 later |
| 7 | Prototype cable assemblies? | **CLEARLY ANSWERABLE** | Prototype URL; FAQ 7 days; MOQ FAQ | High | 7 vs 1–2 weeks vs 14-day case study | Harmonize lead-time numbers |
| 8 | Low-volume production? | **PARTIALLY ANSWERABLE** | Dedicated page 50–5,000 | Medium | Hub `short` is box-build copy | Swap `short` (**CLIENT APPROVAL**, already listed) |
| 9 | Box-build? | **PARTIALLY ANSWERABLE** | URL + site FAQ | Medium | PCB/software; swapped `short`; charging-panel gallery | Verify PCB/software; fix `short` |
| 10 | Automotive wire harnesses? | **CLEARLY ANSWERABLE** as “yes they sell this” | Automotive page + related harness link + gallery | High for “yes”; low for IATF | IATF language; EV overlap | Fence auto vs EV; keep aligned-only |
| 11 | EV battery systems? | **PARTIALLY ANSWERABLE** | EV page + case study | Medium | UL/CSA/ISO 6469; hipot in case study only | Verify safety-standard wording |
| 12 | Medical cable assemblies? | **CLEARLY ANSWERABLE** as “yes” + ISO 13485 | Medical page, certs, case study | High for product; **UNVERIFIED** for IEC/10993/FDA extras | Spec table overclaim | Retract or verify extras |
| 13 | Aerospace cable assemblies? | **PARTIALLY ANSWERABLE** | Aerospace page | Medium | AS9100 aligned; MIL claims; no gallery module; defense blended | Keep aligned; verify wire/MIL claims |
| 14 | Robotics harnesses? | **PARTIALLY ANSWERABLE** | Robotics page + gallery | Medium | >10M flex cycles **NOT VERIFIED** | Qualify or remove cycle-life number |
| 15 | ISO 13485 certified? | **CLEARLY ANSWERABLE** as a **claim** | Many pages + logos | High for “site says yes”; **UNVERIFIED** entity/scope | Who holds the cert | Add scope/entity after client confirms. No schema cert node until then |
| 16 | ISO 9001 certified? | **CLEARLY ANSWERABLE** as a claim | Same | Same | Same | Same |
| 17 | What testing? | **PARTIALLY ANSWERABLE** / **CONFLICTING** | Testing page vs case studies vs industry specs | Low–medium | Hipot, IR, IEC, MIL, “certification” | Make testing page the single source of truth |
| 18 | HIPOT? | **AMBIGUOUS** | Case studies yes; testing page silent | Low | Standard vs program-specific | Client decides; do not let AI infer “always” |
| 19 | IPC/WHMA-A-620? | **NOT ANSWERABLE** | Not on the site | N/A | Competitors claim it | Default: do not add |
| 20 | Wire harnesses in Bangalore? | **PARTIALLY ANSWERABLE** | About Bangalore H2; Home Bengaluru plant | Medium | Facility page; legal entity; spelling | Name plant on Facility; keep location on About not every H1 |
| 21 | US wire harness manufacturer? | **AMBIGUOUS** | Brand USA; Folsom NAP; India plant | Low | “Made in USA” | Explicit: US commercial desk, India manufacturing. **CLIENT APPROVAL** |
| 22 | Where are cable assemblies manufactured? | **PARTIALLY ANSWERABLE** | Home/About plant language | Medium | Facility URL; schema | Same as Q3/Q20 |
| 23 | How to request a quote? | **CLEARLY ANSWERABLE** | `/rfq`, header CTA, FAQ | High | Form `alert()` only (conversion, not GEO) | Keep URL; fix backend later |
| 24 | What information for an RFQ? | **PARTIALLY ANSWERABLE** | FAQ (drawings/BOM); RFQ upload UI; capability FAQ “drawings not required” | Medium | **CONFLICTING** required docs; no on-page checklist | Visible checklist (already listed) |
| 25 | Work with OEMs? | **CLEARLY ANSWERABLE** | H1, description, About | High | — | Keep |
| 26 | Prototype-to-production? | **CLEARLY ANSWERABLE** | Site FAQ; capability FAQs; process page | High | Prototype vs low-volume overlap | Keep FAQ; fence the two URLs |
| 27 | (Entity) Who holds ISO? | **UNVERIFIED** | Certs attributed to “we” / VezeWire USA | Low | Legal entity | Client |
| 28 | (Entity) Relationship to Pvt Ltd? | **NOT ANSWERABLE** | Name not on HTML; LinkedIn only | — | — | Do not invent |
| 29 | Solar/defense programs? | **AMBIGUOUS** | Hero/footer/capability overviews | Low | No industry URLs | Keep, remove, or build pages (already listed) |
| 30 | 10,000+ / 99.8% / 25 countries? | **UNVERIFIED** | Home, About | Low | No methodology | Keep/qualify/remove (already listed) |
| 31 | RFQ SLA? | **CONFLICTING** | 24–48h vs 48h vs 1–2 days vs contact 24h alert | Low | — | One number (already listed) |

**Counts (the 31 numbered rows):**

| Verdict | Count |
|---|---|
| CLEARLY ANSWERABLE | 10 |
| PARTIALLY ANSWERABLE | 13 |
| AMBIGUOUS | 4 |
| UNVERIFIED | 2 |
| NOT ANSWERABLE | 2 |

---

## 13. AI Misinterpretation Risks

| # | Current wording / concept | Possible AI interpretation | Why it could be wrong | Future clarification | Client verification? |
|---|---|---|---|---|---|
| M1 | Brand “VezeWire USA” + Organization Folsom address | Factory in California / made in USA | Plant copy says Bengaluru; Folsom is sales/engineering | Role-split sentence; do not add US LocalBusiness as a factory | Yes (copy) |
| M2 | About H2 “US-Focused Manufacturing from Bangalore” | US manufacturing operations located in Bangalore, or no real US company | Collides with “US representation” | Rewrite H2 | Yes |
| M3 | “IATF 16949 aligned” / “Meeting IATF 16949 Requirements” | IATF certified | Certifications page does not list IATF | Keep “aligned” only or remove; relabel resource card | Yes |
| M4 | “AS9100 aligned” | AS9100 certified | Same | Keep aligned; never “certified” | Yes |
| M5 | Medical “IEC 60601-1 tested” | Shop is IEC 60601-1 certified / every medical cable is type-tested | Testing page does not list it | Retract or scope to programs | **Yes** |
| M6 | Case-study hipot | 100% hipot on all products | Testing page is continuity + visual only | Scope hipot as program-specific if true | **Yes** |
| M7 | Cable page H3 “Cable Harness Solutions” | Cable URL ranks/answers as harness manufacturer | Cannibalizes `/capabilities/wire-harness-assembly` | Rename H3 | Yes |
| M8 | Home title cable **and** harness; H1 cable only | Two primary products on `/` | Phase 2A cannibalization | Title follows H1 | Yes |
| M9 | Swapped `short` strings | Low-volume is box-build; box-build is prototype | Hub + homepage showcase | Swap strings | Yes |
| M10 | Box-build PCB + software | EMS / PCBA / firmware house | FAQ does not mention PCB/software | Confirm or remove bullets | **Yes** |
| M11 | Solar, defense, renewable in hero/footer | Dedicated programs equal to eight industry pages | No routes | Align lists to real IA | Yes |
| M12 | Automotive page owns EV/BMS/800V | Automotive = HV EV manufacturer | Separate EV URL exists | Fence | Yes |
| M13 | LinkedIn `sameAs` Pvt Ltd | VezeWire USA **is** VezeWire Technologies Private Limited | Relationship unverified | Client defines; do not add subOrganization | **Yes** |
| M14 | Stats 10,000+ / 99.8% / 25+ | Audited metrics | No source | Footnote or remove | Yes |
| M15 | ISO “covering design” | VezeWire designs medical devices | May be QMS boilerplate | Match certificate scope | **Yes** |
| M16 | Resource “Read Article” → `/contact` | Articles exist | No `/resources/[slug]` | Relabel or write articles | Yes |
| M17 | Robotics >10 million cycles | Tested flex life | No method on testing page | Qualify | Yes |
| M18 | EV UL/CSA/ISO 6469 cell | UL listed cables / CSA certified factory | Word is “alignment” in meta only | Say “built to customer-called UL/CSA specs” if true | Yes |
| M19 | “India Office” label on a plant address | Sales office only, manufacturing elsewhere (or US) | Description says production facility | Rename label | Yes |
| M20 | Facility meta “VezeWire USA manufacturing facility” | The US company owns/operates a US plant | Page never says Bengaluru | Name the city; do not assert ownership | Yes |

No hidden-text or AI-only content is recommended.

---

## 14. Evidence / Proof Audit

| Claim | Evidence now | Strength | Future evidence needed |
|---|---|---|---|
| Manufactures cable assemblies | Dedicated URL, galleries, process photos | **MEDIUM–STRONG** | Definition vs harness; AWG consistency |
| Manufactures wire harnesses | Dedicated URL, harness gallery, form-board process photos | **MEDIUM–STRONG** | Fence vs cable |
| Prototype | URL + FAQ + EV case study | **MEDIUM** | Consistent lead time |
| Low volume | Dedicated URL | **MEDIUM** page / **WEAK** hub (`short` wrong) | Fix `short` |
| Box-build | URL + FAQ + photos | **MEDIUM** for enclosure/harness; **WEAK** for PCB/software | Confirm scope |
| Serves eight industries | Eight URLs + galleries (aerospace weakest visually) | **MEDIUM** | Reciprocal links; case studies on industry pages |
| ISO 13485 / 9001 | Logos + repeated text | **MEDIUM** (claim density high, document density **NONE**) | Registrar, number, scope, legal entity, PDF |
| 100% continuity + visual/dimension | Testing, process, facility, FAQs | **STRONG** as the standard story | Keep as source of truth |
| Hipot | Two anonymized case studies | **WEAK** as a general capability | Ops: standard vs program |
| Folsom office | Street, phone, About/Contact | **MEDIUM** (NAP present; no photo/map embed) | Optional map; hours already on Contact |
| Bengaluru plant | Address in footer/About; homepage label; video | **MEDIUM** video / **WEAK** on `/facility` (no city) | City on Facility; optional equipment list |
| US OEM focus | Copy throughout | **MEDIUM** | — |
| 10,000+ / 99.8% / 25 countries | Numbers only | **NONE** | Methodology or remove |
| Named customers | None (anonymized studies) | **NONE** | Optional named logos **only if real** |
| Articles / guides | Titles only | **NONE** | Bodies or relabel |
| Social identity | JSON-LD `sameAs` | **WEAK** (LinkedIn mismatch; no footer icons) | Align profiles after legal naming |
| RFQ path | `/rfq` fields for drawings | **MEDIUM** for “how”; **NONE** for actual submission | Backend |

### Claim density vs evidence density

| Page | Claim density | Evidence density | Risk | Future |
|---|---|---|---|---|
| `/` | High (stats, solar/defense, SLA, ISO, dual location) | Medium (photos, ISO logos, FAQs) | Entity + stats + extra industries | One who/where paragraph; trim extras |
| `/quality/testing` | **Low** (honest) | Low (no photos; process page has `wf-testing.jpg`) | AI fills from case studies | Expand **only** confirmed methods; reuse test photo |
| `/quality/certifications` | Medium | Weak (SVG only) | Entity/scope hallucination | Scope block after client |
| `/quality` | Low (hub) | Low | Fine as hub | — |
| `/industries/aerospace` | High | Weak | AS9100/MIL flatten | Verify or cut spec table |
| `/industries/medical-devices` | High | Medium (ISO + gallery + case study elsewhere) | IEC/10993/FDA | Verify or cut |
| `/industries/ev-battery-systems` | High | Medium gallery | UL/CSA | Qualify |
| `/industries/automotive` | High | Medium gallery | IATF + EV overlap | Fence |
| `/capabilities/box-build-assembly` | High | Medium photos, weak for PCB | EMS overread | Verify bullets |
| `/facility` | Low copy, high visual | Visual **STRONG**, facts **WEAK** | Unlocated plant | Add Bengaluru + cert link |
| `/resources` | High implied corpus | **NONE** | Fake topical authority | Relabel |

---

## 15. Entity Relationship Graph

Only relationships the current site can support. Uncertain edges marked **UNVERIFIED**.

```
VezeWire USA
  → brand of → this website (vezewire.us)
  → manufactures → Custom Cable Assembly          [supported]
  → manufactures → Wire Harness Assembly          [supported]
  → manufactures → Prototype Cable Assembly       [supported]
  → manufactures → Low Volume Manufacturing       [supported; hub short CONFLICTING]
  → manufactures → Box Build Assembly             [supported; PCB/software UNVERIFIED]
  → serves (pages exist) → Automotive, EV, Medical, Aerospace, Robotics,
                           Industrial, Agricultural, Power Panel
  → mentions without pages → solar / renewable / defense     [UNVERIFIED as equal programs]
  → certified to → ISO 13485:2016                 [claimed; entity/scope UNVERIFIED]
  → certified to → ISO 9001:2015                  [claimed; entity/scope UNVERIFIED]
  → aligned with → IATF 16949                     [copy; NOT certified]
  → aligned with → AS9100                         [copy; NOT certified]
  → performs → 100% continuity testing            [supported]
  → performs → manual dimension & visual inspection [supported]
  → performs → hipot                              [case studies only; UNVERIFIED as standard]
  → has office → Folsom, CA                       [supported]
  → has plant → Bengaluru / Bangalore             [supported on Home/About; missing on Facility]
  → contact email → mp@vezewire.com
  → sameAs → LinkedIn Pvt Ltd URL                 [UNVERIFIED relationship]
  → related name (data only) → VezeWire Technologies Private Limited  [UNVERIFIED]

VezeWire Technologies Private Limited
  → not a JSON-LD node
  → not visible in HTML
  → LinkedIn slug only

ISO 13485 / ISO 9001
  → currently attached in prose to “we” / VezeWire USA
  → holder entity UNVERIFIED
```

Do not implement this graph in schema. Do not add `subOrganization`, `hasCredential`, Review, or LocalBusiness from this document.

---

## 16. Competitor GEO Analysis

Based on Phase 2A competitor notes (Kaweei, Y.C. Cable, Merit Cables, MAC, Ryan Technology, Trasccon, Delta Interconnect, DCX). **Competitor AI visibility: Not measured.** Additional live AI tests were **not** run.

What makes those sites easier for an answer system to cite is **not** “better SEO” as a slogan. It is **answer-shaped facts**:

| Competitor | What an AI can extract cleanly | VezeWire equivalent today |
|---|---|---|
| **Kaweei** | Named test list (continuity, IR, hipot, pull-force, etc.); combined manufacturer H1; FAQs that name methods | Two-bullet testing page; hipot hidden in case studies |
| **Y.C. Cable** | Dual-source model stated as US + Asia **by plant**; certs **by factory** | Dual footprint exists in prose but split across pages; certs not scoped to a named plant/entity |
| **Merit Cables** | “Made in Santa Ana” + ISO 13485 — one geography, one trust story | VezeWire **should not** copy made-in-USA. Counter is ISO 13485 plant + US desk — currently not one sentence |
| **MAC** | High-rel stack: ISO 13485, AS9100D, IPC Class 3, hipot, “no offshore” | VezeWire must not imitate AS9100/IPC/ITAR. MAC wins aerospace/medical **citation** on cert nouns VezeWire does not hold |
| **Ryan Technology** | Bangalore + IPC/WHMA-A-620 + hipot + continuity on a local manufacturer page | VezeWire ISO 13485 is the real differentiator vs ISO-9001-only Bangalore shops — but Bangalore is not on `/facility` and IPC is absent (correctly) |
| **Trasccon** | Plant size + named equipment (HV, IR, RF) | Facility sections are generic titles; no sq ft, no equipment list |
| **Delta Interconnect** | Long application/connector lists | VezeWire has better photography, weaker parameter lists |
| **DCX** | AS9100 + defense/aerospace identity | Aerospace page must not compete on DCX’s cert story |

**GEO takeaway:** Competitors are citable because they put **methods, place, and certificates in the same paragraph**. VezeWire already has the IA and the two real ISO names. It loses citation-readiness where facts are split (testing vs case study, plant vs facility page) or hedged (“aligned”) next to words that models flatten.

Do not copy competitor certification stacks.

---

## 17. Source Quality / Citation Readiness

**Stronger source material (specific, repeatable, internally consistent):**

- `/quality/testing` — short but honest  
- `/quality/process` — staged workflow + photos  
- `/quality/certifications` — two named ISO standards (needs scope, not more certs)  
- Capability URLs as product entities (once fences and `short` are fixed)  
- `/rfq` as the quote action  
- NAP on About/Contact/Footer (US street is complete)

**Weak as citation sources (broad claims, little proof):**

- Industry spec tables (IATF, IEC, MIL, UL, IP69K, 10M flex)  
- Homepage stats  
- `/resources` and `/resources/guides` (titles without bodies)  
- `/facility` without a place name  
- Cloned capability FAQs (four identical Qs)  
- Box-build PCB/software bullets  

**JSON-LD citation:** Organization + WebSite + WebPage + BreadcrumbList + Service (five capabilities) + FAQPage (home / contact / resources/faqs). Useful for entity typing. **Insufficient** to disambiguate India legal entity or plant location. **Correctly omits** `subOrganization`.

---

## 18. GEO Content Opportunities

All of the following are **VISIBLE CHANGE — CLIENT APPROVAL REQUIRED**. None should be implemented in this phase. None should be AI-only or hidden.

| Opportunity | Why it helps answer systems | Depends on |
|---|---|---|
| One factual who/what/where paragraph (Home or About) | Q1, Q3, Q4, Q21, Q22 | Location + legal relationship decisions |
| Unique FAQs: location, hipot-if-true, harness vs cable, prototype vs low-volume | Stops cloned Q&A; FAQPage later only if unique | Copy approval; do not add FAQ schema to cloned FAQs |
| Testing page = single source of truth | Q17–Q18 | Ops list of public tests |
| Certification scope paragraph (entity, plant, what ISO 13485 means for a cable shop) | Q15–Q16, M15 | **CLIENT VERIFICATION** of holder/scope |
| Facility first sentence names Bengaluru | Q20, Q22 | No city URL |
| Harness vs cable definition + H3 rename | Q5–Q6, M7 | Product-split approval |
| Correct low-volume / box-build `short` | Q8–Q9 | Already listed |
| RFQ checklist on `/rfq` | Q24 | Already listed |
| Industry pages link matching case study + certifications | Medical/EV/industrial citation | Link approval |
| Guides/articles as real URLs **or** honest labels | Stops fake authority | P3 articles vs relabel now |
| Bangalore **and** Bengaluru once on About | Local query variants | Spelling decision |
| Explicit “not a distributor / not made-in-USA factory” line | Q4, Q21 | Positioning |

**Do not create:** city doorways, solar/defense pages without a real program, mass AI articles, schema for unverified certs.

---

## 19. Priority Matrix

P0 = highest when a later implementation phase starts. This phase does not implement.

### P0 — factual clarity / misinformation risk / commercial value

1. One who/what/where sentence (US desk vs India plant). Visible.  
2. Testing page as canonical methods; hipot scoped. Visible + **CLIENT VERIFICATION**.  
3. IATF/AS9100/IEC/UL language stays non-certified; retract unverified spec cells. Visible.  
4. Swap low-volume / box-build `short`. Visible.  
5. Confirm or remove box-build PCB/software. **CLIENT VERIFICATION**.  
6. ISO entity/scope (copy only; **no** schema cert/subOrganization). **CLIENT VERIFICATION**.

### P1 — answerability of money queries

7. Harness vs cable fences + cable H3 rename.  
8. Unique capability FAQs.  
9. Facility names Bengaluru; About spelling.  
10. Medical page keeps ISO 13485; extras verified or removed.  
11. RFQ checklist + single SLA number.  
12. Automotive vs EV fence.

### P2 — relationship graph / citation depth

13. In-body capability ↔ industry ↔ quality links (Phase 3A list).  
14. Case studies linked from matching industries.  
15. Capabilities hub chooser copy.  
16. Process page “aligned” vs “certified” wording.

### P3 — later / optional

17. Real guide/article bodies.  
18. Per-case-study URLs.  
19. Footer social links (after LinkedIn identity decision).  
20. Named customers/logos only if real.  
21. Equipment/sq-ft on Facility only if true.  
22. Custom 404 (Phase 4A; not GEO-critical).

---

## 20. Client Approval Items

New decisions from this phase (not a dump of the whole audit) are also listed in `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`:

1. **One factual company paragraph** (who / what / where / manufacturer-not-distributor / not made-in-USA factory).  
2. **Bangalore vs Bengaluru** public spelling.  
3. **ISO 13485 “design” scope** language on certs/About.  
4. **Do not display** “VezeWire Technologies Private Limited” until the relationship is verified (it is currently in `site.ts` but **not** on the page).  
5. Unique **location / manufacturing-location FAQs** (visible).  

Already on the approval list and still GEO-critical: location sentence, facility city, hipot, IATF/AS9100/IEC, swapped shorts, PCB/software, cloned FAQs, solar/defense, stats, SLA, resource cards, RFQ checklist, harness vs cable, prototype vs low-volume.

**Schema:** no new types. No `subOrganization`. No LocalBusiness. No AI-only FAQPage.

---

## 21. Final GEO Recommendations

When implementation is allowed, in order:

1. **Make geography unambiguous in visible prose** on Home, About, and Facility — without new URLs and without a legal-entity invention.  
2. **Make testing unambiguous** — one page owns the method list; case studies must not silently upgrade it.  
3. **Keep certification claims narrow and true** — ISO 13485:2016 and ISO 9001:2015 only, with entity/scope once known. Never flatten “aligned.”  
4. **Give each money URL a distinct definition** — cable vs harness, prototype vs low-volume, box-build vs panel vs EV charging. Fix the swapped hub blurbs.  
5. **Write answerable FAQs that are unique** — then, and only then, consider FAQ schema on those URLs.  
6. **Use evidence you already have** — process photos, galleries, two ISO logos, three case studies — by linking them where the claim is made.  
7. **Leave schema as Phase 2B left it** until the client defines the India company relationship.

---

## 22. What We Should NOT Do

- Do not modify the website, schema, metadata, or copy in this phase.  
- Do not add `subOrganization`, LocalBusiness, SearchAction, Review, AggregateRating, or certification JSON-LD.  
- Do not re-add VezeWire Technologies Private Limited to schema.  
- Do not create `/bangalore`, `/bengaluru`, `/india`, `/usa`.  
- Do not create solar/defense pages, article routes, or case-study URLs without approval.  
- Do not add IPC, IATF certified, AS9100 certified, hipot-as-standard, UL listing, or customer names without operations/legal confirmation.  
- Do not convert “aligned,” “supports,” or “designed for” into “certified” or “tested to.”  
- Do not hide GEO keywords, stuff Bangalore into every H1, or publish AI-only blocks.  
- Do not claim live ChatGPT/Perplexity/AI Overview results from this audit.  
- Do not start Phase 4C from this document.

---

*End of Phase 4B. Audit only. Zero website changes.*
