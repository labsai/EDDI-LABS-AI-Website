# Changelog

All notable changes to the EDDI website will be documented in this file.

## [Unreleased]

### 🏠 New Homepage (11 locales)

- `HomeLanding.astro` with its copy in `src/i18n/home/en.ts` replaces the previous homepage: screenshots for Run, Limit, Approve and Record, the turn diagram, a benchmark chart (CPU time per turn, figures from `src/data/eddi-benchmark.ts`), a diagram of what connects to EDDI, configuration next to the Manager, and shorter questions. The sections "The Problem" and "The Solution" and the 14 trust and technology boxes are gone. Screenshots can be enlarged.
- All ten other languages have the new homepage. `HomeContent.astro` and 116 unused `home` texts per language are gone.
- A line under the install command names the requirement (Docker), the missing login and the current release. A note says that the screenshots show sample data.
- Text corrected against EDDI 6.7.1: the audit ledger is append-only and signed once a key is set, limits have to be set, login is off in the quick install, several instances need NATS.

### 🔎 Website Review: Corrections (11 locales)

- **Commands that did not work:** starting a conversation over REST needs two calls; plain Docker Compose needs a vault key first; the Helm and Kubernetes commands now follow the 6.7.1 docs. The OpenShift page uses Helm, because the docs do not call the Operator verified for EDDI 6.
- **Claims:** no more "immutable" audit trail, "eliminates the attack surface entirely", "exact reproduction", complete GDPR export, automatic SSRF protection, or build estimates in weeks. The pages say what is on by default and what has to be switched on. Five roles instead of three.
- **Other products:** corrected statements about CrewAI, AutoGen, n8n and the cloud platforms on the alternatives page, and removed the comparison table from `llms-full.txt`.
- The performance page shows the measured result and no longer argues with CPU-bound work.
- Shorter search titles and complete sentences in descriptions.
- **Second review:** quotas have to be switched on and need model prices; code can still run outside EDDI (Gemini code execution, connected MCP servers); a new configuration version has to be deployed; an existing Keycloak also needs `EDDI_KEYCLOAK_PUBLIC_URL`, otherwise the Manager cannot log in; the Helm chart needs an exception from the default OpenShift security policy.
- Tables and lists that were still English in Chinese, Hindi and Thai are translated. One list on the alternatives page had items missing or out of place in six languages and now matches the English one. Lists read "Label: text" in every language.
- **Needs a native check:** the new non-English texts. The imprint in Arabic, Hindi, Thai and partly Portuguese is still English.

### 🖼️ Screenshots, Contrast and Links

- Current EDDI Manager screenshots (6.7.1, built-in sample data) replace the 6.0.0 ones, and the generated pictures on Multi-Agent, Observability, Scheduling, Security and RAG.
- Links, accent text, the announcement banner and the focus ring are now readable in the light theme (contrast of at least 4.5 to 1 for text).
- Comparison pages link to the features they mention. `/features/` and `/enterprise/` redirect instead of ending in a 404. Wide tables scroll on phones. Reduced motion is respected everywhere.

### 🧭 Main Menu Reworked (11 locales)

- Benchmarks is now a main menu entry. Docs is a dropdown with the documentation, the guides and What's New, which the desktop menu did not link before.
- Desktop and phone menus come from one list in `Header.astro`. On phones, Features, Enterprise and Docs fold away, so every entry is visible without scrolling past 15 features.
- The current section is marked for every entry, also for screen readers (`aria-current`).
- Fixed: in Arabic the dropdowns opened far from their button. In Portuguese the header was wider than the window on small laptops. Below 1200 px the Managed Cloud button is hidden, the footer keeps the link.
- Fixed: the Korean and Thai menus called EDDI the only visual AI middleware on the JVM. They now say the same as the other languages.
- **Needs a native check:** the new non-English menu descriptions.

### 📣 Banner: Benchmark (11 locales)

- The site-wide banner announces the benchmark for a few weeks. To return to the release announcement, set `ANNOUNCE_BENCHMARK` to false in `AnnouncementBanner.astro`. The benchmark page itself keeps the release announcement with the Java4Shell fix.
- **Needs a native check:** the new non-English banner texts.

### 🩹 404 Page

- The language picker led to more missing pages (`/de/404/`). It now goes to the homepage of the chosen language and shows the visitor's language as current.
- The page is `noindex` and no longer has a canonical URL, language alternates or structured data for an address that does not exist.

### 🩹 Benchmark Page

- Removed the link to a website commit above the measurement plan, and the sentence around it. The table is unchanged.

### ⬆️ Dependencies

- Astro 7.4.13 to 7.5.3, `@astrojs/sitemap` 3.7.8, `sharp` 0.35.6, Outfit and JetBrains Mono fonts 5.3.1, plus indirect updates (`semver` security fix). All built pages were compared before and after: only the minified inline scripts differ.
- TypeScript stays on 6: `@astrojs/check` does not support 7 yet. Four moderate `npm audit` reports remain (`css-what` through `svgo` in Astro). There is no fixed Astro version yet, and they concern the build only.

### 📊 EDDI Performance Benchmark (11 locales)

- `feat(website)`: `/benchmarks/` is now the EDDI performance benchmark, with the results of EDDI 6.7.1 from the public `labsai/eddi-benchmarks` run of 2026-12-17 (commit `970cb34e`): turns per second, CPU per turn and reply times at 10 to 800 simulated users. The comparison with Rasa Open Source, n8n, Dify and OpenClaw is one section further down. It states that we build EDDI and that each setup ran once, and covers what favours EDDI, what was not tried, known gaps in the instructions, and how to reproduce the test.
- Graphics: throughput by load, CPU use over the whole run, reply times by load (including where they get slow), reply time per turn (what a tool call costs), the test setup, and the CPU comparison. The raised Linux network limits of the benchmark machines are disclosed. After an independent review the page also says that audit records were on but not signed (no vault key), and which Java setup the 6.7.1 image uses; reply times include the slowest reply, and the comparison table shows CPU per turn over all load levels.
- Figures live only in `src/data/eddi-benchmark.ts`, copy in `src/i18n/benchmark/en.ts` (also scanned by `check-stats`). Every figure in the results table was compared with `report.json` in the benchmark repository, and the quick-check commands were run as printed on the page.
- Reply times are shown for EDDI only, with a note that 6.7.1 replies before the turn is stored (EDDI #1478). Left out on purpose: reply times of the other platforms, "N times" ratios (one run per setup), and the capacity, audit and scaling figures whose raw data is not public.
- SEO: own title and description, TechArticle dates, and a `Dataset` node through the new `extraJsonLd` prop of `BaseLayout`. The page has its own link preview, `public/og-benchmark.png`, drawn by `scripts/render-benchmark-og.mjs` from the same data file (new `ogImage` prop of `BaseLayout`). It shows EDDI's result, CPU per turn next to Rasa, n8n (its better setup) and Dify, and the test conditions. OpenClaw is left out.
- The independent research that was at `/benchmarks/` moved to `/benchmarks/research/`, and every evidence link in all 11 locales follows it (link target only, no text changed). The measurement plan moved to the numbers page unchanged; its six measurements are still open and marked so. `llms.txt` and `llms-full.txt` no longer say that EDDI has no benchmark numbers. `llms.txt` also no longer quotes the withdrawn 60 to 80% cascade saving.
- Removed from the English copy, README and `llms-full.txt` as unsupported: "millions" of threads and conversations, "sub-millisecond internal pipeline overhead", "half the memory footprint" and "sub-second boot times".

**Languages**
- `/{locale}/benchmarks/` for all 10 other languages: copy in `src/i18n/benchmark/{locale}.ts`, shared figures and number formats in `format.ts`, page in `EddiBenchmarkPage.astro`. Western digits and the Gregorian calendar everywhere. The English test messages stay in English, because they are what was sent. Each translation was checked against the English string by string (keys, figures, links, tags) and then reviewed by a second, independent pass.
- The unsupported "millions" and "sub-second" claims are removed from the other 10 locales too.
- `/benchmarks/research/` and the link preview image stay English.
- Final review by five independent reviewers (evidence, code, three language groups). Corrected: how to recognise a failed cloud run, when audit records are signed, the claim about overload (tested up to 800 users), the note on tuning, unmeasured wording about the next release. Old section links such as `/benchmarks/#cascade` go to the research page.

**Moved to the rerun of 17 December 2026**
- The benchmark repository replaced the first run (15 December) with a rerun: corrected harness, fixed processor type (Intel Ice Lake), CPU and memory per container, image digests. All figures, charts and raw data links now use it, recomputed from the raw logs.
- The page shows the first run next to the new one, and says that a development build with EDDI #1478 answered 11 to 13% fewer turns per second than 6.7.1.
- Statements that no longer hold were replaced: processor, memory and load generator not recorded, Dify plugin version not pinned, overlap between Dify and n8n. New known gap: the test scripts had uncommitted changes when the tests ran.
- Two independent reviews (raw data, translations). Corrected: the gap between the two runs is no longer blamed on the processor alone, "Read this first" says that 6.7.1 replies before it saves the turn, memory use was still growing at the end of the run, how idle n8n was, and what the Dify, n8n and OpenClaw runs need beyond the README.
- Compared with the published article on Medium (22 December). Aligned: 372.5 conversations per second, the load generator peak during the measurement (17%; the 23% was one second before it), the total with the development build (2,307,490), and why the benchmark repository shows 345.7 ms for OpenClaw. Published date set to 22 December.
- Added a link to the Medium article and a trademark line for the four other platforms.
- Link preview image: larger text for feeds, "755,315 turns, none failed" and the page address added.
- n8n licence read: the free version has no benchmark clause; the paid contracts do, and we have none.

**Next steps:** have the comparative-advertising rules checked if in doubt; set `PUBLISHED_ON` and the change log date to the day of the merge. Seen on the way and not changed: "true OS-level parallelism" in two comparison tables (all locales), and comparison tables that are still English in zh, hi and th.

### 🏅 Recognition Row in the Homepage Hero (11 locales)

- New logo strip across the bottom of the hero: UNIDO ("UNIDO-recognized solution", links to the UNIDO page), Red Hat ("Red Hat Certified Container", links to the Red Hat docs page) and OpenSSF (Best Practices: Gold, links to the badge).
- The UNIDO card on the homepage now names the selected solution as printed on the certificate (in English in every locale, because it is a title).
- Red Hat: the certification is confirmed by the project owner in Partner Connect and is not published, so the public catalog does not list `labsai/eddi`. Preflight on the pushed 6.7.1 image passes in CI. The separate submission step failed at the registry login for 6.7.1, and failed for 6.4.0 to 6.7.0 too. Every line that said the image is published or listed in the Red Hat catalog (homepage card, features, compliance and trust pages, OpenShift integration, llms.txt, llms-full.txt) now says certified only, in all 11 locales.
- Logos in `public/logos/`: OpenSSF from github.com/ossf/artwork, Red Hat and UNIDO from Wikimedia Commons. Red Hat and UNIDO permission to use the logos must be confirmed before going live.
- **Needs a native check:** the new non-English strings.

### 🧭 Getting Started: Working Tabs and Section Links

- **Tabs did nothing after an in-site navigation** (all five tab groups, all 11 locales). The page bound its click handlers on `DOMContentLoaded`, which does not fire when the page is reached through the `ClientRouter` (e.g. Home → Get Started), so only a hard reload gave working tabs. The page now uses the shared `initTabs` (`src/scripts/tabs.ts`) on `astro:page-load`, like the hero quickstart and the config side-by-side. That also adds arrow / Home / End keyboard navigation and a roving tabindex.
- Tab state is carried by `aria-selected` and the `hidden` attribute instead of an `.active` class.
- **Section anchors**: every section has an id and its heading links to itself (a `#` appears on hover and focus). Ids are fixed English words, the same in every locale: `#prerequisites`, `#install`, `#connect-mcp`, `#vault`, `#create-agent`, `#chat`, `#manager`, `#installer-options`, `#update`, `#kubernetes`. Sections get the usual `scroll-margin-top`, so a target lands below the fixed header and banner.

### 🩹 EDDI 6.7.1 (11 locales), Model Catalog Refresh, Astro 7.4.13

EDDI 6.7.1 (2026-11-22 in EDDI's release notes; GitHub release published 2026-11-24) is a patch on 6.7.0. It fixes Java4Shell in the shipped images, makes Platform Operator activation work, includes security fixes, and refreshes the model catalog. The MCP tool count is unchanged at 108 (no `@Tool` added or removed between the tags).

**Release copy**
- `EDDI_LATEST_VERSION` is 6.7.1. New `EDDI_FEATURE_RELEASE` (6.7) keeps the What's New title, meta title, description and hero on the feature release. The badge, the GitHub release link and the JSON-LD `softwareVersion` follow the patch.
- What's New: the "Known issue: Operator cannot be activated on 6.7.0" item became a 6.7.1 item: Java4Shell, Operator activation, renamed OpenAPI-generated tools, new model ids.
- The Getting Started step 4 and README Operator caveat is removed.
- Security hardening log: new 6.7.1 entry covering Java4Shell, behavior-rule expression injection from chat input, ownerless workspace resources and deeply nested mail HTML.
- The announcement banner text still described 6.5 (crawling knowledge bases). It now names the 6.7 features and the Java4Shell fix. The dismiss key is per version, so visitors see it again.
- `llms.txt` and `llms-full.txt` say 6.7.1, and `llms-full.txt` gains a Java4Shell line and Helm chart 2.14.2. The Keycloak/OIDC integration pin is `labsai/eddi:6.7.1`.
- Checked against the 6.7.1 docs diff with nothing to change: the OpenAPI guide (it gives no requiredness rule), the Kubernetes guide (it gives no chart version), the Open WebUI and workspaces pages.

**Model catalog** (vendor pages fetched 2026-11-25)
- Claude Fable 5.2 (released 2026-11) replaces 5.1 as the Fable entry. The copy fits both, so the key was renamed rather than retranslated. 5.1 is still active and stays as a second id. `vercel.json` redirects `/models/claude-fable-5-1/` and the 10 localized paths to the 5.2 page.
- New: Gemini 4 (Neon, Hydrogen, Carbon), GA since November. 1M context and 64K output per request by default. Neon is not on Vertex. Copy in 11 locales. The `geminiSignature`/`geminiVertexTools` tips were not attached, because they name Gemini 3 and nothing was verified for 4.
- GPT-6 family: `gpt-6.2-sol` and `gpt-6.2-astra` lead (same limits, no 6.2 Luna), and the docs link points at the gpt-6.2-sol page. Kimi K3: `kimi-k3.1-pro` and `-highspeed` lead. `kimi-k2.6` was dropped because it is closed to new users.
- Mistral Large 4 replaces Large 3: `mistral-large-2512` no longer appears in Mistral's docs. Large 4 has a 1M context, reasoning, the Mistral Ecosystem Open Weight License, and no stated release date. Copy in 11 locales.
- Four other Mistral docs links (Medium, Small, Ministral, Codestral) returned 404 and now point at the current pages.
- The catalog now has 33 families; `llms.txt` said 32 and is corrected.
- `CHECKED_ON` stays 2026-09-30, because only the entries above were re-verified.

**Dependencies**
- astro 7.4.12 → 7.4.13, @astrojs/sitemap 3.7.5 → 3.7.6. TypeScript 7 (major) left for a separate change. npm on Windows dropped four wasm32 `@emnapi` lockfile entries again; they are restored from the previous lockfile, plus the two nested `@emnapi/core` and `@emnapi/runtime` 2.0.0-beta.2 entries under `astro/node_modules` that `npm ci` on Linux needs. The Fable 5.1 redirect sources use `{/}?` for the optional trailing slash; Vercel rejects a bare `/?`.
- eddi.solutions (branch `update/eddi-6.7.1`): `llms.txt` says 6.7.1, and the `package.json` floors were raised to what its lockfile already resolved (astro 7.4.13). Nothing else on that site names a version or the Operator caveat.

**Follow-ups**
- Model catalog gaps the vendor check turned up: Claude Haiku 5.5 is not listed (only Haiku 4.5), and neither is `gemini-4-argon`. Mistral Medium 3.5 is deprecated in favour of Large 4 (Mistral's dates disagree with EDDI's). The Gemini docs URLs now 301 to aistudio.google.com.
- New non-English strings (banner, the 6.7.1 What's New and hardening items, the Gemini 4 and Mistral Large 4 copy) need a native check.

### 🔗 Features Overview Fix and Cross-Linking

- **Features overview, Model Cascading card**: the card was an `<a>` whose description has its own "evidence" link. Nested anchors make the parser close the card early, so the text spilled into the next grid cell (all 11 locales). Cards are now `FeatureCard`: a div whose title link is stretched over the card, with links in the description raised above it. Each linked card shows an arrow (flipped in RTL).
- Overview: the Config & Portability items link to Config-as-Code; the User Memory and Conversation Recall tools link to Memory, HTTP Calls to the OpenAPI guide. The other tools have no page and stay unlinked.
- **Related block** at the end of every feature page, Compliance, Trust, UNIDO, Why EDDI and vs. Alternatives: three neighbouring pages (nav labels and descriptions, so localized), then the matching integrations, guides and model catalog. Map in `src/data/related.ts`. Before this, a feature page's only in-content link was Get Started. New key `common.relatedTitle` in all 11 locales.
- Integration pages list the feature pages that use them; guides end with links to the features and integrations that point at them (reverse lookups on the same map).
- Every pairing in `related.ts` was checked against the target page's copy. Dropped because the target does not cover the topic: Manager↔Slack, Performance↔Kubernetes/OpenShift, Multi-Agent↔MCP client, Model Cascading↔Ollama, Scheduling↔email.
- `FeatureCard` keyboard focus draws its ring inside the card (the card clips overflow).
- eddi.solutions (separate repo, branch `feat/cross-linking`): "How it works" links from the Run/Limit/Approve/Record cards, the approval controls, the advisory-board flagship and the About backing cards to the pages here; the four home solution cards link to their sections on `/solutions/`.
- New copy needing a native check: `common.relatedTitle` here and `common.howItWorksTech` on eddi.solutions, in the 10 non-English locales.

**Decisions**
- No `[lang]` copies of guides: guide links from localized pages point at the English route, as the header already does.
- The Gnowbe case study on eddi.solutions is a deliberate unlinked draft, so the production-use card stays unlinked.
- Left as is: the 404 page's language switcher points at `/{locale}/404/`, which does not exist (pre-existing; 10 broken links on that page only).

### 🖼️ Images Follow the Repositioning

- `public/og-image.png` replaced: the old social card had "The Enterprise AI Orchestrator" baked in. The new one matches the README banner (logo, category line, Run · Limit · Approve · Record).
- Real screens where the page is about a real screen: the Manager feature hero is now the agents list, the Human-in-the-Loop hero is the pending-approvals list, and Getting Started step 6 shows the actual dashboard instead of the rendered control room. `hero_manager.*` is removed.
- `FeaturePage` keeps a hero image's own aspect ratio; `.premium-image-wrapper--shot` drops the square slot for screenshots.
- `llms-full.txt`: "the only AI agent management system" → "an AI agent management system".
- Left as is: the other feature heroes (one consistent set, no text).
- Removed the unreferenced `images/` folder at the repo root (three off-brand blue and purple images, one with an old tagline; no reference in this repo or the sibling repos; still in git history). The GitHub social preview is an upload in the repository settings, so it is unaffected: set it to `public/og-image.png` there.

### 🧭 Repositioning: The Open-Source AI Agent Management System (11 locales)

The upstream EDDI README was rewritten around a new category, "the open-source AI agent management system", and four verbs: Run, Limit, Approve, Record. The site led with "The Enterprise AI Orchestrator". This brings it in line.

**Category sweep (identity statements only)**
- `home.title`, hero H1 ("The AI Agent / Management System"), hero tagline, `footer.tagline` and `footer.subtitle` ("Run. Limit. Approve. Record."), `meta.siteDescription` (149 characters in English, keeps "orchestration"; every locale stays under 160 rendered).
- "Deployable middleware platform" / "deployable AI orchestration platform" became "a service you deploy, not a library you import" in `home.solutionDesc`, `home.faq2A`, `whyEddi.para2` and `vsAlternatives.para1`; the last also says a library such as LangChain4j is the closer fit for agent logic inside your own Java application.
- Identity phrase swapped in `home.faq1A`, `home.faq6A`, `useCases.description`, `useCases.coreDesc`, `featuresOverview.description`, `whyEddi.description` and `legal.mediaOrientationText`. Capability names ("multi-agent orchestration") are unchanged.
- Outside the locales: JSON-LD WebSite and SoftwareApplication descriptions and `og:image:alt` in `BaseLayout.astro`, the hero image alt, `public/robots.txt`, `public/llms.txt`, `public/llms-full.txt` and the README header and intro.
- Homepage `<title>` is now `home.metaTitle` ("EDDI: Open-Source AI Agent Management System", all 11 locales). `BaseLayout` gained a `rawTitle` prop so this title is used without the " | EDDI" suffix. This closes the `home.metaTitle` follow-up from the search audit, with different wording than first proposed.

**New homepage sections**
- "Four Things Before an Agent Is Allowed to Act", directly after the hero: Run, Limit, Approve and Record cards linking to Multi-Agent, Security, Human-in-the-Loop and Compliance.
- "Works With the AI You Already Use", after The Solution: building agents from an MCP assistant, consulting agents that hold connections the assistant cannot reach, A2A and the OpenAI-compatible API, and Workforce/chat UI/Slack for end users. `home.sol2Desc` no longer names only Claude Desktop.
- "What It Looks Like": the Manager group discussion, approvals and audit trail screenshots (`src/assets/screenshots/manager-*.png`, 2880×1800), through `astro:assets` at 640/960/1440 widths, lazy, with localized alt text and captions. The frame follows the theme tokens; checked in dark/RTL/mobile (ar) and light/desktop (en).

**Other pages**
- Manager page: "Workforce: The End-User App", linking https://docs.labs.ai/protocols-and-integration/workforce-guide.md (200 on 2026-11-19).
- vs. Alternatives: "Where EDDI Sits", category level, no vendor names.
- Signing caveat (the search-audit follow-up): the Security page's audit-trail item and the Compliance page's first EU AI Act item now say HMAC signing applies once a signing key is configured (the installer sets one; plain docker-compose leaves it empty), as does the homepage Record card. "Immutable" stays. The other HMAC mentions are unchanged.
- Compliance claims: `compliance.description` ("built-in compliance for … EU AI Act, HIPAA") and `compliance.hipaaPara` ("HIPAA-compliant AI deployments") now say technical controls and deployment guides, not certifications. The Security item "EU AI Act Ready" became "EU AI Act Controls" with the same caveat. README and `llms-full.txt` no longer say "HIPAA-compliant audit trails".

**Decisions**
- Kept as is: UNIDO `sdg9Desc` ("an industrial AI orchestration platform, the core technology UNIDO recognized"), since it describes what was recognized; the compare pages' "deployable middleware" table cells and the n8n summary ("AI orchestration middleware", also in `llms.txt`); the CCPA "middleware infrastructure" line, which is a legal statement; market descriptions ("The AI orchestration market…", "Enterprise AI orchestration is fragmented").
- Stats unchanged (`MCP_TOOLS` stays 108; the README's 120 is unreleased).

**Follow-ups**
- Fixed: in ar, de, es and pt, `pages.manager.para2` held the vsAlternatives "visual node builders" sentence instead of the Manager paragraph; it now translates the English one.
- Several non-English strings still carry a literal 108 instead of `${MCP_TOOLS}` (e.g. `faq1A`, `sol2Title`, `featuresOverview.description`).
- Decide whether the compare pages and the UNIDO copy should follow the new category.
- Translations have not had a native-speaker pass.
- Astro needs Node ≥ 22.23.4 (the build and the pre-commit hook fail on 22.14).

### 🧪 50,000+ Tests, and the Brand Font Finally Loads

- **Test count 20,000+ → 50,000+** (confirmed November 2026), in `TESTS`, every locale's literal renderings (each keeps its own separator: `50,000`, `50.000`, `50 000`), and the README. `check-stats` now requires 50,000 in every locale and forbids 20,000 as a stale count. The same change went to eddi.solutions.
- **The brand font never loaded.** `@fontsource-variable/outfit` registers the family as `Outfit Variable`, but `global.css` and the newsletter styles asked for `Outfit`, so browsers fell back to the system font. Both now name `'Outfit Variable', 'Outfit'`. Same fix on eddi.solutions.
- The dependency bump first planned with this change was dropped: `main` already moved to Astro 7.4.12, and its lockfile audits clean.

### 💶 funding.json Ownership Proof

- `public/.well-known/funding-manifest-urls`: one line, `https://github.com/labsai/EDDI/blob/main/funding.json`. EDDI's [funding.json](https://fundingjson.org/) manifest (labsai/EDDI PR 1435) names https://eddi.technology as the project's web page, and funding directories such as FLOSS/fund only count that URL as verified when this host lists the manifest under this well-known path.
- `vercel.json`: the file has no extension, so it gets an explicit `Content-Type: text/plain; charset=utf-8`.
- Vite copies `public/` with `readdirSync`, which includes dot-folders, so the file ships in `dist/` as is.

### ⬆️ Astro 7.4 and Build Package Updates

- `chore(website)`: astro 7.3.5 to 7.4.12, @astrojs/sitemap 3.7.4 to 3.7.5, @astrojs/check 0.9.10 to 0.9.12, @tailwindcss/vite and tailwindcss 4.3.3 to 4.3.5. The `package.json` floors were raised to match.
- Verified with `npm run build`: check-stats OK, astro check 0 errors and 0 warnings, 978 pages built, same as before.
- TypeScript 5.9.3 to 6.0.3. TypeScript 7 (the Go port) is not usable yet: it no longer ships the JavaScript compiler API, and `@astrojs/check` 0.9.12 and Volar only accept TypeScript below 7, so `astro check` and therefore the build would fail. Revisit when `@astrojs/check` supports 7.
- `src/content.config.ts` now imports `z` from `astro/zod` instead of the deprecated re-export from `astro:content`. `astro/zod` is an official Astro entry point, so zod does not need to be declared in `package.json`. The guide `docsLinks.href` check uses `z.url()` (the zod 4 form of `z.string().url()`), and the unused `ROOT` constant in `scripts/update-docker-pulls.mjs` is gone. `astro check` now reports 0 errors, 0 warnings and 0 hints.

### 🔎 Search and AI Visibility Audit: Fact Fixes and a Release-Version Guard

Audit of eddi.technology on 2026-11-15: all 977 built pages (11 locales), the 97 live English sitemap pages, robots.txt, sitemap, llms.txt and its 57 links, and prospect queries run through a web search tool. On-site health is good: crawlers allowed, static HTML, one H1 and a description on every page, no image without alt text, no noindex, unique titles, canonical and hreflang, JSON-LD everywhere.

The domain is indexed (an extended search returns six eddi.technology pages). What holds it back is the migration from eddi.labs.ai: searches still return old `eddi.labs.ai` URLs with stale figures ("MCP Server: 42 tools"), even though every eddi.labs.ai path 301s to eddi.technology. A first pass with a lighter search mode concluded the domain was not indexed; that was wrong.

- JSON-LD `featureList`: "Immutable cryptographic audit trail" → "Write-once, append-only audit ledger with HMAC-SHA256 tamper detection", the wording of EDDI's own `docs/audit-ledger.md` at 6.7.0. "Immutable" was not false (the upstream doc uses it, with the GDPR-redaction exception); the new line is just more exact. Same change in the README feature table.
- `public/llms.txt` said "Latest release: 6.6.0"; now 6.7.0. `check-stats` now fails when a "latest release X.Y.Z" line in `public/*.txt` or the README differs from `EDDI_LATEST_VERSION`.
- English `meta.siteDescription` cut from 259 to 149 characters, keeping the GDPR / EU AI Act angle. It is used only by the homepage and 404. Other locales unchanged.

**Follow-ups**
- Search Console: verify both `eddi.technology` and `labs.ai` (domain property), submit `sitemap-index.xml`, and file a Change of Address from eddi.labs.ai. Bing Webmaster Tools has its own Site Move tool.
- Duplicate hosts (done): removed `.github/workflows/deploy.yml`, which republished the full site to labsai.github.io/EDDI-LABS-AI-Website/ on every push to main, and added a host-conditioned permanent redirect in `vercel.json` from eddi-website.vercel.app to eddi.technology (preview URLs are unaffected; the `headers` block is unchanged). No `CNAME` file was tracked, so the AGENTS.md row for it is gone. Owner step: disable Pages under the repo Settings > Pages, since deleting the workflow does not take down the last deployment.
- Signing caveat: HMAC signing needs `EDDI_VAULT_MASTER_KEY` or `EDDI_AUDIT_HMAC_KEY`. The install script sets one; plain `docker-compose.yml` defaults to empty, so signing is off there. About 15 English strings say "HMAC-signed" or "cryptographically signed" unconditionally. Add "when a signing key is configured" on the Security page at least.
- Docker Hub overview still links eddi.labs.ai and says 6.0.0; the EDDI README says 96 MCP tools and pins 6.5.0 (already reported upstream).
- Homepage title tag: add a `home.metaTitle` to all 11 locales (proposed English: "Open-Source Self-Hosted AI Agent Orchestration").
- Recheck on 2026-12-15 with the same queries.

### 🩹 Raw HTML Shown as Text, and a Misplaced Manager Intro

Found while reviewing the 6.7.0 sync: a scan of the built site for escaped tags (`&lt;a`, `&lt;strong`, `&lt;code`) found 37 pages where markup from the translations was printed as text.

- Rendered with `set:html`, as the neighbouring fields already are: Getting Started `prereq2` (the model catalog link), Why EDDI `llmDesc` (English and localized routes), and the Manager page `para1`.
- Newsletter consent notice: its `{privacyUrl}` placeholder was never filled, so it showed a literal `<a href="{privacyUrl}">`. `NewsletterSignup.astro` now substitutes the locale's privacy page and renders the notice as HTML. The section appears on the Contact page, so this affected Contact in all 11 locales.
- **Content fix:** in ar, de, es and pt the Manager page's intro paragraph was the "three archetypes" paragraph from the vs-Alternatives page. It is now the Manager intro, translated from English.
- After the fix the build has 0 escaped tags and no literal `{privacyUrl}`.

### 🚀 EDDI 6.7.0 Sync: Version, 108 MCP Tools, What's New, Email Integration (11 locales)

Branch `claude/eddi-repo-website-review-46d2e2`. Brings eddi.technology in line with EDDI 6.7.0 (tag `6.7.0`, released 2026-11-05, same commit as `main` at the time). The EDDI repository was read through a blobless sparse clone (`git clone --filter=blob:none --sparse --single-branch`); `git grep <pattern> 6.7.0 -- <path>` reads a tag without checking anything out. In Git Bash, prefix `git sparse-checkout set` with `MSYS_NO_PATHCONV=1`, or the leading-slash patterns are rewritten to Windows paths.

**Counts and version**
- `EDDI_LATEST_VERSION` → 6.7.0 (banner, JSON-LD), install pin → `labsai/eddi:6.7.0`.
- `MCP_TOOLS` 89 → **108** (`@Tool(` annotations under `src/main/**/mcp/**` at the tag; same method as 6.6.0). New categories: Team Budget 4, Team Handoff 3, Oversight 4, Rating 4, Alert 2, Pricing 1; Agent Test 3 → 4. EDDI's own README says 96, which is stale; reported upstream as a follow-up. `check-stats` requires 108 and forbids 89 near "MCP".

**Copy (all 11 locales)**
- What's New rewritten for 6.7: teams with budgets and handoffs, approvals that learn (edit-on-approve, approval analytics, earned autonomy), tool-call guardrails and judge/expression guardrails, cost accounting with a model price catalog and `toolQuotas`, email/ratings/alerts, white-label branding. Also-items carry the breaking changes, the cluster hardening, and the Operator known issue. Banner link reads "What's New in 6.7".
- Feature bullets: Manager (Branding; Model Prices, Feedback and Alerts), Security (tool-call guardrails; November 2026 hardening entry), Multi-agent (team budgets and handoff, learning loop, humans who decide), Observability (ratings, alert rules), Cascading (hard tenant ceiling, cost accounting, tool quotas), HITL (edit while approving, approval analytics, email notifications).
- New **Email** integration page (`/integrations/email/`, 19 pages now): trigger mode and conversation mode, from EDDI `docs/email-integration.md`. The catalog note no longer says EDDI has no email or webhooks.

**Accuracy**
- **Release check.** 6.7 calls `api.github.com` once a day by default. Every "no data leaves the network" / air-gap claim now names the opt-out `EDDI_UPDATE_CHECK_ENABLED=false` (Use Cases government card, "Air-Gap Ready" row, Ollama page, Kubernetes guide FAQ).
- **Platform Operator.** On a fresh 6.7.0 install the Operator cannot be activated (system prompt over the `setup-api` limit; fix in labsai/EDDI#1290, open). Getting Started and the README now lead with the agent wizard. **Revert when 6.7.1 ships.**

**Follow-ups**
- Revert the Operator note once the fix is released.
- Docs move to `docs.eddi.technology` (DNS points at Vercel, TLS not live yet on 2026-11-06). `docs.labs.ai` will 301 every path there, so nothing breaks; switch the links (and AGENTS.md) after the cutover.
- Translations have not had a native-speaker pass.

### 🚀 EDDI 6.6.0 Sync: Version, MCP Tool Count and What's New in 11 Locales

Brings eddi.technology in line with EDDI 6.6.0 (tag `6.6.0`, released 2026-10-20). Counts were taken at the tag, not at `main`: **89 MCP tools** (up from 84; `@Tool(` annotations under `src/main/**/mcp/**`), **19 LLM providers** (unchanged), and the **20,000+ tests** headline (the README badge still reads 20,000+; the raw annotation count is higher, so the headline is conservative).

- `EDDI_LATEST_VERSION` → 6.6.0 (announcement banner, dismiss key, JSON-LD `softwareVersion` and `releaseNotes`).
- `MCP_TOOLS` → 89 in `src/i18n/stats.ts`. `scripts/check-stats.mjs` now requires 89 in every locale and forbids the 6.5 rendering (84 near "MCP") in every scanned file.
- What's New: the page copy is rewritten for 6.6.0 (scale out on NATS JetStream, LLM turns that survive failure, every provider parameter, inspectable knowledge bases, guardrails and cost ceilings, signed webhooks and A2A 1.0) in all 11 locales, with the breaking-change reminder. The banner link reads "What's New in 6.6", and the hardening log gets an October 2026 (6.6.0) entry.
- Install pin in `src/data/integrations.ts` → `labsai/eddi:6.6.0`. `README.md`, `public/llms.txt`, `public/llms-full.txt`, the OpenAPI guide and the MCP counts in all locale and compare pages follow the same numbers.

### 🧭 Dual-Funnel Review: Quickstart, Interactive Pipeline, Comparisons and Integrations in 11 Locales, Privacy-First Consent

Branch `feat/dual-funnel-feedback`. Works through an external review of eddi.technology and eddi.solutions (2026-10-14). The sibling eddi.solutions branch of the same name carries the buyer-side half.

**Checked and found already fixed:** the review reported stat drift on `/features/performance/` ("7 embedding providers", "zero failures"). The live site already says 8, "Green in CI" and ">90% coverage gate"; counts are centralised in `stats.ts` and guarded by `check-stats`. No change.

**Consent and structured data**
- Cookie banner reduced to two categories, Strictly Necessary and Analytics, matching eddi.solutions. The Marketing category is gone: nothing read it (the HubSpot form was already click-to-reveal) and its description ("track visitors across websites to display relevant advertisements") was inaccurate. Analytics is described as privacy-friendly Umami plus Google Analytics with advertising features off. Stored consents with the old `marketing` key still load. Privacy page section renamed to "Newsletter & Contact Form (HubSpot)".
- Fixed a missing space between the banner text and "For more information" (both sites).
- JSON-LD: Organization `sameAs` adds eddi.solutions and docs.labs.ai; SoftwareApplication gains `sameAs` and `isAccessibleForFree`. The `#organization` / `#eddi` ids are now referenced by eddi.solutions, so they must stay stable.

**Homepage**
- Copyable quickstart under the hero CTAs (bash / PowerShell tabs, aria-live "Copied").
- "Config and UI, side by side": real Behavior Rule and LLM task JSON next to Manager screenshots; the approval tab shows an illustrative card because no approvals screenshot exists yet.
- The pipeline diagram (Home and Features) is interactive: every stage opens a drawer with what happens, the config or memory at that stage, and an example audit-ledger entry (field names from `AuditEntry`, `hitl.approval` from `ConversationHitlService`).

**Comparisons, now in 11 locales**
- `/compare/` hub plus seven pages: new **Dify**, **CrewAI**, **Microsoft Agent Framework** (AutoGen and Semantic Kernel); **LangChain and LangGraph** retitled; n8n, Flowise, Rasa kept. Language-neutral data in `src/data/comparisons.ts`, copy in `src/i18n/compare/`. Competitor facts researched against official sources, dated October 2026, sources in the data file header.
- EDDI claims corrected on the older pages: roles are `eddi-admin` / `eddi-approver`; deployment is Helm, Kustomize and the OpenShift Operator; the ledger is "HMAC-signed, append-only, sequence-checked" (not "immutable").
- Compare added to the Enterprise menu, footer and mobile menu.

**Integrations catalog, 11 locales**
- `/integrations/` with 18 pages modelled on `/models/`: Slack, Open WebUI, web chat, Keycloak/OIDC, Secrets Vault, MCP server, MCP client, A2A, OpenAPI, SAP, Chroma, pgvector, Qdrant, Elasticsearch, MongoDB Atlas Vector Search, Kubernetes/Helm, OpenShift, Ollama. Snippets checked against the EDDI 6.5.0 docs. The SAP page states plainly that there is no native connector (OData/REST via OpenAPI or HTTP calls, or MCP). No HashiCorp Vault or Teams claims: EDDI has neither natively.

**Not done, on purpose**
- Quantified case studies: no first-party numbers exist yet; the owner chose to skip.
- LangGraph and Dify migration guides (English guides collection): follow-up.
- Translations have not had a native-speaker pass.

### 🚀 EDDI 6.5.0 Sync, Model Catalog, What's New, Evidence (all 11 locales)

Branch `feat/eddi-6-5-0-sync`. Brings the site in line with EDDI 6.5.0 (main at `8febc21`) and works through the review of eddi.technology and eddi.solutions done on 2026-09-30. Also folds in the five unmerged commits from the August improvements branch (comparison pages, guides, docs-link fixes, `/benchmarks/`), rebased onto the 6.4.0 sync; the JSON-LD conflict was resolved by keeping the `@graph` and carrying the 6.4.0 `featureList`, `softwareVersion` and `releaseNotes` into it.

**Accuracy fixes (every locale)**
- `LLM_PROVIDERS` 12 → **19** (eleven model builders plus eight first-class OpenAI-compatible providers: xAI, DeepSeek, Kimi, Qwen, GLM, MiniMax, OpenRouter, Groq). Hard-coded "12" renderings replaced by the constant; the provider table on Why EDDI gained an "OpenAI-Compatible" row.
- Embedding providers 7 → **8** (Gemini embeddings), per EDDI `docs/rag.md`. New `EMBEDDING_PROVIDERS` / `VECTOR_STORES` constants.
- **"Hybrid Search" removed** from the RAG page: EDDI's own docs list it under Future Enhancements.
- **ZAP removed** from the security pipeline list: EDDI's CI deliberately has no DAST job any more. Replaced with Dependency Review and OpenSSF Scorecard; Jazzer now named as ClusterFuzzLite with Jazzer.
- **"Zero Checkstyle warnings" removed**: EDDI's FileLength/LineLength rules are advisory, so warnings exist. The Code Quality page now lists gates that are enforced (JaCoCo 90/80, Checkstyle imports and formatter, CodeQL for Java and both UIs, fuzzing, Scorecard, SBOM, signed images), with links.
- "Zero Failures" / "0 Failures" → "Green in CI". "OpenSSF Gold: highest tier of Linux Foundation security certification" → "OpenSSF Best Practices: Gold badge".
- The unsourced **"up to 60-80%"** cascade saving (feature overview, cascading page, Why EDDI ROI, vs. Alternatives, README) → the two production measurements, **31% and 58%** at held quality, linking to `/benchmarks/`. The benchmarks page no longer says the feature pages quote 60-80%.
- Compliance wording: "satisfies every major privacy regulation" and similar absolutes → "provides the technical controls / supports", in line with the rest of that page.
- Competitor versions dropped from the framework table (LangGraph v1.0, CrewAI v1.8.x) with an "as of September 2026" note; the empty "Ready to Compare?" block got its button.
- Getting Started: `claude-sonnet-4-6` → `claude-sonnet-5-5` (safe: `setup_agent` writes no temperature, which Claude 5.x rejects), installer flag and banner → 6.5.0, MCP OAuth sign-in note.
- `check-stats.mjs` now also forbids: "12 … LLM" near each other, "7 embedding", "60-80%", "Hybrid Search", "ZAP". The 6.2.0 "77 tools" rule ignores percentages (CaMeL's "77% of tasks").

**New pages**
- **Model catalog** at `/models/` and **32 model pages** at `/models/{slug}/` in all 11 locales (352 pages). Each page: what the model is good at, limits (context, output, input types, tools, reasoning, open weights, license), and **how to run it in EDDI** per provider route (vault key, `langchain.json`, one-call `setup_agent`), plus EDDI-specific notes (Claude 5.x temperature, thought-signature echo on Gemini 3, `gemini-vertex` tool limitation, reasoning echo for DeepSeek/Kimi/GLM/MiniMax, xAI US region, Bedrock geo profiles, Jlama cache). Facts come from vendor docs checked 2026-09-30 by three research passes; unverified values render as "not stated"; no prices, only links to vendor pricing. Data: `src/data/models.ts` (language-neutral), copy: `src/i18n/models/{locale}.ts`. Catalog index has category filter, search, a "where models run" host section, and notes on other endpoints and cascading.
- **What's New in 6.5.0** at `/whats-new/` (11 locales). The announcement banner now links here instead of straight to GitHub.

**Additions to existing pages**
- `/benchmarks/`: four new evidence sections with DOIs and peer-reviewed/preprint labels: governance and prompt injection (with an unsafe-action chart), human oversight (72% → 16% chart, reviewer fatigue), multi-agent deliberation (voting and model diversity, persuasion attacks), conversation memory. 17 new sources. Each says what it does and does not prove about EDDI.
- Feature pages: RAG → "Knowledge Bases & RAG" (crawler, file ingestion, scheduled sources); Config-as-Code (version following); Multi-Agent (live discussion overview, REJECTED decisions, evidence note); MCP (OAuth protected resource, `eddi-mcp` client); Observability (per-call LLM telemetry); Security (secret context values, restricted runtime templates, evidence section, dated hardening log); HITL (evidence section); Manager (6.5 capabilities and a four-screenshot gallery from the previously unused `src/assets/screenshots/`).
- **Pipeline architecture diagram** (`ArchitectureDiagram.astro`) on Home and Features.
- Home FAQ 10 "Which LLMs can I use?"; features card for the model catalog; Models link in header, mobile menu and footer.
- Optional `metaTitle` on BaseLayout/FeaturePage for keyword search titles, H1 unchanged: Getting Started, Use Cases, Features, RAG, Code Quality, Why EDDI, vs. Alternatives, Compliance, Track Record, Models, What's New.
- Language-suggestion toast: "No thanks" is now in the suggested language instead of always English.
- `llms.txt`, `llms-full.txt`, `README.md` updated; RAG guide covers ingestion sources; stale counts in guides and comparisons fixed (84 tools, 7 styles, 19 providers).

**Dependencies**
- Astro 6.1 → **7.3.5** (the sibling eddi.solutions site already runs 7); removed the `vite: 7.3.2` override, since Astro 7 requires Vite 8. Tailwind 4.3.3, sharp 0.35.5, sitemap 3.7.4, @astrojs/check 0.9.10, fontsource 5.3.0. TypeScript stays on 5.9: @astrojs/check does not support TypeScript 7.
- Note: `undici@8` (transitive) asks for Node ≥ 22.19; this machine has 22.14 and builds anyway, Vercel's Node 22 is newer.

**Not changed, on purpose**
- The "Marketing Cookies" category is the opt-in HubSpot newsletter and contact form, so it is accurate and stays.
- Use Cases keeps its text-only hero.

### 📊 Benchmarks & Evidence Page

Closes the Findable report's second gap ("performance & benchmark content"). Also addresses the standing credibility risk flagged during the content audit: the site asserts hard performance and cost numbers with no published methodology behind them.

- `feat(website)`: **New page at `/benchmarks/`**, English only. Content in `src/data/benchmarks.ts`, page at `src/pages/benchmarks.astro`.
- **Editorial position, stated plainly: this page publishes NO first-party EDDI numbers, because none have been measured.** Inventing them on a page whose entire purpose is surviving a skeptical reader would have been the worst possible move. What it publishes instead is (a) the independent literature establishing that the mechanisms work and what magnitude is plausible, (b) the conditions that determine where a given deployment lands in that range, and (c) the measurement harness, fixed in advance so the methodology cannot later be tuned to the result.
- `feat(website)`: **18 cited studies across three claim areas** (model cascading cost, JVM virtual thread throughput, retrieval quality). Every citation carries a DOI, a named venue, and an explicit **peer-reviewed / preprint** label. **All 18 DOIs were verified to resolve** to real publisher pages (arXiv, ACL Anthology, IEEE Xplore, ACM DL, MDPI, medRxiv), checked against a deliberately fabricated control DOI that correctly 404s. 10 of the 18 are preprints, including FrugalGPT, and the page says so rather than letting a reader find out.
- **The page cites evidence against EDDI on purpose.** A study of virtual threads in **Quarkus**, the framework EDDI is built on, found they did not match Quarkus-reactive in a resource-constrained container (ACM DEBS 2023). Another found virtual threads slightly *slower* than platform threads on CPU-bound work (IEEE MIPRO 2025). A third shows memory rather than CPU becomes the binding constraint as concurrency rises. All three are in the table.
- **The "up to 60 to 80%" cascade figure is now qualified rather than repeated.** Published savings span roughly 30% to 98%, and the most methodologically careful production study on the page measured **31% (95% CI 27 to 35%)**. Its authors specifically note their numbers come from end-to-end routing on real outputs and measured latency, "not simulated routing from global accuracies or nominal API prices", which is how a large share of higher published figures are produced. The page names the three drivers (workload heterogeneity, escalation-signal calibration, price gap between tiers) and states the claim as a conditional.
- **Recommended follow-up, deliberately NOT done here:** the `60-80%` string in `pages.vsAlternatives.cloudComparisonRows` across all 11 locales, and the equivalent line in `README.md`, still state the figure unqualified. Changing marketing copy in 11 languages is a decision for the site owner, not a side effect of adding a page. The benchmarks page currently supplies the qualification the feature pages omit.
- `feat(website)`: **Navigation** — `nav.benchmarks` added to all 11 locales, wired into the footer's Develop column and the mobile menu. Kept out of the desktop top nav, which already carries five items.
- `fix(website)`: **`llms.txt`** — new Benchmarks section that states explicitly that EDDI publishes no first-party benchmark numbers at this time, so an answer engine summarizing the site cannot imply otherwise.
- **Verified:** `astro check` 0 errors / 0 warnings; `check-stats` clean over 102 files; build 300 pages. Page carries 36 DOI links (18 unique), 10 preprint and 8 peer-reviewed provenance tags, zero `hreflang`, WebPage+FAQPage structured data, and every internal link resolves.

### 🧭 Migration Playbooks + RAG Guide Switched to Chroma

- `feat(website)`: **Two migration playbooks** at `/guides/migrate-from-n8n/` and `/guides/migrate-from-flowise/`, the P1 item the Findable report called out as unlocking enterprise buyer traffic. Both are assigned to the **Technical Buyer** persona, which was the one empty group on the hub: a migration playbook is read while deciding, not only while migrating, so each opens with an explicit "first, decide whether to migrate" section that says plainly when the answer is no.
- **Editorial stance:** the n8n playbook states that most n8n workflows should stay in n8n and that running both is a normal end state; the Flowise one says to keep the prototype if it is still an internal tool for one team. Same reasoning as the comparison pages, balanced content gets cited, one-sided content gets discounted.
- **Both are honest about the hard part.** Code nodes (n8n) and Custom Function nodes (Flowise) have no equivalent, because EDDI does not evaluate code at runtime. Each playbook gives the three things such a node becomes (configuration, a declared tool, or nothing) and tells the reader to estimate by counting those nodes rather than total nodes. The Flowise playbook front-loads the index question, since keeping the store and embedding model makes the existing index reusable and changing either means an embedding run, which is the schedule-driving cost.
- `feat(website)`: **Comparison pages now link to the playbooks** — new optional `migrationGuide` field on the `Comparison` type, rendered under the migration table on the n8n and Flowise pages. Gives comparison intent a path into hands-on content.
- `feat(website)`: **RAG guide moved from Qdrant to Chroma** — `build-a-rag-agent-with-qdrant` → `build-a-rag-agent-with-chroma` (`git mv`, so history follows; nothing was deployed at the old URL, so no redirect is needed). Chroma has the least setup friction of the six supported stores. The rewrite also adds a "which of the six" table whose honest answer is usually "whichever you already operate", pointing pgvector and Elasticsearch users away from standing up a new system. Cross-references in the Docker Compose and OpenAPI guides updated, plus `llms.txt`.
- `fix(website)`: **Vector store count was wrong: 5 → 6** — EDDI supports pgvector, Chroma, In-Memory, MongoDB Atlas, Elasticsearch, and Qdrant, per `pages.rag` in `en.ts`. The wrong count had shipped in the RAG guide and in three places in `comparisons.ts`. **`README.md:42` had it wrong too, and that one predates this work.**
- `fix(website)`: **`check-stats` now guards the vector store count** — added a FORBIDDEN pattern for `[0-5] vector stores`, matching how the repo already guards test counts and MCP tool counts. Verified both ways: it flags a planted violation and passes clean afterwards. This is the guard that found the README error.
- **Verified:** `astro check` 0 errors / 0 warnings; `check-stats` clean over 100 files; build 299 pages. Every internal link on all `/guides/` and `/compare/` pages resolves to a real file in `dist/` (scripted check). Hub renders all three persona groups with 7 guides; both comparison pages link to their playbook; guide pages carry TechArticle and zero `hreflang`.
- **Same review caveat as the other guides:** commands and mappings are accurate at the level this repo can confirm. A maintainer should check the n8n and Flowise node-mapping tables against current versions of those products, and the Chroma persistence path note (Chroma has moved it between major releases, which is why the guide tells the reader to verify rather than asserting one).

### 🔗 Broken docs.labs.ai Links (all 11 locales)

- `fix(website)`: **Two outbound link patterns were 404ing**, found while verifying the `docsLinks` targets for the new guides. Both had the wrong path structure rather than a missing extension, so they were genuinely broken, not merely non-canonical:
  - `docs.labs.ai/mcp-server` (23 occurrences) → `docs.labs.ai/protocols-and-integration/mcp-server.md`
  - `docs.labs.ai/deployment/kubernetes` (11 occurrences) → `docs.labs.ai/deployment-and-infrastructure/kubernetes.md`
- These sat in the MCP Server feature page and the Getting Started Kubernetes section across all 11 locale files, so every localized copy pointed at a missing page.
- **Checked, correctly left alone:** the extension-less form of an otherwise *correct* path (for example `security-and-compliance/secrets-vault`) does resolve on the docs site, so those were not touched.
- **Noticed, not changed:** the docs index describes the MCP server as having "80+ tools" while `src/i18n/stats.ts` declares 77 and `check-stats` enforces that number. One of the two is stale, but reconciling it is not a website decision.
- **Verified:** build 297 pages, zero occurrences of either broken form anywhere in `dist/`.

### 📘 Guides Content Collection

Closes the largest gap in the Findable report (25 Aug 2026): "technical tutorials & examples, step-by-step integration guides, sample JSON configs, and reproducible demos". The site had no editorial surface at all before this.

- `feat(website)`: **`/guides/` content collection** — first use of Astro's content layer in this repo. `src/content.config.ts` defines a `guides` collection (glob loader, Zod schema); `src/content/guides/*.md` holds the copy; `src/pages/guides/[...slug].astro` renders them and `src/pages/guides/index.astro` is the hub. Frontmatter carries `persona`, `level`, `timeMinutes`, `publishDate`/`updatedDate`, `order`, `docsLinks`, `faq`, `tags`, and `draft`.
- `feat(website)`: **Five guides** — Docker Compose self-hosting, Keycloak/OIDC, Kubernetes, RAG with Qdrant, and OpenAPI/httpCall tools. The hub groups by the report's three search-intent personas rather than by topic, since that is how a reader self-selects; empty persona groups are not rendered (nothing serves Technical Buyer yet, that persona is served by the benchmarks and case studies still to be built).
- `feat(website)`: **`GuidePage.astro`** — deliberately not `FeaturePage`: a guide is read top to bottom, so it gets a text header with a metadata strip, a contents list generated from the h2s, and a 60rem measure, rather than a 1024px hero image and a marketing CTA above the first instruction. Contents render only when there are more than two h2s.
- `feat(website)`: **`TechArticle` structured data** — new optional `article` prop on `BaseLayout` appends a TechArticle node to the `@graph` (author/publisher by `@id`, `mainEntityOfPage` back to the WebPage, `articleSection` from the persona, `keywords` from tags) and switches `og:type` to `article` with `article:published_time`/`modified_time`/`section`/`tag`. Guide pages with an FAQ therefore carry WebPage+FAQPage **and** TechArticle in one connected graph.
- **Decision: the AGENTS.md rule was amended, not ignored** — the standing "do NOT embed docs content" rule was written to stop reference material being duplicated onto this site, where it goes stale within a release. Guides are a different artifact: acquisition content that takes one job from nothing to working. Section 3 of AGENTS.md now draws that line explicitly (a guide may show commands, requests, and config decisions; it may NOT reproduce field tables, complete schemas, or full API surfaces) and records that guides and comparison pages are English-only with `localized={false}`.
- **The guides honour that line by construction.** Every command in them is one verified against this repo (`install.sh` and its flags, `docker compose up`, the vault `PUT`, `setup_agent`, `POST /agents/{id}/start`, the k8s quickstart). Everywhere an exact config schema would be needed, the guide explains the concept and the decision, then hands off via `docsLinks`. That is deliberate: reproducing the Qdrant connection block or the `httpCall` field set would have meant inventing a schema I could not verify from this repo, and a wrong config example is worse than no example.
- `feat(website)`: **Navigation** — `nav.guides` added to all 11 locale files, wired into the desktop header (next to Docs), the mobile menu, and the footer's Develop column. Localized pages link to the English guides with a localized label, matching how docs.labs.ai is already handled.
- `fix(website)`: **`check-stats.mjs` now scans `src/content/**/*.md`** — guide prose carries the same marketing claims as the locale files, so it gets the same stale-stat and em-dash guards. 98 files scanned, up from 90.
- `fix(website)`: **`llms.txt`** — added a Guides section listing all five plus the hub.
- **Known hints:** Astro 6 deprecates re-exporting `z` from `astro:content`, so `astro check` reports 22 deprecation hints (not errors) against `src/content.config.ts`. Switching to a direct zod import means declaring it in `package.json` and regenerating `package-lock.json`, so it is left as a deliberate follow-up rather than an undeclared transitive import. A note in the file explains this.
- **Verified:** `astro check` 0 errors / 0 warnings; `check-stats` clean; build 297 pages. Confirmed in output: all six routes generated and in the sitemap, 0 `hreflang` links on guide pages, `og:type=article` with article time tags, and a six-node graph (Organization, ImageObject, WebSite, SoftwareApplication, WebPage+FAQPage, TechArticle) with the FAQ intact.
- **Needs a technical review pass before launch:** the guides are accurate at the level this repo can confirm, but a maintainer should check the Keycloak environment-variable narrative, the Kubernetes overlay and Operator descriptions, and the Qdrant/embedding configuration flow against current EDDI behaviour. The `draft: true` frontmatter flag exists to pull any of them from the build without deleting the file.

### ⚖️ Head-to-Head Comparison Pages + JSON-LD Consolidation

Both items answer the Findable content-gap report (25 Aug 2026), which named n8n, Flowise, Rasa, LangChain and Hugging Face as the direct search competitors.

- `feat(website)`: **Split comparison intent onto its own URLs** — `/enterprise/vs-alternatives/` covered every alternative on one page, so "eddi vs n8n" and "eddi vs rasa" had nowhere to rank. New route `src/pages/compare/[slug].astro` generates four pages from `src/data/comparisons.ts`: `/compare/eddi-vs-n8n/`, `/compare/eddi-vs-flowise/`, `/compare/eddi-vs-rasa/`, `/compare/eddi-vs-langchain/`. Each carries a quotable "short answer" verdict, an architecture table, a **balanced** "where the alternative is the better choice" column, a migration mapping table, and 3-4 FAQ entries emitted as structured data.
- `feat(website)`: **Coverage gaps the report exposed** — Rasa was absent from the site entirely. The old page compared **LangChain4j** (the Java library EDDI uses internally), which is a far smaller search target than **LangChain**; both are now addressed, and the LangChain page opens by stating the LangChain4j relationship rather than obscuring it. `/enterprise/vs-alternatives/` is kept as the hub and links to all four.
- **Decision: content lives in `src/data/`, not `src/i18n/locales/`** — `TranslationSchema` is `typeof en`, so adding these strings to `en.ts` would have forced all 10 other locale files to implement the same shape. Comparison search intent is overwhelmingly English, so these pages ship English-only.
- `feat(website)`: **`localized` prop for English-only pages** — new opt-out threaded through `BaseLayout` → `Header` → `LanguagePicker`, plus `FeaturePage`. When false it suppresses the 11 `hreflang` alternates and `og:locale:alternate` tags (which would otherwise point at 404s), skips the `LanguageSuggestion` toast, and re-points the language switcher at the locale homepages. `FeaturePage` also gained a `faqItems` passthrough.
- `fix(website)`: **JSON-LD merged into a single `@graph`** — `BaseLayout.astro` emitted four disconnected blocks (Organization, WebSite, SoftwareApplication, and a conditional FAQPage). They are now one graph whose nodes cross-reference by `@id`, so the entity resolves as one thing. Added a `WebPage` node per page (`isPartOf` the WebSite, `about` the SoftwareApplication, with `inLanguage`); a page with a visible FAQ is typed `["WebPage", "FAQPage"]` and carries the Q&A as `mainEntity`, replacing the previously orphaned FAQPage block. `Organization.sameAs` expanded from one URL to three (github.com/labsai, the EDDI repo, Docker Hub); **only verifiably-owned profiles were added** — no LinkedIn or X entry, because none was found on either site.
- `fix(website)`: **`check-stats.mjs` now scans `src/data/`** — the new comparison copy carries the same marketing claims as the locale files, so it gets the same stale-stat guard and the same em-dash guard. Without this the numbers in `comparisons.ts` would have drifted silently.
- `fix(website)`: **`llms.txt`** — added a "Head-to-Head Comparisons" section, and corrected the `vs-alternatives` line, which still described a competitor set (Dify, Camunda) that no longer matches the page.
- **Verified:** `astro check` 0 errors / 0 warnings (the one hint is pre-existing in `scripts/update-docker-pulls.mjs`); `check-stats` clean over 90 files; `astro build` 291 pages. Confirmed in the built output: 12 `hreflang` links on localized pages and **0** on the comparison pages, one `ld+json` block per page with 5 cross-referenced nodes, FAQ folded into the page node (7 on the homepage, 4 on the n8n page), correct `inLanguage` per locale, and clean sitemap entries with no bogus `xhtml:link` alternates.
- **Competitor facts to re-verify before launch:** n8n's Sustainable Use License terms, Rasa's community-edition licensing (deliberately worded as "verify current terms" rather than asserting an SPDX identifier), and Flowise enterprise-tier workspace features. These move.
- **Not done yet:** Hugging Face has no page — the overlap is self-hosting and model deployment rather than orchestration, so it belongs in a future self-hosting guide. Migration playbooks (`/guides/migrate-from-n8n/`) are referenced in the plan but not built; they need the `/guides/` content collection first.

### 🗑️ Agent Father → Platform Operator
- `fix(website)`: **Removed the Agent Father from the Multi-Agent feature list (all 11 locales)** — EDDI deleted the Agent Father: the bundled starter agent, its ZIP, and the `POST /backup/import/initialAgents` endpoint that shipped it are gone, replaced by EDDI-Manager's **Platform Operator** (`/manage/operator`) and its form-based agent wizard. The `items2` bullet therefore advertised a feature that no longer exists, and its "(ships out of the box)" parenthetical was the part that had actually become false — the operator is *activated* by the user with their own provider key, not deployed on install. Bullet replaced with "**Platform Operator**: A meta-agent that reads and operates your deployment — including creating other agents — with every write behind a human approval gate", which also surfaces the HITL gate the operator's write capability depends on. The `para2` lead-in ("…and a meta-agent that creates other agents through conversation") was reworded to "…that operates the platform itself" in 10 locales; `hi` needed no change there — its `para2` only said "a meta-agent", with no claim attached.
- `fix(website)`: **`ar.ts` was missed by the obvious search** — Arabic had *translated* the name (`الوكيل الأب`, "the Father Agent") rather than keeping it in English like the other ten, so a grep for "Agent Father" returned 10 files when 11 needed changing. The replacement keeps `Platform Operator` in English there, matching how `Task Force`, `Slack` and `A2A` are already handled in that file.
- `fix(website)`: **Stray English word in `zh.ts`** — the reworded `para2` also removes "通过对话创建other代理" (an untranslated "other" mid-sentence), fixed incidentally rather than deliberately hunted.
- **Not changed:** this file's own historical entry naming the Agent Father — a dated record, not live copy.
- **Verified:** `astro check` — 0 errors, 0 warnings (the single hint is pre-existing, in `scripts/update-docker-pulls.mjs`).
- **Needs a native-speaker pass:** the 10 non-English strings are my translations, unlike the UNIDO copy below which went through a translate→verify reviewer workflow.

### 🌐 Domain Migration: eddi.labs.ai → eddi.technology
- `feat(website)`: **Domain migration** — Changed primary site domain from `eddi.labs.ai` to `eddi.technology` across the entire codebase. Updated `astro.config.mjs` site URL, `BaseLayout.astro` meta/OG/Twitter tags, `robots.txt` sitemap URL, `public/CNAME`, `llms.txt`, `llms-full.txt`, `README.md`, `AGENTS.md`, privacy policy references across all 11 locales, and company `https://labs.ai` links to `https://eddi.technology` in FAQ answers and footer. Preserved `docs.labs.ai` links and `contact@labs.ai` email addresses unchanged.

### 🎯 UNIDO Page Accuracy Pass
- `fix(website)`: **Removed unconfirmed WAIC 2026 showcase claims** — The official UNIDO selection email states WAIC 2026 is only a "potential platform… subject to further consultation and confirmation," and the conference had not yet taken place. Removed every "showcased at WAIC 2026" claim from the UNIDO callout, timeline, institutions card, meta description, and hero badge across all 11 locales. Removed the "WAIC 2026 Showcase" feature card and the WAIC organization card from `UnidoPartnerContent.astro` (org cards now list only the three certificate issuers: UNIDO, AIM Global, Shanghai AI Research Institute). Hero badge changed from "· WAIC Shanghai" to "· UNIDO".
- `fix(website)`: **Softened UN over-attribution** — `whatCard1Title` "UN Institutional Validation" → "Recognized by a UN Agency" (and locale equivalents); UNIDO `ctaDesc` "recognized by the United Nations" → "recognized by UNIDO" (the recognition came via UNIDO's AIM Global, not the UN as a whole). All 11 locales.
- `fix(website)`: **UNIDO member states 172 → 170+** — Future-proofed the member-state count (current ~173) in `whatCard1Desc` and `org1Desc` across all 11 locales.
- `fix(website)`: **Provider count 12+ → 12** — Removed the inflating "+" from `solCard4Title` across all 11 locales.
- `fix(website)`: **AIM Global link** — Repointed the AIM Global organization card from the empty `aim-global.org` to the official `aim.unido.org`.
- `fix(website)`: **Solution description (EN)** — Softened "specifically recognized for its ability to serve organizations in the Global South" to "recognized as a promising contribution to industrial AI for the Global South", matching the official selection wording.
- `fix(website)`: **solutionDesc consistency (10 non-English locales)** — Aligned the second sentence to the softened English ("recognized as a promising contribution to industrial AI for the Global South"). ja/ko/th/zh previously carried a different (non-overstating) second sentence; those were unified too. Each translation was produced and then independently checked by a separate native-language reviewer pass (20-agent translate→verify workflow).
- `fix(website)`: **Banner + callout badges UN → UNIDO** — Announcement `bannerBadge` and homepage `unidoBadge` changed from "UN / United Nations Recognition" to "UNIDO Recognition" (locale-appropriate) across all 11 locales.

### 🔄 Sync with EDDI 6.1.2 Docs
- `fix(website)`: **MCP Tool Count 42 → 65** — Updated all MCP tool count references across 11 locales, llms.txt, and llms-full.txt. Added 4 missing tool categories to MCP Server page: Group Conversation Tools (11), Memory Tools (8), GDPR Tools (2), Channel Integration Tools (5).
- `feat(website)`: **Task Force Discussion Style** — Added 6th discussion style (TASK_FORCE: PLAN → EXECUTE → VERIFY → SYNTHESIS) and Dynamic Agents feature (create/recruit/teardown agents at runtime) to Multi-Agent page. Updated from "5 discussion styles" to "6". i18n'd across 11 locales.
- `fix(website)`: **Getting Started MCP Config** — Replaced single Direct HTTP config (which didn't work for Claude Desktop) with tabbed UI: "Claude Desktop (stdio)" tab showing mcp-remote bridge config, and "Direct HTTP" tab for Cursor/VS Code/Windsurf/Antigravity. Added Windows npx PATH tip and link to MCP Server documentation.
- `fix(website)`: **Version 6.1.1 → 6.1.2** — Updated `EDDI_LATEST_VERSION` in version.ts.
- `fix(website)`: **Test Count 9,000+ → 9,600+** — Updated test count across all 11 locales (actual: 9,611 tests, 0 failures).
- `feat(website)`: **MCP Client Documentation** — Added `clientsNote` to MCP Server page listing supported clients (Claude Desktop, Cursor, VS Code, Windsurf, Antigravity) with link to docs.labs.ai/mcp-server. Added `step2DocsLink` to Getting Started. i18n'd across 11 locales.

### 🏆 UNIDO Trusted Partner Integration
- `feat(website)`: **UNIDO Trusted Partner Page** — New dedicated page at `/enterprise/unido-trusted-partner/` showcasing LABS.AI's selection as UNIDO Trusted Partner for Industrial AI for the Global South. Includes hero, certificate display (Astro-optimized), expanded solution section with 4 Global South-specific feature cards, 4 "What This Means" context cards, 4 organization cards (UNIDO, AIM Global, Shanghai AI Research Institute, WAIC 2026), 5 SDG alignment cards (SDG 9, 8, 10, 12, 17 with official UN colors), and CTA. Full i18n across 11 locales.
- `feat(website)`: **Announcement Banner** — Updated to "LABS.AI selected as UNIDO Trusted Partner for Industrial AI" with link to dedicated page. New localStorage key `eddi-banner-dismissed-unido` so users who dismissed the old v6 banner see the new one.
- `feat(website)`: **Homepage Callout** — New UNIDO Recognition callout section between Philosophy Quote and Trusted & Certified sections. Glassmorphic card with badge, title, description, and link.
- `feat(website)`: **Trust Page** — Added UNIDO institution card (first in grid) and 2026 timeline entry for the Trusted Partner selection.
- `feat(website)`: **Footer** — Added "UNIDO Partnership" link in Resources column.

### 🏅 OpenSSF Gold & Trust Enhancements
- `feat(website)`: **OpenSSF Gold Badge** — Added OpenSSF Gold trust bar item to footer and OpenSSF Gold trust card to homepage "Trusted & Certified" section (now 6-card grid). Updated Track Record page `devOpenSSF` label from "Best Practices" to "Gold" with "highest tier" description. All changes i18n'd across 11 locales.
- `feat(website)`: **OpenSSF Scorecard Badge** — Added Scorecard badge (9.8) to Track Record live badges row and new Scorecard trust signal card to the developer trust grid. i18n'd across 11 locales.
- `feat(website)`: **Philosophy Quote** — Added hero callout with project philosophy quote ("The engine is strict so the AI can be creative.") between The Solution and Trusted sections on homepage. Links to project-philosophy.md. i18n'd across 11 locales.
- `feat(website)`: **Version Display** — Added `EDDI_LATEST_VERSION` constant (6.1.1) and updated hero tagline to show full version: "Now in v6 (latest: 6.1.1)". i18n'd across 11 locales.

### 🔒 Security Content
- `feat(website)`: **Sigstore Cosign** — Added keyless OIDC container image signing to security capabilities list. i18n'd across 11 locales.
- `feat(website)`: **Automated Security Pipeline** — New section on Security feature page documenting 6 CI/CD security tools: CodeQL, Trivy, Gitleaks, ZAP, CycloneDX, Jazzer. Rendered in both root and [lang] security page variants. i18n'd across 11 locales.

### 🚀 Features Content
- `feat(website)`: **Slack Integration** — Added Slack integration item to Multi-Agent group orchestration features (items2). i18n'd across 11 locales.
- `feat(website)`: **OpenTelemetry/OTLP** — Added OpenTelemetry distributed tracing (Jaeger, Tempo, Datadog) to observability features. Updated Prometheus entry to mention 50+ Micrometer metrics at `/q/metrics`. i18n'd across 11 locales.

### 🌐 i18n — Translation Gap Remediation
- `fix(website)`: **Security Items** — Added missing "Secret Redaction" and "PII-Safe Logging" items to `pages.security.items` in all 10 non-English locales (now matching EN's 9 items + locale-specific EU AI Act item = 10 total).
- `fix(website)`: **Config-as-Code Items** — Added missing "Import / Export", "Agent Sync", "Prompt Snippets", and "Behavior Rules" items to `pages.configAsCode.items` in all 10 non-English locales (now 9 items matching EN).
- `fix(website)`: **Performance Items** — Added missing "Loom-Friendly Connection Pools" item to `pages.performance.items` in all 10 non-English locales (now 8 items matching EN).
- `fix(website)`: **FR Full Translation** — Translated `crisisPara` English fragment, `rfpItems` (8 questions + answers), `tcoBuildItems` (8 items), and `tcoDeployItems` (4 items) from English to French.
- `fix(website)`: **PT Full Translation** — Translated `rfpItems`, `tcoBuildItems`, and `tcoDeployItems` from English to Portuguese. Fixed `contactLink` from "Contact" to "Contato".
- `fix(website)`: **ES contactLink** — Fixed untranslated "Contact" → "Contacto".
- `fix(website)`: **KO Typo** — Fixed Devil's Advocate translation typo: "악마의 옥호" → "악마의 옹호".
- `fix(website)`: **TH Garbled Text** — Fixed broken text in `solutionDesc`: garbled "eware Platform" fragment restored to proper Thai.
- `fix(website)`: **Slack Ordering** — Fixed Slack Integration item position from last (6th) to 3rd in `multiAgent.items2` for DE, ES, AR, ZH, JA, KO, HI, TH. FR and PT already had correct ordering.
- `fix(website)`: **Light Mode** — Fixed philosophy quote section using hardcoded `text-zinc-300` (invisible on light backgrounds) to use theme-aware `dark:text-zinc-300 text-zinc-600`.

### 🔒 Infrastructure — OpenSSF Gold `[hardened_site]`
- `feat(website)`: **Vercel Migration** — Migrated hosting from GitHub Pages to Vercel to enable custom HTTP security headers required for OpenSSF Best Practices Gold badge `[hardened_site]` criterion. GitHub Pages does not support custom response headers. Vercel selected for global edge CDN performance and custom domain support without DNS provider migration.
- `feat(website)`: **Security Headers** — Added `vercel.json` with Content-Security-Policy, Strict-Transport-Security (HSTS), X-Content-Type-Options (`nosniff`), X-Frame-Options (`DENY`), Referrer-Policy, and Permissions-Policy. Also added `public/_headers` as Cloudflare/Netlify fallback.
- `feat(website)`: **CSP Audit** — Audited all external resource dependencies (HubSpot forms embed v2, Umami analytics, Google Analytics GA4, shields.io badges, GitHub Actions badges) and crafted a Content-Security-Policy whitelist covering only the required domains.
- `feat(website)`: **Node.js Version Pin** — Added `.nvmrc` (Node 22) for Cloudflare's build system.

### 🚀 Features
- `feat(website)`: **Demo System Button & Modal** — Added a "Demo System" button to the homepage hero section. Clicking it opens an accessible modal dialog that informs users the system is for exploration only, that all data is wiped every 48 hours at 03:00 UTC, and provides a direct link to the demo instance at `https://34-29-111-190.sslip.io/manage`. Modal includes focus trap, Escape-to-close, backdrop-click-to-close, and full dark/light theme support.
- `feat(website)`: **Demo Modal i18n** — Internationalized all demo system UI strings (`demoBtn`, `demoModalTitle`, `demoModalWarning`, `demoModalBody`, `demoModalCancel`, `demoModalOpen`) across all 11 locales (en, de, es, fr, pt, ar, zh, ja, ko, hi, th).

### 🐛 Bug Fixes
- `fix(website)`: **Legacy Vault Syntax** — Replaced `${eddivault:my-anthropic-key}` with the canonical `${vault:my-anthropic-key}` syntax across the Getting Started code samples (MCP + REST tabs) and all 11 locale `step3VaultTip` strings. The `eddivault` prefix is legacy; the EDDI backend actively normalizes it to `vault` on import.

### 📄 Documentation Audit — Content Gap Remediation
- `feat(website)`: **Banner Update** — Updated the announcement banner to link directly to the EDDI v6 release story on Medium instead of the getting-started page. Translated the link text ("Read the story") across all 11 locales.
- `feat(website)`: **12 Built-In Agent Tools** — Added a 6-column tool grid to Features Overview showing all 12 bundled tools (Web Search, Calculator, Web Scraper, PDF Reader, Weather, DateTime, Data Formatter, Text Summarizer, HTTP Calls, User Memory, Conversation Recall, Multimodal Input). Translated into all 10 non-English locales.
- `feat(website)`: **Config & Portability Section** — Added Import/Export (ZIP), Agent Sync, and Prompt Snippets cards to Features Overview. Translated into all 10 locales.
- `feat(website)`: **Config-as-Code Items** — Added 4 new items (Import/Export, Agent Sync, Prompt Snippets, Behavior Rules) to the Config-as-Code feature page. Translated into all 10 locales.
- `feat(website)`: **Memory Policy** — Added Memory Policy (Commit Flags) item to the Memory feature page. Translated into all 10 locales.
- `feat(website)`: **MCP Open Standards** — Added OpenAPI 3.1 tool item. Renamed MCP heading from "MCP Client Support" to "Open Standards — Not Proprietary APIs". Expanded MCP description to cover A2A, OpenAPI, OAuth 2.0/OIDC, and SSE. Translated into all 10 locales.
- `feat(website)`: **Getting Started Expansion** — Added Installer Options (flags), `eddi update` CLI, Kubernetes Deployment, and Quarkus SDK sections. Translated into all 10 locales.
- `feat(website)`: **Why EDDI Comparison Table** — Added 6-dimension comparison table (Concurrency, Agent Logic, Security, Compliance, Audit Trail, Deployment) vs. Python/Node frameworks. Translated into DE, ES, FR, PT.
- `feat(website)`: **12 LLM Providers Table** — Added 4-category provider table (Cloud APIs, Enterprise Cloud, Self-Hosted, Compatible). Translated into all 10 locales.
- `feat(website)`: **Quarkus SDK Section** — Added SDK info with Maven dependency to Why EDDI and Getting Started pages.
- `feat(website)`: **Multi-Agent Group Conversations** — Rendered existing but previously hidden heading3/para2/items2 (5 discussion styles, nested groups, Agent Father, A2A, capability matching).
- `feat(website)`: **llms.txt & llms-full.txt Update** — Added 12 built-in tools, config & portability, memory policy, OpenAPI/A2A/SSE, Quarkus SDK, 12 LLM providers with categories. Fixed MCP tool count (48→42).

### 🐛 Bug Fixes
- `fix(website)`: **German Localization Typo** — Fixed incorrect translation of "prototype" (from "prototypisieren" to "bauen Prototypen") in the Features Overview page.
- `fix(website)`: **Docker Pulls Badge Distortion** — Fixed stretched shields.io and GitHub Action badges on the homepage "Trusted & Certified" section by applying `w-auto` utility classes. This prevents aspect-ratio distortion while preserving the explicit HTML `width`/`height` attributes required to avoid Lighthouse CLS penalties.
- `fix(website)`: **Mobile CTA Stack Layout** — Re-implemented the mobile CTA button layout (Get Started / View on GitHub) to use a centered vertical flex column (`max-width: 20rem`) with 100% width buttons. This resolves cramped horizontal rendering while preventing oversized, edge-to-edge block stretching.
- `fix(website)`: **Hero Image Container Spacing** — Eliminated excessive trailing whitespace below hero images inside `.premium-image-wrapper` elements. Applied `display: flex` to the wrapper to remove block baseline gaps and enforced an explicit `aspect-ratio: 1 / 1` on the image itself, ensuring perfectly snug, high-fidelity responsive scaling without letterboxing.
- `fix(website)`: **Trust Badge Aspect Ratio** — Fixed stretched and squeezed social proof badges on the Track Record page by adding `width: auto` to prevent aspect ratio distortion when the height is CSS-constrained to `1.5rem`.
- `fix(website)`: **Mobile CTA Button Formatting** — Relaxed the forced full-width stretching constraint (`width: 100%`, `align-items: stretch`) on mobile viewport CTA buttons across the homepage, FeaturePage layout, features overview, and compliance layouts. Buttons now inherit native flex wrapping and horizontal centering, resulting in appropriately sized, un-stretched elements that better handle narrow displays without appearing as oversized block elements.
- `fix(website)`: **setup_agent Missing apiKey** — The `setup_agent()` code snippet on the Getting Started page was missing the required `apiKey` parameter and used `modelId` instead of `model`. Fixed to match the actual `McpSetupTools.java` signature.

### ♿ Lighthouse Accessibility & Best Practices (Score: 85 → Target 100)
- `fix(website)`: **aria-hidden Focusable Descendants** — Mobile menu (`#eddi-mobile-menu`) had `aria-hidden="true"` but contained interactive `<a>` and `<button>` elements. Added `tabindex="-1"` toggle on all focusable descendants when the menu is closed/opened.
- `fix(website)`: **Color Contrast WCAG AA** — Bumped `--color-text-subtle` from `#8a8a92` (~3.7:1) to `#9e9ea7` (~4.6:1 on `#09090b`). Upgraded `text-zinc-500` to `text-zinc-400` for tech stack descriptions on homepage.
- `fix(website)`: **Touch Target Sizing** — Increased footer navigation link padding from `0.2rem` to `0.375rem`. Increased mobile menu link padding to `0.625rem` with `min-height: 2.75rem` (~44px) to meet the 48px tap target recommendation.
- `fix(website)`: **Image Dimensions for CLS** — Added explicit `width` and `height` attributes to all external badge images (shields.io, GitHub Actions) in `HomeContent.astro` and `TrustContent.astro` to eliminate Cumulative Layout Shift warnings.
- `fix(website)`: **French Locale Parse Error** — Fixed curly right single quote (`'`) in `fr.ts` `timelineTitle` that broke the JavaScript string literal, causing build failures.

### 🎨 UI Enhancements
- `feat(website)`: **Mobile Menu UI Polish** — Added emojis to all mobile navigation links to provide visual anchors and perfectly match the desktop dropdown menus. Updated category header typography to use the primary amber accent color (`var(--color-accent)`) and increased spacing for clear visual hierarchy on the dark navigation overlay.
- `feat(website)`: **Getting Started Hero Image** — Added a 3D isometric hero image to the Getting Started page, matching the dark-charcoal-and-gold visual style used across all other feature and enterprise pages. Updated hero section from centered text-only layout to side-by-side text + image layout (matching FeaturePage layout).

### 🔐 Security Documentation
- `feat(website)`: **Secure API Key Storage Step** — Added new Step 3 "Store Your API Key" to Getting Started guide, teaching users to store keys in the Secrets Vault (REST API or Manager UI) before referencing them via `${vault:...}` syntax. Steps renumbered 3→6.
- `feat(website)`: **MCP/REST Dual Tabs** — Steps 4 (Create Agent) and 5 (Chat) now show both MCP tool calls and REST API (curl) equivalents in switchable tabs, enabling developers who don't use MCP clients to follow along.
- `feat(website)`: **Generic Tab Script** — Refactored the tab switching script to be generic (`querySelectorAll('.gs-tabs')`) instead of hardcoded to `#install-tabs`, enabling reuse across vault, agent, and chat tab sets.

### 🔧 Version Management
- `feat(website)`: **Centralized Version String** — Created `src/i18n/version.ts` as single source of truth for `EDDI_VERSION`. Replaced ~35 hardcoded `v6.0.0-RC1` references across all 11 locale files and `BaseLayout.astro` JSON-LD schemas with template literal interpolation. Version now updated in one place.

### 📈 Social Proof
- `feat(website)`: **Docker Pulls Badge** — Added live Docker Hub pulls badge (from shields.io) to the homepage "Trusted & Certified" section. Card links to `hub.docker.com/r/labsai/eddi`.
- `feat(website)`: **CI & CodeQL Badges** — Added GitHub Actions CI and CodeQL status badges as social proof. Card links to GitHub Actions workflow.
- `feat(website)`: **Trust Section i18n** — Added `trustDocker`, `trustDockerDesc`, `trustCI`, `trustCIDesc` translation keys to all 11 locales.
- `feat(website)`: **Track Record Page** — New `/enterprise/trust/` page showcasing EDDI's 18-year evolution, institutional validation (FFG, EU/ELG, EDUBOTS, weXelerate, inits.at, Red Hat), Gnowbe enterprise deployment, and community trust signals (OpenSSF, Codacy, Docker Hub, CI, CodeQL badges). Features a compact vertical timeline, glassmorphism institution cards, live badge row, and developer trust signal grid. Added `pages.trust` translation block to all 11 locales with English placeholder content. Updated Header (desktop + mobile) and Footer navigation with Track Record link.

### 🐛 Bug Fixes
- `fix(website)`: **French Locale String** — Fixed broken `siteDescription` in `fr.ts` where escaped apostrophes (`d\'`) collided with backtick conversion during version migration, producing invalid template literal syntax.
- `fix(website)`: **Getting Started Install Instructions** — Replaced misleading bare `docker run` command with the correct one-command installer (with OS-specific tabs for Linux/macOS/WSL and Windows PowerShell) and Docker Compose as an alternative. Added tabbed UI with `step1TabInstaller`, `step1TabCompose`, `step1ComposeDesc` keys across all 11 locales.
- `fix(website)`: **Mobile Layout Overflows** — Fixed a severe horizontal viewport shift caused by missing `box-sizing: border-box` CSS resets from Tailwind Preflight in Astro. Re-enabled `border-box` globally. Stacked hero action buttons vertically on mobile for optimal touchscreen formatting.
- `fix(website)`: **Trust Page Hero Spacing** — Fixed `TrustContent.astro` hero using hardcoded `10rem`/`8rem` padding instead of `calc(var(--total-header-height) + ...)`, causing the hero to overlap/gap incorrectly when the announcement banner is present. All pages now consistently use the dynamic `--total-header-height` variable.
- `fix(website)`: **Banner Dismiss Persistence Across SPA** — Banner dismiss state (localStorage) was not re-checked during ClientRouter SPA navigations. Added an `astro:page-load` guard that re-hides the banner and recalculates header height when navigating between pages after dismissal.
- `fix(website)`: **Banner RTL Optimization** — Converted physical CSS properties (`padding-right`, `right`) to logical equivalents (`padding-inline-end`, `inset-inline-end`) and added `scaleX(-1)` transform on the arrow icon for `dir="rtl"` so Arabic users see correct layout and directionality.
- `fix(website)`: **Mobile/Tablet Hero Spacing** — Fixed hero titles being hidden behind the fixed header + announcement banner on mobile and tablet viewports. Root cause: the global responsive rule `section:not(.hero-section) { padding-top: 3rem !important }` was overriding the calculated `padding-top` on all non-homepage hero sections (gs-hero, fp-hero, fo-hero, trust-hero, cp-hero, uc-hero). Updated selector to exclude all hero-pattern classes. Also bumped `--banner-height` default to 2.5rem with a 3.5rem mobile fallback for banner text wrapping.
- `fix(website)`: **Mobile CTA Button Layout** — Fixed CTA buttons (Get Started / View on GitHub) appearing cramped and side-by-side on mobile viewports across all pages. Buttons now stack vertically, stretch to full container width (max 20rem), and center-align text. Applied consistently to global `.btn-cta-primary`/`.btn-cta-outline`, homepage hero, FeaturePage layout, FeaturesOverviewContent, ComplianceContent hero and closing CTA sections.
- `fix(website)`: **Image Sharpness / Quality** — Fixed blurry hero images across all pages. Source images are 1024×1024 but Astro's `<Image>` component was downscaling them to 480×480 / 500×500 with default mid-quality webp compression. Updated all `<Image>` usages (FeaturePage, HomeContent, FeaturesOverviewContent, ComplianceContent, GettingStartedContent) to render at full 1024×1024 source resolution. Added `object-fit: contain` as a safety net. Switched to `passthroughImageService()` so Astro serves the pre-optimized WebP assets byte-for-byte without re-encoding (previously `quality="max"` was tripling file sizes: e.g. 76kB → 205kB). Fixed FeaturesOverviewContent missing the `premium-image-wrapper` class for visual consistency.
### 🔧 PR Code Review Fixes (Copilot)
- `fix(website)`: **Duplicate English Route** — Fixed `[lang]/contact.astro` using `LOCALE_CODES` instead of `NON_DEFAULT_LOCALES`, which generated a duplicate `/en/contact/` page alongside the root `/contact/`.
- `fix(website)`: **Language Picker Locale Detection** — Added `data-locale` attribute to language dropdown items. Previously the JS derived the locale from the URL path, which failed for English root paths (e.g., `/features/overview/` would store `features` as the locale code).
- `fix(website)`: **Language Picker Accessibility** — Added click/keyboard toggle for `aria-expanded` on the language picker button, plus Escape-to-close and outside-click-to-close handlers. Previously `aria-expanded` was hardcoded to `false` despite CSS hover controlling visibility.
- `fix(website)`: **Language Picker Listener Leak** — Moved document-level click and keydown listeners behind a module-level guard to prevent handler accumulation on ClientRouter `astro:after-swap` events.
- `fix(website)`: **Copy Button Idempotency** — Added guard to skip `<pre>` elements already inside `.eddi-pre-wrapper`, preventing duplicate buttons and nested wrappers during client-side navigations.
- `fix(website)`: **Footer SVG Accessibility** — Added `aria-hidden="true"` to all 4 decorative SVGs in the trust bar so screen readers skip them.
- `fix(website)`: **robots.txt SEO** — Removed `Disallow: /_astro/` rule that was blocking crawlers from fetching hashed CSS/JS assets needed for rendering-based indexing.
- `fix(website)`: **ESM Path Resolution** — Replaced non-standard `import.meta.dirname` with `dirname(fileURLToPath(import.meta.url))` across all 11 translation scripts for reliable Node.js execution.
- `docs(website)`: **AGENTS.md Refresh** — Updated project context from "migrating to Astro" to current architecture (Astro + Tailwind CSS v4, root-English i18n routing). Updated key files table to reflect current project structure.
- `fix(website)`: **Vite Override Pin** — Pinned `overrides.vite` from `^7` to exact `7.3.2` to prevent unexpected breakage on lockfile regeneration.

### 📈 Content Updates
- `feat(website)`: **Trust Page Globalization** — Replaced Austria-specific references across all 11 locale files with universally descriptive language for a global audience. Timeline entries now use generic descriptors ("university business incubator", "top-tier European accelerator program") alongside subtle injections of specific entity names (inits.at, weXelerate, FFG, Vienna) to maintain SEO/GEO keyword density while preserving the globalized tone. Institutional backing cards renamed from specific Austrian organizations to descriptive titles ("Government Research Grant", "European Accelerator Program"). Legal/imprint addresses intentionally preserved as factual company information.
- `feat(website)`: **Test Count Milestone** — Updated all test count references from 1,700+ to 2,000+ across all 11 locale files (en, de, es, fr, pt, ar, zh, ja, ko, hi, th). Affected strings: `codeQualityDesc`, `footer.tests`, `home.trustTests`, `featuresOverview.cqCardDesc`, `pages.codeQuality.description`, and `pages.codeQuality.items`. 6 strings × 11 locales = 66 string replacements.

### 📊 Analytics & Cookie Consent
- `feat(website)`: **Cookie Consent Banner** — Ported the cookie consent system from the original `index.html` into a standalone `CookieConsent.astro` component. Features Accept All / Manage Cookies flow, settings modal with Necessary / Analytics / Marketing toggles, focus trap for keyboard accessibility, Escape to close, and localStorage-persisted consent.
- `feat(website)`: **Google Analytics (GA4)** — Consent-gated GA4 integration (`G-L1011GL1PY`). Only loads the gtag script after the user explicitly consents to analytics cookies.
- `feat(website)`: **Umami Analytics** — Added Umami cloud tracking (`cloud.umami.is`) as a cookieless, GDPR-safe analytics layer. Loads unconditionally — no consent banner required.
- Design follows the EDDI design-system tokens (dark/light theme-aware), includes slide-up and scale-in animations.

### 🏛️ FOSS Compliance (OpenSSF Badge Readiness)
- `feat(website)`: **Community Footer Column** — Added a 5th footer column ("Community") linking to Contributing guide, Bug Report template, Security Policy, Code of Conduct, and Discussions — all pointing to the EDDI repo. Propagated native translations across all 11 locales. Footer grid updated to 5-column layout.
- `feat(website)`: **Apache 2.0 LICENSE** — Added LICENSE file to the website repository (previously only in the main EDDI repo).
- `fix(website)`: **README Modernization** — Rewrote README.md to reflect current Astro architecture (removed stale Starlight references, updated project structure and tech stack).

### 🔍 Website Audit & Hardening
- `fix(website)`: **JSON-LD Positioning Fix** — Updated `WebSite` and `SoftwareApplication` JSON-LD schema descriptions from stale "Java-native AI middleware" to "self-hosted enterprise AI orchestration platform" to match the documented positioning reframe.
- `feat(website)`: **Page Deduplication** — Extracted 5 shared content components (`HomeContent`, `GettingStartedContent`, `UseCasesContent`, `FeaturesOverviewContent`, `ComplianceContent`) to eliminate ~3,680 lines of duplication between root and `[lang]/` page files. All page files are now thin wrappers (~5-12 lines) that delegate to shared components.
- `fix(website)`: **Features Overview Content Drift** — Fixed bug where `[lang]/features/overview.astro` was missing the entire "AI Capabilities" section (Memory, RAG, Model Cascading, Scheduling) that existed in the root English version.
- `fix(website)`: **WCAG AA Text Contrast** — Raised `--color-text-subtle` from `#686870` (~3.5:1 contrast) to `#8a8a92` (~5:1 contrast) for WCAG AA compliance.
- `fix(website)`: **RTL Class Normalization** — Standardized `inset-e-2` to `end-2` across all templates for consistent RTL support.
- `chore(website)`: **Legacy File Cleanup** — Deleted pre-migration artifacts: `index.html` (62KB), `privacy.html` (30KB), `404.html` (62KB) from repo root.
- `feat(website)`: **PR Build Validation** — Added `.github/workflows/ci.yml` to run `npm run build` on pull requests, catching build failures before merge.
- `fix(website)`: **Emoji Accessibility** — Added `aria-hidden="true"` to decorative emoji icons in use cases cards.

### 📋 Global Compliance Hub
- `feat(website)`: **15+ Regulatory Frameworks** — Expanded the EU AI Act compliance page into a comprehensive Global Privacy & Regulatory Compliance hub covering GDPR, CCPA/CPRA, PIPEDA (Canada), LGPD (Brazil), APPI (Japan), POPIA (South Africa), PDPA (Singapore/Thailand), HIPAA, SOC 2, NIST AI RMF, ISO 42001, UK GDPR, PIPA (South Korea), DPDPA (India), and Australian Privacy Act.
- `feat(website)`: **Compliance-by-Architecture Positioning** — Mapped EDDI's technical platform capabilities (cascade erasure via `DELETE /admin/gdpr/{userId}`, data export, processing restriction, HMAC-SHA256 audit trails, OIDC/Keycloak RBAC) to specific regulatory articles across all 15+ frameworks.
- `feat(website)`: **Compliance Page Visual Redesign** — Replaced wall-of-text compliance page with a card-based grid layout matching the homepage design system: SVG icons in amber-glowing containers, watermark SVGs in card corners, ambient blur glow effects, `border-t border-zinc-800/60` section dividers, and Tailwind utility classes (`rounded-3xl bg-zinc-900/40 backdrop-blur`).
- `feat(website)`: **Compliance Schema Expansion** — Updated the `compliance` object structure across all 11 locale files to support AI governance frameworks, data privacy regulations, industry-specific compliance, and unified API sections.

### 🎯 Positioning Overhaul: Java-Centric → Outcome-Centric
- `feat(website)`: **Strategic Reframe** — Shifted the entire site identity from "Java-native AI middleware" to "self-hosted enterprise AI orchestration platform". Java/Quarkus/JVM demoted from headline identity to supporting "Proven Technology" credibility signals.
- `feat(website)`: **11-Locale Propagation** — Applied the positioning reframe across all 11 locale files (en, de, es, fr, pt, ar, zh, ja, ko, hi, th) with ~200 total string replacements.
- Key messaging changes: "Java-native" → "Self-hosted", "No compiled Java" → "No compiled code", "No recompilation" → "No redeployment", "Enterprise Java teams" → "Enterprise teams", "vs. Spring AI / LangChain4j" → "vs. AI Libraries".
- Performance deep-dive page intentionally retains Java 25/Quarkus/Virtual Threads as the core technical message.

### 📐 Locale Format Harmonization
- `refactor(website)`: **Format Harmonization** — Reformatted all 10 non-English locale files to match `en.ts` multi-line structure. Previously `hi.ts` (16,005 chars/line), `ko.ts` (9,810 chars/line), and `th.ts` (15,163 chars/line) had entire sections crammed onto single lines, making diffs and code review impossible.
- All locale files now use one-key-per-line formatting with consistent indentation. Max line length reduced from ~16K to under 580 chars across all files.

### ⚙️ CI/CD & Deployment
- `feat(website)`: **Astro Version** — Upgraded Astro to version 6.1.3 dependencies.

### 🌐 Internationalization & RTL
- `feat(website)`: **11-Locale Deployment** — Fully translated the entire EDDI marketing site into 11 languages (en, de, es, fr, pt, ar, zh, ja, ko, hi, th) with industry-standard SaaS terminology.
- `feat(website)`: **Hindi & Thai Full Translation** — Replaced English stub content in `hi.ts` and `th.ts` with complete native translations covering all schema keys (nav, common, footer, newsletter, home, gettingStarted, useCases, featuresOverview, and all 11 feature pages).
- `fix(website)`: **7-Locale Translation Regression Fix** — Detected and replaced English-stub locale files for ar, zh, ja, ko, hi, th, pt that were silently importing `en.ts` content, restoring full SEO/GEO indexability for all non-English markets.
- `fix(website)`: **French Locale Parse Error** — Fixed a Unicode curly apostrophe (`'`) in `fr.ts` line 58 that caused esbuild to fail with "Expected `}` but found `orchestration`".
- `feat(website)`: **Astro i18n Routing** — Implemented zero-prefix root for English (SEO preservation) and sub-directory routing for 10 non-English locales (e.g., `/de/`, `/ar/`).
- `feat(website)`: **Arabic RTL Native Support** — Audited and converted all physical CSS properties (left/right/margin/padding) to logical directives (inset-inline-start, margin-inline-start) throughout Tailwind v4 layouts, enabling native `dir="rtl"` structural flipping.
- `fix(website)`: **i18n Syntax Stability** — Resolved build pipeline crashes caused by corrupted array structures (`vsItems`) and missing paragraphs in Japanese, Chinese, Arabic, and Korean localization blocks.
- `feat(website)`: **SEO Localization Tags** — Injected precise `hreflang` headers and `og:locale:alternate` properties dynamically into the `<head>` through cross-locale routing maps.

### 🚀 Starlight → Regular Astro Migration
- `feat(website)`: **Complete Starlight Removal** — Migrated the entire website from the Starlight documentation framework to a standard Astro marketing site. Removed `@astrojs/starlight`.
- `feat(website)`: **Custom Layout System** — Created `BaseLayout.astro` and `FeaturePage.astro`.
- `feat(website)`: **Standalone Components** — Rewrote `Header.astro` and `Footer.astro` as fully standalone components.
- `feat(website)`: **Page Conversion (16 pages)** — Converted all pages from Starlight MDX to regular Astro pages.
- `feat(website)`: **Custom Design Token System** — Replaced all Starlight CSS variables with a custom system supporting dark/light mode via `[data-theme]` selectors.

### 🎨 UI Alignment & Asset Overhaul
- `fix(website)`: **Hero Image Style Consistency** — Regenerated 4 hero images (`hero_memory`, `hero_model_cascading`, `hero_rag`, `hero_scheduling`) that used mismatched color schemes (purple/blue, green, teal, orange/purple) and flat 2D illustration styles. Replaced with dark charcoal background, gold/amber accent, isometric 3D, glassmorphism renders matching the established site aesthetic. Both `.png` and `.webp` variants updated.
- `fix(website)`: **Newsletter Dark Mode Contrast** — Fixed HubSpot newsletter form labels and consent text being unreadable in dark mode. The form renders inside a cross-origin iframe, so parent-page CSS cannot reach it. Solved by injecting theme-aware CSS via HubSpot's `css` parameter at form creation time, and re-creating the form on theme toggle to apply updated styles.
- `fix(website)`: **Checkstyle Copy Reframe** — Removed all "reduced from 697 to 0" historical messaging from all 11 locale files. Replaced with present-state framing ("zero warnings, strict rules enforced on every build"). Marketing copy should describe what IS, not what WAS.
- `feat(website)`: **Graphical Logo Replacement** — Replaced text-based "EDDI" SVG logos (styled `<text>` elements) in the Header and Footer with the actual EDDI graphical logo. Created a white variant for dark mode and a dark (#0f172a) variant for light mode, both theme-switching automatically.
- `feat(website)`: **Color System Synchronization** — Replaced legacy cyan tokens with Tailwind `zinc` and `amber` core semantics to match the EDDI Manager React application.
- `feat(website)`: **Concrete 3D Illustration System** — Exchanged 14 generic legacy abstract images with precise, feature-locked 3D renderings showcasing architectural value props.
- `feat(website)`: **Premium Image Enclosure** — Established a unified glassmorphism wrapper around imagery to broadcast enterprise quality.
- `feat(website)`: **Copy-To-Clipboard Tooling** — Injected a vanilla JS script into the foundational layout to parse `<code>` nodes with a stylized copy action.

### 🔧 Code Review Fixes
- `feat(website)`: **Sitemap Generation** — Installed `@astrojs/sitemap`. Auto-generating `sitemap-index.xml` with locale references.
- `feat(website)`: **Shared CSS Design System** — Extracted hero and button utilities to `global.css`.
- `fix(website)`: **Font Loading Cleanup** — Removed unused Inter font and fixed broken CSS variables.
- `feat(website)`: **Light/Dark Mode Optimization** — Added comprehensive light mode support via CSS-level overrides.

### ⚙️ CI/CD & Deployment
- `feat(website)`: **Automated GitHub Pages Deployment** — Configured an official Astro GitHub Actions workflow (`deploy.yml`) to automatically build and deploy the website via GitHub Pages artifacts upon pushing to `main`.

### Decisions
- Completed the full migration from Starlight to a custom Astro site to achieve full layout control.
- Established a root-English i18n strategy to preserve inbound SEO link juice while offering expanded global reach.
- Adopted GitHub Actions native artifact deployment (`actions/deploy-pages`) over the legacy `gh-pages` branch push.

### Next Steps
- Final review prior to official launch.

