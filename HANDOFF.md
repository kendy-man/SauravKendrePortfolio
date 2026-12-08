# Portfolio V3: build handoff

For: Claude Code
From: Saurav Kendre (designer, owner)
Date: 26 Nov 2026

This file tells you what to build, how it should look and behave, and where the content comes from. The approved designs are in `design-reference/`. Read this whole file before you write any code.

---

## 1. What you're building

A new version of Saurav's portfolio at **kendyux.online**. The site has four page types:

| Route | Page | Status of design |
|---|---|---|
| `/` | Homepage | **Locked.** Build it exactly as designed. |
| `/work` | Work index (every project, filterable) | Approved |
| `/work/<slug>` | Case study (one template, many pages) | Approved structure |
| `/about` | About | Approved |

All four pages share one header, one contact banner and one footer.

**Positioning.** Saurav is a B2B SaaS product designer with B2B and B2C experience. Do not frame him as a "logistics designer" anywhere in the copy, metadata or search index.

**The point of the site.** A recruiter gives the homepage about 30 seconds. Everything is designed to be scanned: claims in headlines, short paragraphs, the same structure on every case study. Keep it that way.

---

## 2. Sources of truth

Use these in this order. When two sources disagree, the higher one wins.

1. **This file.**
2. **`design-reference/*.dc.html`.** Exported from Saurav's design canvas. They hold exact colours, spacing, type and copy (see section 11 for how to read them). They are references to rebuild, not code to ship.
3. **The live design canvas**, for a visual check: https://claude.ai/artifact/TnSR1SmoocBGjQAmMX2hny (Saurav can open it; you may not be able to).
4. **Content from the current live site**, https://kendyux.online. All of its copy lives in one object, `const CONTENT = {...}`, inside `site/index.html` in this repo: person, career, day job projects, studies, skills, "lives", blocks, certificates, and `episodes` (one per case study). Copy text from there. Don't scrape the rendered site.
5. **Images** live in `site/img/` in this repo (`site/img/invoicing/`, `site/img/site/`, `site/img/site/loremiq/`, `site/img/jioevents/`). The résumé is `site/saurav_kendre_resume.pdf`.

If content is missing, **never invent it**. Show a visible placeholder in square brackets, such as `[ADD: impact metric]`, styled so it is obvious on the page. The live site already uses this convention.

---

## 3. Repo, branch and stack

**Repo:** `github.com/kendy-man/SauravKendrePortfolio`. Deployed on Vercel. Today `vercel.json` serves the static folder `site/`, with a rewrite of every path to `/index.html`. The current site is one static `site/index.html` with hash routes (`#/case/<slug>`). An older React site lives on branch `backup/site-v1-2026-11-18`.

**Branch:** work on the existing local branch **`V3`**. Do not touch `main` until Saurav approves a preview deploy.

**Stack (recommended):** [Astro](https://astro.build), static output, with:
- Content collections for case studies (Markdown or MDX with typed frontmatter) and a typed data file for work items.
- Plain CSS, with the design tokens from section 4 as CSS custom properties. No Tailwind needed; the designs use a small, consistent set of values.
- Small vanilla JS (or Astro islands) only where something is interactive: header search, header auto-hide, Work filters, copy-email buttons, the résumé download toast.

Why Astro: real URLs for every case study (better for SEO and sharing than hash routes), shared components, zero JS by default, and it deploys on Vercel with no config.

**If Saurav prefers another stack, ask him before you scaffold anything.**

**When you switch the build:**
- Update `vercel.json`: set the framework, build command and output directory, and **remove the catch-all rewrite**, because real routes replace it.
- Add redirects from the old hash routes where you can. A small script on `/` can map `#/case/<slug>` to `/work/<slug>`, since hash fragments never reach the server.
- Keep `site/` untouched on `V3` until the new build is live, so the old site can be restored.

---

## 4. Design tokens

Define these once, as CSS custom properties. Never hard-code a colour that isn't in this list.

### Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#F5F4EF` | Page background (warm off-white) |
| `--surface` | `#FFFFFF` | Cards |
| `--surface-muted` | `#ECEBE5` | Hover fills, quiet chips |
| `--ink` | `#17181A` | Headings, primary text, dark sections |
| `--text-2` | `#3E4046` | Body text |
| `--muted` | `#5B5D63` | Labels, captions, meta |
| `--border` | `#E4E2D9` | Card borders |
| `--divider` | `#D9D7CE` | Rules, outline buttons on light |
| `--accent` | `#2B45D4` | Cobalt: primary buttons, links, highlights |
| `--accent-hover` | `#1A2E9E` | Link and button hover |
| `--accent-tint` | `#E9ECFB` | Accent panels, active chips |
| `--dark-border` | `#34363B` | Borders on dark sections |
| `--dark-text` | `#F5F4EF` | Body on dark |
| `--dark-text-2` | `#C9CAC4` | Secondary on dark |
| `--dark-muted` | `#9FA0A6` / `#B9BAB4` | Labels on dark |

**Work categories.** Each category has its own colour, used on tabs, cards and list rows:

| Category | id | Tint | Ink | Line | Dot |
|---|---|---|---|---|---|
| Product case studies | `product` | `#E9ECFB` | `#3A4BB0` | `#8C9AE8` | `#2B45D4` |
| Focused UX work | `focused` | `#EFE9DD` | `#6B5A3A` | `#B9A57E` | `#A8884E` |
| Consumer work | `consumer` | `#F6E4E4` | `#7A3E44` | `#D29AA0` | `#C0606A` |
| Research & exploration | `research` | `#E2ECE6` | `#355C47` | `#8DB39C` | `#4E8A66` |

### Type

Load the three families from Google Fonts, or self-host them for performance.

| Role | Family | Weights |
|---|---|---|
| Headings, big numbers | Inter Tight | 500, 600, 700 |
| Body, UI | Inter | 400, 500, 600 |
| Eyebrows, labels, counts | JetBrains Mono | 400, 500 |

| Style | Spec |
|---|---|
| H1 | Inter Tight 600, `clamp(34px, 4.6vw, 60px)`, line-height 1.04, letter-spacing -0.03em |
| H2 (section title) | Inter Tight 600, 32px, letter-spacing -0.02em |
| Card title | Inter Tight 600, 22px (19px on small cards) |
| Body | Inter 400, 16px, line-height 1.6 |
| Lede | Inter 400, 17 to 19px, colour `--text-2`, max-width about 680px |
| Eyebrow / label | JetBrains Mono, 12px, uppercase, letter-spacing .06em, colour `--muted` |

### Layout, shape, motion

- **Container:** max-width 1240px, side padding 32px (20px below 600px).
- **Section rhythm:** about 88px between major sections, 24px between related blocks.
- **Radii:** large cards 20px, small cards 18px, panels and banners 24px, buttons and chips 999px (pill).
- **Buttons:** pill shape, at least 44px tall, 22px side padding, 15px text weight 500. Primary is `--accent` with white text; secondary is a 1px `--ink` outline that fills `--ink` on hover.
- **Card hover:** `translateY(-3px)` plus `box-shadow: 0 12px 32px rgba(23,24,26,.08)`, 0.2s ease. The round arrow on a card fills cobalt and nudges right on hover.
- **Breakpoints:** 1024px (header and Work toolbar collapse), 900px (Work list rows simplify), 600px (tighter padding).
- **Motion:** honour `prefers-reduced-motion: reduce`, with no transforms and no smooth scrolling.

---

## 5. Global rules

**Consistency.** Every page uses the same shared components. There are never hand-made copies of the header, footer, contact banner, cards, chips or buttons. If a page needs a variation, add a prop to the shared component.

**Accessibility (WCAG 2.1 AA):**
- Use real `<a href>` for navigation and `<button>` for actions. Never put click handlers on divs.
- Touch targets are at least 44px.
- Text contrast is at least 4.5:1, including the small mono labels.
- Focus is always visible.
- Icon-only buttons get an `aria-label`. Decorative SVGs get `aria-hidden="true"`.
- Images get real alt text, and decorative ones `alt=""`.
- Never use colour as the only signal. Pins and tags also say their meaning in words.

**Dark sections.** Any full-width section with a dark background gets `data-nav-dark="true"`. The header switches to its dark variant while that section sits under it.

**Copy rules (Saurav's voice):**
- First person, plain words, short sentences.
- **No em dashes anywhere.**
- No invented metrics or quotes.
- Show seniority through the quality of the thinking, never by claiming it.

**Performance targets:** Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO, on mobile, for every page type. Use responsive images (`srcset`, WebP or AVIF, width and height set, lazy-load below the fold), and no layout shift.

**SEO and meta:** each page gets its own title, description and Open Graph image (reuse `site/og.png` as the default). Add a sitemap and canonical URLs.

---

## 6. Shared components

### 6.1 Header (`design-reference/Header.dc.html`)

A fixed bar, 64px tall, with a 64px spacer so content starts below it. Inner content uses the 1240px container.

**Look:**
- Translucent background `rgba(245,244,239,.72)` with an 18px backdrop blur. The tint and blur fade out below the bar through a gradient mask, so content passing underneath blends in instead of cutting off.
- Over a `data-nav-dark` section it switches to dark: dark tint, light text, a light outline on the search field, and a light CTA.
- `flush` prop: a solid background with no fade. Use it when a sticky bar sits directly under the header (the Work filter bar).

**Desktop (1024px and up), left to right:**
- Logo text **"Kendre."** (Inter Tight 700, 17px). Links home.
- Search field, up to 440px wide. Placeholder: *Search work, metrics, sections, or "get help"*.
- Links: Home, Work, About. The current page is underlined (2px, offset 6px) and has `aria-current="page"`.
- Résumé button: dark pill with a download icon. It downloads `SauravKendre_UX_Resume.pdf` and shows a small toast ("Résumé of Saurav Kendre is downloading", with a "Download again" link).

**Below 1024px:** logo, then icon buttons for search, résumé and menu.
- Tapping search expands the field across the whole bar, with a Cancel button.
- The menu opens a panel with Home, Work, About and a full-width "Download résumé" button.

**Props:**
- `page`: `home`, `work`, `case` or `about`. Sets which link is current and where links point. On case study pages, Work shows as current. Off the homepage, links to homepage sections go to `/#section`.
- `flush`: boolean.
- `autoHide`: boolean. **On for case study pages only.**

**Auto-hide behaviour (case study pages):**
- Scrolling down more than 6px, once past 80px from the top, slides the header up out of view (`translateY(-110%)`, 0.3s ease).
- Any upward scroll of more than 6px brings it back.
- It always shows within 80px of the top, while search or the menu is open, and whenever focus is inside it.
- With reduced motion, it hides and shows instantly.

**Universal search.** This is a feature in its own right, so build it properly.
- **Why it exists:** a visitor knows nothing about the sitemap. Most won't search, but the interested ones should be able to find anything. It is also proof of craft for designers who open it.
- **What it searches:** everything, including work not shown on the homepage. That means case studies, focused UX, consumer work, research and exploration, metrics, experience and education, pages, and homepage sections. Build the index at build time from the content collections, and include keywords per item. `Header.dc.html` → `index()` has the current list and keywords to start from.
- **Category queries:** typing a type name ("case study", "metrics", "research", "section", "page") returns every item of that type.
- **Help intent:** "get help", "contact", "hire", "email", "resume", "linkedin" and similar show a **Get in touch** card. It holds the email with a Copy button, LinkedIn, résumé download and "Mumbai, India (IST, UTC+5:30)".
- **Empty state:** "Try searching for" chips (Invoicing, SLA, Eye-tracking, Control Tower, Get help, Résumé), plus a "Jump to a section" list.
- **No results:** "Nothing on this site matches '…'", a line of help, and a "Show contact details" button. Never a dead end.
- **Results:** grouped by type and ordered by relevance, with matched text highlighted. Each row shows an icon, title, one-line description and a kind label: "Opens ↗" for external links, "On home" for homepage sections searched from another page, "Download" for the résumé.
- **Keyboard:** ↑ ↓ to move, Enter to open, Esc to close. Hovering a row also moves the selection. On the Work page, picking a work item resets the filters, scrolls to its card and highlights it.
- **Accessibility:** the input is `role="combobox"` with `aria-expanded` and `aria-controls`. A backdrop button closes the panel.

### 6.2 Contact banner

A cobalt panel (radius 24px, padding `clamp(32px, 4.5vw, 56px)`).
- Headline: "Have a product that should be simpler than it is? Let's talk."
- Buttons: **Email ↗** (white pill) and **LinkedIn ↗** (white outline). The About page also has **Copy email**, which shows "Email copied" for 2 seconds.
- It appears at the end of every page.

### 6.3 Footer

A single row: "© 2026 Saurav Kendre · Mumbai" on the left, "kendyux.online" on the right. Text is 14px, `--muted`. Use the current year.

### 6.4 Smaller shared pieces

- **Eyebrow label:** see the type table in section 4.
- **Tag chips over images:** 12px, `rgba(255,255,255,.9)` background, pill, top-left of a card image.
- **Product card:** image on top, then eyebrow, title, a round arrow button and a two-line description.
- **Featured card:** the same content, laid out horizontally.
- **Focused card:** eyebrow, title, a **Problem** line and an **Impact** line, then "Read →" or "Prototype ↗".
- **Research card:** dark variant with an image slot on top.
- **Outline "Explore" button:** sits beside section titles and links to `/work`, pre-filtered where it makes sense.

---

## 7. Pages

### 7.1 Homepage `/` (LOCKED)

Rebuild `design-reference/Homepage.dc.html` exactly: same order, copy and sizes. Only change it if Saurav asks.

1. **Hero.** Eyebrow "Saurav Kendre · Lead Product Designer · 6 years". H1 "I make complex B2B software feel as easy as a good consumer app." One intro paragraph. CTAs: **See selected work** and **Download résumé**, with no icons.
2. **Where I add the most.** Four strengths (Complex workflows, All-day dashboards, AI in the workflow, Research to decision), each with links to proof.
3. **Product case studies.** AI Insights as a full-width featured card, then Invoicing and Control Tower as two cards. Plus an Explore button. No success metrics on cards.
4. **Focused UX work.** Three cards: Cost Updating, Estimated shipping cost, Barcode template. Plus Explore.
5. **Consumer work.** Tira Beauty and JioStream Studio. Plus Explore.
6. **Research and practice.** A dark section (`data-nav-dark`) with three cards (Prime Video SUS 38.5 → 92.0, sabzi study, garage fieldwork). Plus Explore.
7. **About** (short), with Experience and Education lists.
8. Contact banner, then footer.

At most three items per work section. Every Explore button goes to `/work`.

### 7.2 Work index `/work`

Rebuild `design-reference/Work.dc.html`. The header is in `page="work"` mode with `flush`.

- **Hero.** Eyebrow, H1 "Everything I've worked on, big and small.", and one paragraph.
- **Sticky toolbar**, sitting just under the header and staying on one line at every width. It holds:
  - Category tabs: All, Product, Focused UX, Consumer, Research & exploration. Each tab has its colour square and a count.
  - A **Filters** toggle.
  - A **Grid/List** switch.
- **Below 1024px:** the tabs become a dropdown (with colour squares and counts), and Filters shows only its icon plus a count badge.
- **Filters row.** Open by default on desktop, closed on smaller screens. It holds:
  - Topic chips: multi-select, with live counts, disabled when they would return nothing.
  - Context: All, B2B, B2C, Academic.
  - Sort: Curated, Quick reads first, Full case studies first, A to Z.
  - Active filters show as removable pills, with "Clear all".
- **Results.** With All + Curated, items are grouped by category under coloured headings. Any other combination shows one flat list. Grid shows cards; List shows numbered rows with columns for number, thumbnail, title, category, context and format. Rows simplify below 900px.
- **No page-level search.** The header search covers it.
- **URL state.** Sync filters to query params (for example `/work?cat=focused&topic=workflows`), so filtered views can be shared and Explore buttons can deep-link.
- **Data.** Move the 17 items in `Work.dc.html` → `items()` into a typed data file, or derive them from the case study collection. Each item has: id, category, title, context, where, format, topics, a short description, an outcome (optional), a cover image, and a link (internal slug or external prototype URL, with an `external` flag).

### 7.3 Case study `/work/<slug>`: the template

Build **one** template that every case study uses. Saurav approved this structure, from `design-reference/CaseStudy.dc.html`, because the same order on every page makes case studies easy for recruiters to read. Don't add or reorder sections. He'll refine each case study once they're all migrated.

The header is in `page="case"` mode with **`autoHide` on** (section 6.1).

1. **Back link.** A pill button **"← All work"**, just below the header and above the hero. It links to `/work`.
2. **Hero.**
   - Eyebrow, for example "B2B SaaS · Finance · Case study".
   - H1: a claim, not just a project name. For example "Shipping GST-ready invoicing by deciding what v1 would not do". Size `clamp(36px, 5vw, 68px)`, max-width 960px.
   - One intro paragraph, 19px, max-width 680px.
3. **Facts row.** Four cells between top and bottom rules: Role, Team, Timeline, Platform. Each has a mono label over a value.
4. **Hero shot.** A wide image (about 16:8, radius 24px).
5. **The challenge.** Two columns: H2 on the left (about 1/3), body on the right (about 2/3). They stack on small screens.
6. **Key decisions.** A stack of numbered white cards. Each has a big cobalt number (01, 02, 03), an H3 and a paragraph naming the trade-off.
7. **Process.** A grid of images (3 across, 4:3, radius 16px) with captions.
8. **Results.** A full-width dark band (`data-nav-dark="true"`): H2 on the left, metrics on the right. Each metric is a big Inter Tight 40px number over a muted label. **Real numbers only.** If there's no data yet, say what is being measured instead.
9. **What I'd do differently.** Two columns, the same as The challenge.
10. **Next case study.** A full-width link row: the label "Next case study" and the next title in 32px with →.
11. Contact banner, then footer.

**Case study content model** (frontmatter, typed in the collection schema):

```yaml
slug: invoicing-0-to-1
title: "Shipping GST-ready invoicing by deciding what v1 would not do"
shortTitle: "Invoicing, scoped to ship"   # used on cards and in search
category: product            # product | focused | consumer | research
context: b2b                 # b2b | b2c | academic
where: LogiNext
format: Case study           # Case study | Short read | Study | Overview | Design exercise | Concept
eyebrow: "B2B SaaS · Finance · Case study"
intro: "..."
facts: { role: "...", team: "...", timeline: "...", platform: "..." }
cover: ./img/simulator.webp
coverAlt: "..."
topics: [Finance and tax, Workflows]
chips: [0 to 1, Tax compliance, Sole designer]   # tag chips on cards
keywords: [invoice, gst, e-way bill, irn, ...]   # for universal search
challenge: "..."             # or a Markdown section
decisions: [{ title, body }, ...]
process: [{ src, alt, caption }, ...]
results: [{ value, label }, ...]   # leave empty to show the "measuring" message
differently: "..."
next: control-tower           # slug of the next case study
```

Use a Markdown body for long-form text where it reads better, but keep the section order fixed in the layout.

### 7.4 About `/about`

Rebuild `design-reference/About.dc.html`. The header is in `page="about"` mode.

1. **Hero.** Two columns.
   - Left: eyebrow "About · Saurav Kendre", H1 "A product designer who doesn't sit still well.", an intro paragraph, the buttons **Get in touch** and **Download résumé**, and a row of jump links (How I work, Career, Right now, Off the clock, Where I'm headed).
   - Right: the portrait cut-out on an `--accent-tint` panel, bottom-aligned, with a "Mumbai, India" tag.
2. **Quick facts.** Four cards: 6 years, B2B + B2C, 4 companies, IDC IITB.
3. **How I work.** Three principle cards (each with "Seen in: …") plus a dark card for "My one rule".
4. **Career.** A timeline of rows: years | company + role | what I did + skill. The order is LogiNext, Jio Platforms, Impact App, Horizon Branding, then IDC, IIT Bombay as the last row. **The current role gets only a small "Current" label, with no box around the row.**
5. **Right now.** Two columns: At LogiNext and At IDC, IIT Bombay. Then skill chips and a certificates list.
6. **Testimonial.** The Parth Anjaria quote on an accent-tint panel.
7. **Off the clock.** Photo cards (photography, Gabriel the cat, cycling) and text cards (Vibecoder, Debater, YouTube with a channel link, On the screen).
8. **Where I'm headed.** A dark card next to a "What I'm working on in myself: Focus." card. *Saurav may remove this section. Build it as its own component so it's easy to drop.*
9. Contact banner (with Copy email), then footer.

**About images** (in `site/img/site/`): `about-me-photo.webp`, `photography-sample.webp`, `gabriel-1.webp`, `cycling-photo.webp`.

---

## 8. Content: what to migrate from where

The live site's `CONTENT` object in `site/index.html` has:

| Live key | Goes to |
|---|---|
| `person` (name, role, now, location, email, linkedin, resume, youtube, instagram, portrait, story) | Header help card, About hero, contact banner, footer, meta |
| `career`, `study` | About → Career |
| `day`, `weekend` | About → Right now |
| `skills`, `certs` | About → Right now |
| `lives` | About → Off the clock |
| `blocks` (one rule, said about me, focus, Gabriel, where I'm headed) | About |
| `episodes` (EP.01 onward: slug, title, company, role, duration, hook, stat, cover) and the case content further down | Case study collection and Work items |

**Case studies on the live site:** invoicing-0-to-1, maxiq-revenue-workspace, intuitive-cost-updating, amazon-prime-cancellation, help-centre-redesign, jioevents-revamp, jiostream-studio, pret-a-manger, pret-loyalty.

**Rules for migrating content:**
- Map each live case into the template in section 7.3. The live cases have more sections (journeys, iterations with pins, tables). Fold that material into Challenge, Key decisions, Process and Results. **Don't drop facts, and don't add new ones.**
- **Naming:** the live site calls the take-home "MaxIQ Revenue Workspace", while the design calls it "LoremIQ revenue workspace". Ask Saurav which name to use before publishing.
- **Missing pages:** the design lists items that have no case study on the live site yet: AI Insights, Control Tower, Tira Beauty, the sabzi study, the garage fieldwork, dark patterns, claims console and Cadence. Give each one a page from the template, filled with `[ADD: …]` placeholders, so the structure is ready for Saurav to fill.
- **Prototype links:** Estimated shipping cost, Barcode template and Colour picker link out to Figma Sites prototypes (URLs are in `Work.dc.html`). They open in a new tab and are marked ↗.
- **Contact details:** email is `sauravsunilkendre@gmail.com` (public on the live site). Use it everywhere the designs show `[YOUR EMAIL]`. LinkedIn is `https://www.linkedin.com/in/sauravkendre`.
- **Experience:** "6 years" is the agreed figure. The live site says "5+", so replace it.

---

## 9. Build order

1. **Scaffold.** Set up Astro on `V3` with the tokens, fonts, base layout and Vercel config.
2. **Shared components:** header (without search at first), contact banner, footer, buttons, chips, cards.
3. **Homepage**, exact to the design. Get Saurav's sign-off on a Vercel preview before moving on.
4. **Case study template**, plus the Invoicing case migrated in full. Sign-off.
5. **Remaining case studies** migrated, plus placeholder pages for the missing ones.
6. **Work index**, with filters, URL state, and grid and list views.
7. **About.**
8. **Universal search**, built across all content, with keyboard support.
9. **Polish:** auto-hide header, dark-section header switching, résumé toast, redirects from old hash routes, meta and OG, sitemap, a 404 page in the same style.
10. **QA** (section 10), then ask Saurav before merging to `main`.

Commit in small steps with clear messages. Show Saurav a preview link at each sign-off point.

---

## 10. Definition of done

- [ ] Every page matches its design reference at 1440px, and works at 1024, 768 and 390px with no horizontal scroll.
- [ ] Header: current page marked; search works on every page; header switches over dark sections; auto-hide works on case studies only; résumé downloads with the toast.
- [ ] Work: tabs, topic, context and sort filters, grid and list views, and URL params all work together. Picking an item from search highlights its card.
- [ ] Every case study follows the template order exactly. No invented numbers. Placeholders are visible.
- [ ] Keyboard-only run-through of every page passes: visible focus, logical order, no traps, and search fully usable by keyboard.
- [ ] Lighthouse mobile 95+ on all four categories for Home, Work, one case study and About.
- [ ] No console errors. No layout shift from images or fonts.
- [ ] Old `#/case/<slug>` links land on the right new page.
- [ ] Copy check: no em dashes, nothing calling Saurav a "logistics designer", and the email and LinkedIn are correct everywhere.

---

## 11. Reading the design reference files

The `.dc.html` files come from Claude's design canvas. They are plain HTML with a small template layer on top:
- Inline `style="…"` attributes hold the exact values. Read them for spacing, sizes and colours.
- `<helmet><style>` holds page-level CSS: hover states, media queries, shared classes.
- `{{name}}` is a value or handler from the component's `renderVals()` in the `<script type="text/x-dc">` block at the bottom.
- `<sc-for list="{{items}}" as="it">` repeats markup. `<sc-if value="{{cond}}">` renders conditionally.
- `<dc-import name="Header" page="…">` mounts `Header.dc.html` with those props. Kebab-case attributes become camelCase props (`auto-hide` becomes `autoHide`).
- Links between artboards use file names. Map them as follows:

| File name | Route |
|---|---|
| `Homepage.dc.html` | `/` |
| `Work.dc.html` | `/work` |
| `CaseStudy.dc.html` | `/work/<slug>` |
| `About.dc.html` | `/about` |
| `#id` | in-page anchors |

- Image sources like `/_blob/…` are canvas uploads. Use the matching files from `site/img/` instead:

| Blob id (prefix) | Repo file |
|---|---|
| `e057d50a…` | `site/img/site/about-me-photo.webp` |
| `e14f3ed2…` | `site/img/site/photography-sample.webp` |
| `c4ab6eaf…` | `site/img/site/gabriel-1.webp` |
| `65b469b3…` | `site/img/site/cycling-photo.webp` |
| `a713893c…` | `site/img/invoicing/simulator.webp` |
| `d570eb5c…` | `site/img/invoicing/create-v1.webp` |
| `c19fa538…` | `site/img/invoicing/create-final.webp` |
| `a7ecaf62…` | `site/img/invoicing/detail-v1.webp` |
| `4dd77f22…` | `site/img/invoicing/detail-final.webp` |

- Grey dashed boxes with text like "Screenshot: invoice builder" are image slots. Fill them from `site/img/` where a matching image exists. Otherwise keep a styled placeholder.

---

## 12. Open questions for Saurav

Ask these when they come up. Don't guess.

1. **Stack:** Astro, as recommended, or another stack?
2. **Take-home name:** MaxIQ or LoremIQ?
3. **Homepage metrics:** which case study does each belong to? They are +67% feature adoption, SLA adherence 73% → 88%, and idle field workforce 21% → 13%.
4. **About:** keep or drop "Where I'm headed"?
5. **Next case study order:** what order should the "Next case study" links follow?
6. **Skim/Full toggle:** an earlier case study exploration had one. It is **not** in the approved template. Don't build it unless Saurav asks.
