# VEZEWIRE Phase 4A — Technical SEO Audit

**Date:** 17 August 2026  
**Branch inspected:** `seo-phase-1`  
**Phase 1 commit:** `6dbefcbb288a0b2268aab9f705c1578fc6f38c87`  
**Phase 2B commit:** `495c021dd109145ba09c7cfaa56217f52c1e5d70`  
**Production domain (intended):** `https://vezewire.us/`  
**Type:** Audit only. **No website, metadata, schema, config, or UI was changed.**

This document does not re-run Phase 2A/3A commercial copy strategy except where it is also a technical/crawl issue.

---

## 0. How this audit was done

**Local (source of truth for implementation):** Next.js 15.5 App Router (`package.json` / build output previously showed 15.5.20), `src/app/**`, `src/lib/seo.ts`, `src/lib/jsonld.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/layout.tsx`, `next.config.ts` (empty object), no `middleware.ts`, no `vercel.json`, no `not-found.tsx`.

**Production (partial):** A browser-like fetch of `https://vezewire.us/` returned the current homepage H1 and sections, so the marketing site is live on that host. Fetch of `https://vezewire.us/robots.txt` and `https://vezewire.us/sitemap.xml` returned **404** via the same fetch tool. `curl` from this environment received **403 Forbidden** (plain text, length ~89 bytes) for `https://vezewire.us/`, `http://vezewire.us/`, `https://www.vezewire.us/`, `https://vezewireus.vercel.app/`, and `https://vezewire.com/`. That is consistent with a bot/WAF block, not with a measured redirect chain.

**Therefore:** HTTP→HTTPS, www, `.com`, Vercel-alias, trailing-slash, and live robots/sitemap **could not be fully verified from the available environment.** Local code behavior is reported as facts. Production HTTP behavior is **NOT VERIFIED** except that the homepage HTML is served on `https://vezewire.us/`.

---

## 1. Architecture (current, correct unless noted)

| Item | State |
|---|---|
| Framework | Next.js App Router, React 19 |
| Rendering | Public pages are **static** (`○` / `●` SSG). `generateStaticParams` on `[slug]` routes. No `dynamic = 'force-dynamic'` found |
| `trailingSlash` | Not set → Next default **no trailing slash** except `/` |
| Redirects | None in `next.config.ts`. None in repo (Phase 1/2B rule) |
| Middleware | None |
| Analytics / GTM | None (intentional, later task) |
| Fonts | `next/font/google`: Inter, Space Grotesk, JetBrains Mono — self-hosted at build time |
| Domain in code | `site.url` = `https://vezewire.us` |

**Already fixed (do not re-open as bugs):** metadataBase, per-page `alternates.canonical`, sitemap path list of 28 URLs, robots `Allow: /`, title-suffix strip, Organization JSON-LD **without** `subOrganization`, preview `noindex` when `VERCEL_ENV === "preview"`.

---

## 2. Route inventory

**28 public indexable URLs** from `publicIndexablePaths` in `src/lib/seo.ts`. All have: `pageMetadata` canonical, `PageJsonLd`, sitemap inclusion, `robots` index/follow except preview.

| URL | File | Render | Indexable (code) | Canonical (code) | Sitemap | JSON-LD | In nav/footer | Body links in | Body links out | Orphan? |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | `src/app/page.tsx` | Static | Yes | `absoluteUrl("/")` → `https://vezewire.us/` | Yes | Org+WebSite+WebPage+FAQ | Home | Many | `/rfq` `/capabilities` `/facility` `/resources/case-studies` `/resources/faqs` + showcases | No |
| `/capabilities` | `.../capabilities/page.tsx` | Static | Yes | `/capabilities` | Yes | WebPage+Breadcrumb | Yes | Footer/nav/home | 5 child slugs | No |
| `/capabilities/custom-cable-assembly` | static `page.tsx` | Static | Yes | yes | Yes | +Service | Yes | Hub, footer, industry related | 3 sibling caps + RFQ/contact CTA | No |
| `/capabilities/wire-harness-assembly` | static `page.tsx` | Static | Yes | yes | Yes | +Service | Yes | same | same | No |
| `/capabilities/prototype-manufacturing` | static `page.tsx` | Static | Yes | yes | Yes | +Service | Yes | same | same | No |
| `/capabilities/low-volume-manufacturing` | static `page.tsx` | Static | Yes | yes | Yes | +Service | Yes | same | same | No |
| `/capabilities/box-build-assembly` | static `page.tsx` | Static | Yes | yes | Yes | +Service | Yes | Hub, footer, **power-panel related** | siblings + CTA | No |
| `/industries` | `.../industries/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Yes | Nav/footer/home | 8 children | No |
| `/industries/{8 slugs}` | 8 static `page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Yes | Hub, footer, home showcase | `/rfq` + 3 related caps + 3 other industries | No |
| `/quality` | `quality/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Yes | Nav/footer | 3 quality children | No |
| `/quality/certifications` | static | Static | Yes | yes | Yes | WebPage+BC | Yes | Quality hub, nav | `/quality` | No |
| `/quality/testing` | static | Static | Yes | yes | Yes | WebPage+BC | Yes | Quality hub, process hero | `/quality` | No |
| `/quality/process` | static | Static | Yes | yes | Yes | WebPage+BC | Yes | Quality hub, nav | `/quality` `/rfq` `/quality/testing` | No |
| `/about` | `about/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Yes | Nav/footer | CTA `/rfq` `/contact` only (no in-body product links) | **No** (nav) |
| `/facility` | `facility/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Resources nav + footer | Home, footer | `/rfq` `/contact` | No |
| `/rfq` | `rfq/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Header CTA + footer | Almost every page CTA | `/contact` | No |
| `/contact` | `contact/page.tsx` | Static | Yes | yes | Yes | WebPage+BC+FAQ | Nav/footer | RFQ, FAQs, CTAs, ResourcesHub | none internal except NAP | No |
| `/resources` | `resources/page.tsx` | Static | Yes | yes | Yes | WebPage+BC | Nav/footer | Footer | ResourcesHub → **`/contact` only** | No |
| `/resources/case-studies` | static | Static | Yes | yes | Yes | WebPage+BC | Resources nav | Home | `/resources` | No |
| `/resources/guides` | static | Static | Yes | yes | Yes | WebPage+BC | Resources nav | Nav | `/resources` | No |
| `/resources/faqs` | static | Static | Yes | yes | Yes | WebPage+BC+FAQ | Resources nav | Home | `/contact` | No |

**Shadowed templates (not extra public URLs):**

| File | Behavior |
|---|---|
| `src/app/capabilities/[slug]/page.tsx` | `generateStaticParams` = all 5 slugs. **Static sibling `page.tsx` wins** for those paths. Fallback copy comes from `extracted-data.json` (different titles/overviews than the dedicated files). |
| `src/app/industries/[slug]/page.tsx` | Same pattern for 8 industries. |

**Other routes:** Next default `/_not-found` (no custom file). `/robots.txt`, `/sitemap.xml` generated from `robots.ts` / `sitemap.ts`. No `src/app/api/**`.

**No public page is sitemap-only.** Facility lives under Resources in nav (`resourcesNav`) and under Company in footer — slightly inconsistent IA, not an orphan.

---

## 3. Sitemap audit

**Local generator:** `src/app/sitemap.ts` maps `publicIndexablePaths` → `absoluteUrl(path)`.

| Check | Result |
|---|---|
| Missing public pages | None vs nav + page files |
| Extra / future URLs | None |
| Duplicates | `Set` in `publicIndexablePaths` prevents `/facility` twice (it is in `resourcesNav`) |
| Domain | `https://vezewire.us` only |
| Query params | None |
| lastmod / changefreq / priority | Omitted. **INFO** — optional |
| Homepage loc | `https://vezewire.us/` (trailing slash) |
| Other loc | no trailing slash |

**Production sitemap.xml:** WebFetch **404**. Local code would emit 28 URLs. Status: **needs verification** whether production is an older deploy, WAF, or a real missing route.

---

## 4. Robots audit

**Local `src/app/robots.ts`:**

```
User-Agent: *
Allow: /
Sitemap: https://vezewire.us/sitemap.xml
```

No Disallow of assets or public pages. No AI-crawler blocks (Phase 2B correctly left this simple).

**Preview:** `layout.tsx` `robots.index/follow = process.env.VERCEL_ENV !== "preview"`. Preview deployments should emit `noindex, nofollow`. Production and local (`VERCEL_ENV` unset) stay indexable. **Currently correct in code.**

**Gap:** Production `*.vercel.app` **production** alias (`DEPLOYMENT.md` still lists `https://vezewireus.vercel.app` as “Live URL”) is **not** noindexed by that check, because `VERCEL_ENV === "production"`. Canonicals point at `vezewire.us`, so Google *should* consolidate, but the alias remains indexable.

**Production robots.txt:** WebFetch **404**. Same verification caveat as sitemap.

---

## 5. Canonical / OpenGraph URL audit

`pageMetadata()` sets `alternates.canonical` and `openGraph.url` to `absoluteUrl(path)`.

| Path | Code canonical | Notes |
|---|---|---|
| `/` | `https://vezewire.us/` (slash) | Next.js often serializes homepage canonical **without** trailing slash in HTML (`https://vezewire.us`). Sitemap loc **has** slash. **Known Phase 1 quirk. MEDIUM consistency, not a wrong host.** |
| Other pages | `https://vezewire.us/{path}` no slash | Matches Next default `trailingSlash: false` |
| OG url | Same as `absoluteUrl` | Homepage slash vs possible HTML canonical without slash |

No canonicals point at other pages or at Vercel. No query-string canonicals. Internal `Link` hrefs are path-only (`/rfq`), which is correct.

**Do not add trailingSlash config or redirects in a later fix without an explicit decision** — that would be URL-behavior change (Phase 1 left it alone).

---

## 6. Indexability

| Environment | Code intent |
|---|---|
| Production `vezewire.us` | index, follow |
| Vercel **preview** | noindex, nofollow |
| Vercel **production** alias | index, follow + canonical to `.us` |
| Local `next dev` | index, follow (fine) |
| Default 404 | Next default; typically noindex. **Not verified in production** |

No `noindex` on `/rfq` (correct; keep indexed). No X-Robots-Tag in repo.

---

## 7. Duplicate content (technical overlap)

Already specified in Phase 3A as **content**. Technical effect: similar HTML blocks across URLs.

| A | B | Why | Risk | Future action |
|---|---|---|---|---|
| All 5 capability pages | each other | Same 4 FAQs + same 3 quality cards | High — pages look interchangeable | Unique FAQs (visible, client). **Do not** add FAQ schema until unique |
| `/` FAQ subset | `/resources/faqs` | Same `faqs` in `site.ts` | Medium — two FAQPage graphs share questions | Keep subset on home; full list on FAQs. Acceptable if titles differ |
| `/capabilities/[slug]` data | dedicated `page.tsx` | Dual sources (`extracted-data.json` vs page consts). Static file wins | Low crawl; **high authoring risk** | One source of truth later |
| Low-volume vs box-build **shorts** | swapped in JSON | See T-04 | High — wrong snippet on hub + home | **Visible fix, client approval** |
| Industry quality cards | capability quality cards | Same 100% / ISO / traceability | Medium | Leave until copy phase |
| Auto vs EV | copy overlap | 800V/BMS | Content (Phase 3A) | Not a canonical bug |
| Duplicate image files | same PNG copied into two galleries | Waste + identical alts | Performance | Deduplicate assets later |

---

## 8. Orphan pages

**None** of the 28 sitemap URLs are unreachable from Header `mainNav` or Footer.

**Weak in-body linking** (not orphans): About, testing, certifications, guides, case studies are mostly nav-only. Phase 3A §14 already lists visible links. **CLIENT APPROVAL** to add body links.

**Homepage showcase:** `CapabilitiesShowcase` exposes **one** `<Link href={/capabilities/${current.slug}}>` at a time; other capabilities are `<button role="tab">`, not links. Crawlers still get all five URLs from footer, hub, and (on first paint) the first slide plus `/capabilities`. **LOW** crawl risk, **not** an orphan.

---

## 9. Internal link / broken link audit

**Broken internal paths:** None found. Every `href="/..."` in `src/` matches an existing `page.tsx` or `public` asset.

**Not 404s, but false destinations:**

| Source | href | What it looks like | Reality |
|---|---|---|---|
| `ResourcesHub.tsx` | `/contact` | “Read Article” | No article route. **Already on approval list** |
| `resourceArticles[].slug` | never used as href | Would 404 if linked | Dead data, not dead links |
| `caseStudies[].slug` | never used as href | Same | Listing-only |

**External:** `maps.google` / `maps.app.goo.gl` for India facility — not verified live. Social `sameAs` URLs not fetched.

**Weak anchors:** “Request a Quote”, “Explore {name}”, “Read case study” (all three homepage cards go to the **same** listing). Technical: fine. SEO: Phase 3A.

**No redirect targets** in the app (no redirects defined).

---

## 10. HTTP / URL behavior (production)

| Check | Result |
|---|---|
| Homepage HTTPS HTML | Served (WebFetch) |
| HTTP → HTTPS | **Could not verify** (curl 403) |
| www ↔ non-www | **Could not verify** |
| `vezewire.com` | **Could not verify** (curl 403). Do not add redirects without approval |
| `vezewireus.vercel.app` | Documented as live in `DEPLOYMENT.md`. **Could not verify** headers. Indexable if production env |
| Trailing slash | **Could not verify** live 308/301 |
| Unknown routes | Default Next 404. **Could not verify** status code live |

**Do not implement redirects in this program until measured.**

---

## 11. 404 / error pages

| Item | State |
|---|---|
| `src/app/not-found.tsx` | **Missing** |
| `error.tsx` / `global-error.tsx` | **Missing** |
| Default Next 404 | Generic “This page could not be found” |
| Indexability of 404 | Next default is typically noindex — **not verified live** |
| Soft 404 | Resources “articles” that are actually contact — **yes, UX soft-404** (content) |

**Future:** custom `not-found.tsx` with links to Home, Capabilities, RFQ. That is **visible UI** → client approval. HTTP 404 itself is technical and should stay 404.

---

## 12. Rendering / JavaScript

Commercial copy on detail pages is in **Server Components** (`page.tsx`). JSON-LD is a server `<script type="application/ld+json">`. Google gets H1, FAQs, and schema in HTML.

**Client components** (`"use client"`): Header, NavDropdown, Reveal, ContactForm, FacilityVideo, ResourcesHub, CapabilitiesShowcase, IndustriesShowcase, ManufacturingImageSlider.

| Component | SEO risk |
|---|---|
| Header | Client, but SSR still emits desktop `<nav>` links (`hidden lg:flex`). Mobile drawer is `mobileOpen &&` — extra links not in first HTML; **duplicates desktop nav**, so crawl is OK |
| Reveal | Content is in HTML; CSS may start `idle`/`hidden`. **LOW** — not JS-only text |
| CapabilitiesShowcase / IndustriesShowcase | First slide + tab labels in HTML; autoplay changes client-side. Hub pages also list all cards as real links |
| ResourcesHub | Article titles/excerpts in HTML; filters are client. Links all `/contact` |
| ContactForm | Form only; no indexable claims |
| FacilityVideo | Decorative/trust; not the only location copy |
| ManufacturingImageSlider | Alts in HTML for active slide; thumbs `alt=""` (decorative) |

**No commercial H1 depends on client-only fetch.** Status: rendering **GOOD** with the showcase caveat.

---

## 13. Semantic HTML

| Check | State |
|---|---|
| `html lang="en"` | Yes |
| `header` / `nav aria-label="Main"` / `main` / `footer` | Yes (`layout.tsx`) |
| One H1 per page | Yes (PageHero / CapabilityServiceHero / homepage) |
| SectionHeader → `h2` | Yes |
| FAQ `details`/`summary` | Home + resources/faqs |
| Nested H2 “Other capabilities” after H2 FAQs | Normal |
| Buttons vs links | Showcase tabs are buttons (correct for tabs, worse for crawl of those controls) |
| `<address>` | About locations |

No heading-level skip that blocks understanding. Visible H1 wording is Phase 3A, not this audit.

---

## 14. Mobile / responsive (code)

| Check | State |
|---|---|
| Viewport | `export const viewport = { themeColor }` in layout. Next 15 still applies default `width=device-width` unless fully overridden — **treat as OK / monitor** |
| `overflow-x-clip` on `html`/`body` | Intentional; reduces horizontal scroll |
| Mobile nav | Hamburger; links exist after open |
| Content hidden | Showcase: `sm:hidden` short vs `hidden sm:block` overview — **same topic, shorter on phone**, not a cloaking issue |
| Tap targets | Header RFQ and hamburger look adequate; not measured |

No desktop-only commercial paragraph that is absent from mobile HTML except the shorter showcase blurb.

---

## 15. Performance / Core Web Vitals (code risks, not field data)

**No Lighthouse/CWV numbers were collected. Do not treat the following as measured scores.**

| Risk | Evidence | Likely impact | Future fix |
|---|---|---|---|
| Huge PNGs in sliders | Many gallery files **3–4.6 MB** (e.g. `industrial-gallery/03-communication-harness.png` 4.6 MB). `public/assets` **~135 MB** | LCP, INP on capability/industry pages | Compress / WebP-AVIF via `next/image` still downloads large sources if dimensions huge; resize masters |
| Duplicate binaries | Same charging-panel / harness PNGs copied into two folders | Cache waste | Deduplicate |
| Facility video | `facility-masks.mp4` **6.4 MB**, `preload="auto"`, `autoPlay` loop on home **and** facility | LCP/bandwidth, especially mobile | `preload="metadata"` or poster + click-to-play. **Visible if UI changes** |
| Three font families | Inter + Space Grotesk + JetBrains Mono | CSS/font cost | Later; don’t swap in SEO phase |
| Header client JS | Whole nav is a client island | Small INP cost | Optional split |
| Logo `<img>` not `next/image` | `Logo.tsx` | Minor LCP | Optional |
| No third-party ads/analytics | None | Good for INP | Keep until GTM is a planned task |

Hero JPG is **134 KB** — reasonable. OG image uses that file.

---

## 16. Image SEO

| Check | State |
|---|---|
| Missing alt on meaningful photos | Not found on `next/image` photos |
| Decorative | Slider thumbs `alt=""` — OK |
| Logo | `alt="VezeWire USA"` |
| Hero / OG | Harness photo while H1 is cable assembly — **content/positioning**, already Phase 3A |
| Filenames | Mix of descriptive (`wf-testing.jpg`) and hashed (`hero-harness-Ced01Pw6.jpg`) |
| `next/image` | Used for photos; logo is raw `<img>` |

Do not keyword-stuff alts. No alt rewrite in this phase.

---

## 17. Fonts / third-party

- Google fonts via `next/font` → self-hosted. **No runtime fonts.googleapis.com** expected.
- No GA/GTM/Hotjar.
- No YouTube/Vimeo; local MP4.
- Maps: `maps.app.goo.gl` outbound from About/Contact/Footer.
- Social: LinkedIn company is **VezeWire Technologies Private Limited**, not “VezeWire USA”.

---

## 18. Structured data audit (Phase 2B — do not change)

| Type | Where | Verdict |
|---|---|---|
| Organization | Layout, every page | VezeWire USA, Folsom, US phone/email, logo SVG, `sameAs`. **No `subOrganization`.** Confirmed in `organizationNode()`. |
| WebSite | Layout | `https://vezewire.us/` with slash; no SearchAction. Correct |
| WebPage | Every page | `@id` `#webpage`, `isPartOf` website, `about` org |
| BreadcrumbList | All except home | Labels from nav. `/facility` = Home → Manufacturing Facility |
| Service | 5 capability URLs only | Names = `capabilityNav` labels |
| FAQPage | `/`, `/contact`, `/resources/faqs` only | Matches visible FAQs. Capability FAQs **not** in schema (correct) |

**Inconsistencies (non-claim):**

- Organization `url` = `https://vezewire.us` (no slash); WebSite `url` has slash; homepage WebPage `url` has slash.
- Logo is SVG; Google org logo guidelines prefer raster. **LOW**.
- `sameAs` LinkedIn names a different legal entity than Organization `name`. **CLIENT VERIFICATION**, not a schema bug to “fix” by inventing a relationship.
- Duplicate FAQPage questions on `/` and `/resources/faqs`. **MEDIUM**, acceptable pattern.

No Review, AggregateRating, LocalBusiness, Product, SearchAction, or India `subOrganization`. **Do not re-add subOrganization.**

---

## 19. Entity consistency

| Surface | Name used |
|---|---|
| JSON-LD Organization | VezeWire USA |
| Title template | `\| VezeWire USA` |
| Logo alt / OG siteName | VezeWire USA |
| Email | `mp@vezewire.com` (**.com** mailbox, **.us** site) |
| LinkedIn | `/company/vezewire-technologies-private-limited/` |
| About / Contact / Footer | “VezeWire Technologies Private Limited” + Bengaluru |
| Footer blurb | “renewable energy… defense” vs industry IA |

**CLIENT VERIFICATION REQUIRED** for USA vs Pvt Ltd (already on the approval list). Do not resolve in schema.

---

## 20. NAP audit

| Field | `site.ts` | Header | Footer | About | Contact | Schema |
|---|---|---|---|---|---|---|
| US phone | `+1 (279) 278-4126` | Yes | Yes | Yes | Yes | Yes |
| Email | `mp@vezewire.com` | No | Yes | — | Yes | Yes |
| Folsom | street/city/CA/95630 | No | Yes | Yes | Yes | Yes |
| Bengaluru address | Yes | No | Yes | Yes | Yes | **No** (intentional) |
| India phones | two numbers | No | **No** | Yes | Yes | No |

Inconsistency: India phones on About/Contact only, not footer. **LOW** NAP; not a crawl failure. Changing footer is **visible**.

---

## 21. HTTPS / mixed content

All `site.url` and `absoluteUrl` are `https://vezewire.us`. No `http://` resource URLs except SVG `xmlns`. Maps and social are https. **GOOD** in code. Live certificate/HSTS **not verified** here.

`DEPLOYMENT.md` still advertises `vezewireus.vercel.app` as live — documentation drift vs `site.url`.

---

## 22. URL architecture

Hierarchy is clean (`/capabilities/{service}`, `/industries/{sector}`, `/quality/{topic}`). Slugs match files. Dual `[slug]` + static files are redundant engineering, not duplicate URLs. Do not rename. Do not add city pages.

---

## 23. Open Graph / Twitter

`pageMetadata` sets `og:url`, `og:site_name`, `og:locale`, `og:type=website`, shared `og:image` (1920×1080 harness JPG). It does **not** set `openGraph.title` / `description` explicitly; Next falls back to page `title` / `description`. **Monitor** that child pages do not inherit the homepage OG title from layout merge. Twitter: `summary_large_image` + image; title fallback same.

Layout OG title is the default homepage title — correct for `/`.

---

## 24. Crawl discovery

Crawler paths: Header (SSR) → Footer → sitemap (if live) → hub grids. Home showcase is a weak extra. No page requires a secret URL. Guides/testing/certs are nav-discoverable.

---

## 25. Accessibility overlap (SEO-relevant only)

- Main nav `aria-label="Main"`.
- Mobile menu `aria-expanded`.
- Video `aria-label`.
- Reveal CSS-hiding is not `display:none` on first paint for `idle` (no class) — OK.
- Decorative slider thumbs empty alt.

No accessibility redesign.

---

## 26. Findings register

Severity: CRITICAL / HIGH / MEDIUM / LOW / INFO  
“FIX NOW” = highest priority **when implementation is allowed**, not an instruction to edit the site now.

### T-01 — Production robots.txt / sitemap.xml not confirmed

- **Severity:** HIGH (CRITICAL if 404 is real for Googlebot)
- **Type:** TECHNICAL
- **Status:** MONITOR / verify then FIX NOW
- **Current:** Local generators exist. WebFetch 404 on `/robots.txt` and `/sitemap.xml`. Curl 403 WAF.
- **Why:** Without a live sitemap, discovery relies on links only.
- **Fix:** Fetch as Google / Search Console; if 404, redeploy Phase 1+ or fix hosting. If WAF blocks Googlebot, that is CRITICAL.
- **Visible?** No
- **Client approval?** No (hosting/ops)

### T-02 — Dual production hosts

- **Severity:** HIGH
- **Type:** TECHNICAL
- **Status:** FIX LATER
- **Current:** Code canonicals = `vezewire.us`. `DEPLOYMENT.md` = `vezewireus.vercel.app`. Preview noindex does not cover production alias.
- **Why:** Duplicate hosts.
- **Fix:** Use `.us` only; optional `X-Robots-Tag` on `*.vercel.app` **or** Search Console. **No redirects unless approved.**
- **Visible?** No (headers) / Yes if users are sent to a different host
- **Client approval?** Redirects yes; header noindex on alias no

### T-03 — Homepage canonical slash vs sitemap slash

- **Severity:** MEDIUM
- **Type:** TECHNICAL
- **Status:** MONITOR / FIX LATER
- **Current:** `absoluteUrl("/")` has slash; Next HTML canonical often strips it.
- **Why:** Minor duplicate-URL signal.
- **Fix:** Pick one representation; **do not** add trailingSlash redirects casually.
- **Visible?** No
- **Client approval?** No

### T-04 — Low-volume and box-build `short` text swapped

- **Severity:** HIGH
- **Type:** CONTENT / VISIBLE
- **Status:** CLIENT APPROVAL then FIX NOW
- **Evidence:** `src/lib/extracted-data.json` `low-volume-manufacturing.short` = “Complete box build solutions…”. `box-build-assembly.short` = “Prototype and low-volume cable assembly…”. Used on `/capabilities` cards and homepage `CapabilitiesShowcase` (confirmed in live homepage fetch).
- **Why:** Wrong snippet next to the wrong service; confuses crawlers and buyers.
- **Fix:** Swap (or rewrite) the two `short` strings to match the dedicated page overviews.
- **Visible?** Yes
- **Client approval?** Yes (added below)

### T-05 — Dual content sources for the same URL

- **Severity:** MEDIUM
- **Type:** TECHNICAL
- **Status:** FIX LATER
- **Current:** Dedicated `page.tsx` plus `[slug]` + `extracted-data.json`. Specs disagree (e.g. cable gauge `14–30 AWG` on static page vs `30 AWG – 4/0` in JSON).
- **Why:** Future edits can silently target the unused file.
- **Fix:** Delete unused `[slug]` pages **or** drive static pages from one data file.
- **Visible?** Only if the winning page’s copy changes
- **Client approval?** If visible copy changes

### T-06 — No custom 404

- **Severity:** MEDIUM
- **Type:** TECHNICAL / VISIBLE
- **Status:** CLIENT APPROVAL
- **Fix:** `not-found.tsx` with useful links; keep HTTP 404.
- **Visible?** Yes

### T-07 — “Read Article” → `/contact`

- **Severity:** HIGH
- **Type:** CONTENT / CONVERSION
- **Status:** CLIENT APPROVAL (already listed)
- **Technical:** Not a 404; soft-404 / misleading crawl of `/contact`.

### T-08 — Cloned capability FAQs (no FAQ schema — correct)

- **Severity:** HIGH (content) / INFO (schema)
- **Type:** CONTENT
- **Status:** CLIENT APPROVAL (already listed)
- **Schema:** Correctly omitted. Do not add FAQPage until unique.

### T-09 — In-body internal linking thin

- **Severity:** MEDIUM
- **Type:** VISIBLE
- **Status:** CLIENT APPROVAL (Phase 3A §14)
- **Technical:** Pages are not orphans.

### T-10 — Large PNG galleries + 6.4 MB autoplay video

- **Severity:** HIGH
- **Type:** PERFORMANCE
- **Status:** FIX LATER
- **Visible?** Video UX change yes; compression no
- **Client approval?** If autoplay/poster UI changes

### T-11 — JSON-LD URL slash mismatch (org vs website)

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** FIX LATER
- **Do not** add India subOrganization.

### T-12 — Organization logo SVG

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** FIX LATER
- **Fix:** Point `logo` at a PNG (e.g. apple-touch-icon) if Google ignores SVG.

### T-13 — LinkedIn `sameAs` vs Organization name

- **Severity:** MEDIUM
- **Type:** CLIENT VERIFICATION
- **Status:** CLIENT APPROVAL (entity relationship already listed)
- **Do not** invent parent/subsidiary in JSON-LD.

### T-14 — India phones missing from footer

- **Severity:** LOW
- **Type:** VISIBLE / NAP
- **Status:** CLIENT APPROVAL if changed
- **Not** a crawl blocker.

### T-15 — `pageMetadata` OG title/description implicit

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** MONITOR
- **Fix:** Set `openGraph.title` / `description` explicitly when metadata is allowed.

### T-16 — Twitter metadata incomplete

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** FIX LATER
- Same as T-15.

### T-17 — Homepage showcase tabs are not links

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** FIX LATER
- Footer/hub cover crawl. Making chips `<Link>` is a small UI change → treat as visible.

### T-18 — Facility video `preload="auto"`

- **Severity:** MEDIUM
- **Type:** PERFORMANCE
- **Status:** FIX LATER
- **Visible?** Behavior yes if autoplay removed

### T-19 — No `lastmod` in sitemap

- **Severity:** INFO
- **Type:** TECHNICAL
- **Status:** NO ACTION unless CI can supply real dates (do not fake dates)

### T-20 — Empty `next.config.ts` (no redirects, no trailingSlash)

- **Severity:** INFO
- **Type:** TECHNICAL
- **Status:** NO ACTION until T-01/T-02/T-03 are measured
- Matches Phase 1 “do not create redirects.”

### T-21 — WAF 403 for some clients

- **Severity:** INFO until Googlebot is tested
- **Type:** TECHNICAL
- **Status:** MONITOR
- If Googlebot is blocked: CRITICAL ops fix.

### T-22 — Email on `.com`, site on `.us`

- **Severity:** INFO
- **Type:** ENTITY
- **Status:** NO ACTION (accurate if mailbox is `.com`)

### T-23 — Default Next 404 / no `error.tsx`

- **Severity:** LOW
- **Type:** TECHNICAL
- **Status:** FIX LATER with T-06

### T-24 — Duplicate FAQPage on `/` and `/resources/faqs`

- **Severity:** LOW–MEDIUM
- **Type:** TECHNICAL
- **Status:** NO ACTION until FAQs diverge
- Intentional subset.

### T-25 — Reveal animation client JS

- **Severity:** INFO
- **Type:** PERFORMANCE / RENDERING
- **Status:** NO ACTION
- Text remains in HTML.

---

## 27. Scorecard

| Area | Rating | Note |
|---|---|---|
| Crawlability | GOOD | Full nav + footer; no middleware lock |
| Indexability | GOOD | Preview noindex in code; production alias caveat |
| Canonicalization | NEEDS ATTENTION | Homepage slash; otherwise correct host |
| Sitemap | NEEDS ATTENTION | Correct in repo; live XML not verified |
| Robots | NEEDS ATTENTION | Correct in repo; live txt not verified |
| URL architecture | GOOD | |
| Internal linking | NEEDS ATTENTION | Nav good; body thin (visible) |
| Broken links | GOOD | No 404 hrefs; false article CTA |
| Orphan pages | GOOD | None |
| Rendering | GOOD | SSR commercial HTML |
| Semantic HTML | GOOD | |
| Images | NEEDS ATTENTION | Alts OK; file weight bad |
| Performance | PROBLEM | Multi-MB PNGs + 6.4 MB autoplay video |
| Mobile | GOOD | Code-level |
| Structured data | GOOD | No illegal subOrganization |
| Entity consistency | NEEDS ATTENTION | USA vs Pvt Ltd vs LinkedIn |
| HTTPS | NOT VERIFIED live / GOOD in code | |
| OpenGraph | GOOD | Shared image; implicit titles |
| Error handling | NEEDS ATTENTION | Default 404 |

---

## 28. Recommended future implementation order (do not do now)

1. Verify Googlebot access, live `/robots.txt`, live `/sitemap.xml` (T-01, T-21).  
2. Decide production host story: `.us` vs `vercel.app` (T-02).  
3. Swap low-volume / box-build shorts after client OK (T-04).  
4. Performance pass: image compression, video preload (T-10, T-18).  
5. Custom 404 if approved (T-06).  
6. Canonical slash cleanup without new redirect loops (T-03, T-11).  
7. Visible SEO from Phase 3A (links, FAQs, H1s) — not this audit.

---

## 29. Client approval items added in this phase

See `docs/VEZEWIRE-CLIENT-APPROVAL-SEO-CHANGES.md`:

- Swapped capability `short` blurbs (low-volume vs box-build)
- Custom 404 page
- Optional: video autoplay/preload UX; showcase chips as links; footer India phones

Existing items (articles→contact, FAQs, in-body links, entity relationship) were already listed; not duplicated at length.

---

*End of Phase 4A audit. Zero `src/`, `public/`, or config files were modified.*
