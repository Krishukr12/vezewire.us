# VEZEWIRE — Client Approval Checklist for Visible SEO Changes

**Created:** 17 August 2026  
**Source:** `docs/VEZEWIRE-PHASE-2A-COMMERCIAL-SEO-PLAN.md`  
**Status:** Not implemented. These items change what a visitor sees, so they require client approval before any website edit.

Phase 2B implements only non-visible technical SEO/GEO (schema, existing metadata/canonicals). Nothing in this document has been applied to the live pages.

Each item: current state → proposed change → reason / intent / benefit → visible? → decision needed.

---

## Homepage

### H1 vs title keyword split

| | |
|---|---|
| **Current** | Title: “VezeWire USA \| Precision Cable Assembly & Wire Harness Manufacturing for OEMs”. H1: “Precision Cable Assembly Manufacturing for OEMs”. |
| **Proposed** | Keep H1 cable-assembly-first. Treat wire harness as a secondary topic with a link to `/capabilities/wire-harness-assembly`. Do not make “wire harness manufacturer” a co-primary homepage keyword. |
| **Reason** | Title and H1 currently target overlapping queries and compete with the dedicated harness page. |
| **Intent** | Commercial: OEM cable assembly manufacturer (US). |
| **Benefit** | Clearer ranking target; less cannibalization. |
| **Visible UI/content?** | Yes (title and/or H1/intro). |
| **Client decision** | Confirm homepage primary keyword is OEM cable assembly manufacturer, not wire harness manufacturer. |

### Hero mentions solar and defense

| | |
|---|---|
| **Current** | Hero paragraph lists solar energy systems and defense equipment. There are no `/industries/solar` or `/industries/defense` routes. |
| **Proposed** | Either add approved industry pages later, or change the hero list to industries that already exist. |
| **Reason** | Search/AI may infer dedicated solar/defense programs that the IA does not support. |
| **Intent** | Avoid unsupported industry targeting. |
| **Benefit** | Honest entity coverage. |
| **Visible?** | Yes. |
| **Client decision** | Keep, remove, or build those industry pages. |

### Location sentence

| | |
|---|---|
| **Current** | Folsom / Bengaluru appear in a highlight grid, not as a clear “where we operate” sentence. |
| **Proposed** | One plain sentence: US sales/engineering in Folsom, CA; ISO-certified manufacturing in Bengaluru. |
| **Reason** | GEO: “Where is VezeWire located?” |
| **Intent** | Local/commercial support, not a city landing page. |
| **Benefit** | AI/search can answer location without a new URL. |
| **Visible?** | Yes. |
| **Client decision** | Approve wording. Do not create `/bangalore` pages. |

### Homepage stats

| | |
|---|---|
| **Current** | 10,000+ units/month, 99.8% pass rate, 2–4 weeks, 25+ countries. |
| **Proposed** | Keep, footnote methodology, or remove if not defensible. |
| **Reason** | Stats have no source on-page. |
| **Visible?** | Yes. |
| **Client decision** | Keep / qualify / remove. |

---

## Capability Pages

### Wire harness vs cable assembly overlap

| | |
|---|---|
| **Current** | `/capabilities/wire-harness-assembly` overview also sells “cable assembly solutions,” coaxial, overmolded cables. Cable page H3 is “Types of Cable Harness Solutions.” |
| **Proposed** | Harness page = branched looms / form-board. Cable page = jacketed/custom interconnects. Each mentions the other once with a link. Rename the cable H3 away from “Cable Harness.” |
| **Reason** | Two money queries are mixed on both URLs. |
| **Intent** | `custom wire harness manufacturer` vs `custom cable assembly manufacturer`. |
| **Benefit** | Stops cannibalization. |
| **Visible?** | Yes (copy + heading). |
| **Client decision** | Approve the product split. Do not merge the two URLs. |

### Cloned FAQs on all five capability pages

| | |
|---|---|
| **Current** | Same four FAQs (quote info, engineering, quality, prototype+production) on every capability page. |
| **Proposed** | Page-specific FAQs (what a harness RFQ needs vs what a prototype MOQ is, etc.). |
| **Reason** | Pages are indistinguishable to search/AI. |
| **Visible?** | Yes. |
| **Client decision** | Approve new FAQ copy per page. |

### Capability ↔ industry in-body links

| | |
|---|---|
| **Current** | Capability pages link only to sibling capabilities. Industry pages link to three capabilities. Nav/footer already list everything. |
| **Proposed** | In-body links, e.g. harness → automotive/industrial/aerospace/robotics; cable → medical/EV/robotics; box-build → power-panel. |
| **Reason** | Phase 2A internal-linking plan. |
| **Visible?** | Yes (new links in page body). |
| **Client decision** | Approve link placements. Not implemented in Phase 2B. |

### Prototype vs low volume copy

| | |
|---|---|
| **Current** | Prototype overview mentions low-volume runs. Low-volume overview mentions prototype/pilot. Quantity lists already differ (1–50 vs 50–5,000). |
| **Proposed** | Prototype = NPI/iteration. Low volume = small production lots, releases, no tooling amortization. |
| **Visible?** | Yes. |
| **Client decision** | Approve role split. Do not merge pages. |

### Box-build PCB and software bullets

| | |
|---|---|
| **Current** | Capabilities list includes “PCB assembly and testing” and “Software loading and configuration.” Site FAQ box-build answer describes enclosure stuffing, harness integration, mechanical assembly. |
| **Proposed** | Confirm or remove those two bullets. Align gallery (EV charging panels) with power-panel/EV pages. |
| **Reason** | May overstate factory scope. |
| **Visible?** | Yes. |
| **Client decision** | **Required before any box-build claim change.** |

### Capabilities hub decision guide

| | |
|---|---|
| **Current** | `/capabilities` is a card grid only. |
| **Proposed** | Short “which page to choose” copy (harness vs cable vs box-build). |
| **Visible?** | Yes. |
| **Client decision** | Approve. Priority P2. |

---

## Industry Pages

### Automotive vs EV overlap

| | |
|---|---|
| **Current** | Automotive hero/apps include EV, BMS, 800V. Separate EV page exists. |
| **Proposed** | Automotive = LV vehicle electrical. EV page owns HV / charging / pack interconnects. One link between them. |
| **Visible?** | Yes. |
| **Client decision** | Approve the fence. |

### Medical spec table

| | |
|---|---|
| **Current** | “IEC 60601-1 tested”, ISO 10993 materials, sterilization compatibility, FDA. ISO 13485:2016 is the verified QMS claim sitewide. |
| **Proposed** | Keep only confirmed items. Do not treat IEC/10993/FDA as general capabilities unless operations confirms. |
| **Visible?** | Yes. |
| **Client decision** | **Verify or retract.** |

### Aerospace spec table

| | |
|---|---|
| **Current** | “AS9100 aligned”, M22759 / MIL-W-16878, testing per MIL-STD-810. Not AS9100 certified. |
| **Proposed** | Keep “aligned” if true; do not upgrade to certified. Confirm wire specs and MIL-STD-810. |
| **Visible?** | Yes. |
| **Client decision** | **Verify claims.** |

### Automotive IATF language

| | |
|---|---|
| **Current** | “IATF 16949 aligned”, not certified. |
| **Proposed** | Do not change to “certified.” Optionally clarify what aligned means. |
| **Visible?** | Yes if copy is added. |
| **Client decision** | Remain aligned-only unless a certificate exists. |

### Industry H1s (“Solutions” vs manufacturer)

| | |
|---|---|
| **Current** | Several H1s say “Solutions” rather than manufacturer queries. |
| **Proposed** | Future H1s closer to “[industry] wire harness / cable assembly manufacturer” where accurate. |
| **Visible?** | Yes. |
| **Client decision** | Approve per page. |

### Case studies not linked from matching industries

| | |
|---|---|
| **Current** | Medical/industrial/EV stories live only on `/resources/case-studies`. Homepage cards all go to that listing. |
| **Proposed** | Link the matching industry page to the listing (or later to a per-study URL). |
| **Visible?** | Yes. |
| **Client decision** | Approve links. Per-study URLs are a later page-creation decision. |

### Industrial page missing Technical Requirements card

| | |
|---|---|
| **Current** | Sibling industry pages have a spec card; industrial does not. Overview is generic; gallery is cleaning-machine harnesses. |
| **Proposed** | Add specs only if real; narrow copy to applications you actually photograph. |
| **Visible?** | Yes. |
| **Client decision** | Approve. |

### Power panel vs charging-panel gallery

| | |
|---|---|
| **Current** | Copy is MCC/PCC/control panels. Gallery is 60kV EV charging panels. |
| **Proposed** | Align copy and gallery, or send charging work to EV + box-build. |
| **Visible?** | Yes. |
| **Client decision** | Approve positioning. |

---

## Quality / Testing

### Testing page is two bullets

| | |
|---|---|
| **Current** | 100% continuity testing; manual dimension and visual inspection. |
| **Proposed** | Expand with **only confirmed** methods. Process page photo `wf-testing.jpg` could be reused. |
| **Reason** | Largest competitor content gap. |
| **Visible?** | Yes. |
| **Client decision** | What tests may be listed publicly? Hipot is in a case study, not on this page. |

### Hipot

| | |
|---|---|
| **Current** | Medical case study in `src/lib/site.ts` discusses hipot. Testing page does not. |
| **Proposed** | Do not add hipot as a universal claim until operations says it is standard, program-specific, or not public. |
| **Visible?** | Yes if added. |
| **Client decision** | **Required.** |

### IPC/WHMA-A-620

| | |
|---|---|
| **Current** | Not claimed. Competitors use it. |
| **Proposed** | Add only if you build to it (and which class). |
| **Visible?** | Yes. |
| **Client decision** | **Required. Default: do not add.** |

### Certifications page depth

| | |
|---|---|
| **Current** | ISO 13485:2016 and ISO 9001:2015 logos + short text. No registrar, number, scope, or entity name. |
| **Proposed** | Add scope and legal entity (VezeWire USA vs VezeWire Technologies Private Limited) if accurate. |
| **Visible?** | Yes. |
| **Client decision** | Wording of the two-company relationship. Also required before any JSON-LD `subOrganization` / parent-subsidiary claim. |

### Process page in-body links

| | |
|---|---|
| **Current** | Links to `/rfq` and `/quality/testing` in the hero. Little linking to capabilities. |
| **Proposed** | Add links to wire harness, cable assembly, facility. |
| **Visible?** | Yes. |
| **Client decision** | Approve. |

---

## RFQ

### On-page RFQ checklist

| | |
|---|---|
| **Current** | H1 “Send drawings. Get a quote in 48 hours.” Form only. |
| **Proposed** | Visible checklist: drawing, BOM, volume, test spec, target date. |
| **Visible?** | Yes (copy around the form, not a form redesign). |
| **Client decision** | Approve checklist copy. |

### Form does not submit to a backend

| | |
|---|---|
| **Current** | `ContactForm` `onSubmit` calls `alert(...)`. Files are not uploaded to a server. |
| **Proposed** | Real enquiry capture (email/CRM). Separate from SEO. |
| **Reason** | Ranking `/rfq` will not create leads until this works. |
| **Visible?** | Behavior change; keep UI unless a later conversion phase. |
| **Client decision** | Treat as conversion/engineering work, not SEO copy. **Do not noindex `/rfq`.** |

---

## Resources

### Article cards link to `/contact`

| | |
|---|---|
| **Current** | `ResourcesHub` “Read Article” → `/contact`. No `/resources/[slug]` routes. Guides page has three titles and no article bodies. |
| **Proposed** | Either real article URLs or change the CTA label so it does not imply an article exists. |
| **Visible?** | Yes. |
| **Client decision** | Create articles later (P3) or relabel now. |

### Case-study URLs

| | |
|---|---|
| **Current** | Three studies on one listing page (`medical-imaging-assembly`, etc. are slugs in data only). |
| **Proposed** | Optional per-study routes later. |
| **Visible?** | Yes (new pages). |
| **Client decision** | Keep listing-only vs new pages. |

---

## New Pages

Do **not** create without approval:

- `/bangalore`, `/bengaluru`, `/india`, `/usa` location pages
- Solar or defense industry pages
- Blog/article/guide bodies
- Per-case-study URLs
- Merged harness+cable or prototype+low-volume URLs

**Recommendation from research:** do not create city pages; use About + Facility for location intent.

---

## Business Claims Requiring Verification

Do not add or upgrade these in copy or schema until confirmed:

| Claim | Where it appears now | Risk |
|---|---|---|
| Hipot on every unit | Case study text only | Testing page would over-claim |
| Insulation resistance / pull-force | Not claimed | Competitor-gap temptation |
| IPC/WHMA-A-620 | Not claimed | Do not add |
| IATF 16949 **certified** | Page says **aligned** | Do not upgrade |
| AS9100 **certified** | Page says **aligned** | Do not upgrade |
| IEC 60601-1 tested | Medical spec table | Verify or retract |
| ISO 10993 materials | Medical spec table | Verify or retract |
| Sterilization compatibility | Medical spec table | Verify or retract |
| UL / CSA / ISO 6469 | EV page “alignment” | Do not treat as product listing |
| MIL-STD-810 | Aerospace spec table | Verify |
| PCB assembly / software load | Box-build bullets | Verify or remove |
| 10,000+ / 99.8% / 25+ countries | Home, About | Verify methodology |
| VezeWire USA ↔ VezeWire Technologies Private Limited relationship | Visible on About/Contact/Footer as India office/facility; **not** in JSON-LD | Do not claim parent/subsidiary (`subOrganization`) until client verifies |
| Customer names / logos | Not present (anonymized studies) | Do not invent |

---

## Metadata (titles and descriptions)

Phase 2B did **not** rewrite document titles or meta descriptions. Keyword-aligned titles from the Phase 2A map require a positioning decision (manufacturer vs solutions, harness vs cable, Bangalore in the About title, etc.).

| Page | Current title (approx.) | Proposed later (from 2A) | Visible? | Client decision |
|---|---|---|---|---|
| Home | Cable assembly **and** wire harness in the title; H1 is cable-only | Title follows H1 (cable assembly manufacturer); harness is secondary | Document title / maybe H1 | Confirm primary keyword |
| `/capabilities/wire-harness-assembly` | Wire Harness Assembly Manufacturing | custom wire harness manufacturer | Title and likely H1 | Approve |
| `/capabilities/custom-cable-assembly` | Custom Cable Assembly Solutions | custom cable assembly manufacturer | Title and likely H1 | Approve |
| `/about` | About VezeWire USA | May add Folsom / Bengaluru for location intent | Title | Approve |
| Industry pages | Several “Solutions” titles | Closer to “[industry] cable assembly / wire harness manufacturer” | Title / H1 | Approve per page |

Do not treat a metadata-only keyword swap as “invisible” when it changes how the business is named in search results.

---

## Schema / GEO items intentionally not added

| Item | Why deferred or omitted |
|---|---|
| FAQPage on the five capability URLs | Visible FAQs exist but are the same four questions on every page. Schema would multiply duplicate Q&A. Unique FAQs need copy approval first. |
| LocalBusiness | Dual footprint (Folsom sales office + Bengaluru plant). Not a single NAP local-business entity. City landing pages are also not approved. |
| Organization `subOrganization` (VezeWire USA → VezeWire Technologies Private Limited, Bengaluru address, India phones) | Legal/operating relationship is **not verified**. Removed from JSON-LD. Do not re-add until the client confirms parent/subsidiary (or other) relationship, which entity holds which address/phone, and which entity holds the ISO certificates. Visible About/Contact/Footer India details stay as they are. |
| Product / Review / AggregateRating | No product SKUs or review dataset. |
| SearchAction on WebSite | No site-search feature. |
| Certification credentials in JSON-LD (registrar, number, IATF, AS9100, IPC) | Not verified beyond ISO 13485:2016 and ISO 9001:2015 in the site description. |
| Hipot / IR / pull-force in schema | Not verified as standard tests. |
| Visible breadcrumbs UI | JSON-LD BreadcrumbList may exist; do not add an on-page trail until approved. |
| New internal links in body copy | Visible UI. Listed under Capability / Industry sections above. |
| Alt-text keyword rewrites | Accessibility copy. Only missing/wrong alts would be fixed; none were treated as SEO work. |

---

## Technical / conversion (not visible SEO copy)

| Item | Notes |
|---|---|
| RFQ/contact `alert()` submit | Documented; out of Phase 2B |
| Analytics / GTM / Search Console | Out of Phase 2B |
| `.com` ↔ `.us` redirects | Out of scope until approved |
| www redirects | Out of scope |
| Visible breadcrumbs | Do not add UI; JSON-LD breadcrumbs may exist without on-page trail |
| Title template duplication on About/Contact (“VezeWire USA \| VezeWire USA”) | Minor; changing document title is allowed in principle but is a positioning/title decision — listed here, not changed in 2B |

---

*End of client approval checklist. No visible website changes were made as part of writing this file.*
