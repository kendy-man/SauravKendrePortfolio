---
# Copy and figures from Nexus_DWA_Case_Study.zip (8 Dec 2026), as supplied, on the case template.
# Case study 1 of 3 in the Nexus series. The supplied page renders live Nexus components
# (X-ray, brand colour switch, live Table); that version is kept at /interactive/nexus-design-system.html
# and linked from the hero.
shortTitle: Nexus design system
category: product
context: b2b
where: LogiNext
format: Case study
topics: [Design systems]
chips: []
keywords: [nexus, design system, dispatcher webapp, dwa, tokens, semantic tokens, components, atoms, molecules, organisms, templates, audit, conflict register, ant design, antd, storybook, production css, figma library, readme, governance, decision record, contrast, typography, table]
description: "I rebuilt the Dispatcher WebApp's design system from the shipped product: production copied exactly, every change made on record, and 314 components that are now the only way a DWA screen gets built."

kicker: "LogiNext · Design system · Case study 1 of 3"
title: "Nexus: one design system behind every Dispatcher WebApp screen"
subtitle: "Dispatchers spend their whole shift in DWA. I rebuilt its design system from the shipped product: production copied exactly, every change made on record, and 314 components that are now the only way a DWA screen gets built."
readTime: { skim: "3 min", full: "9 min" }
stats:
  - { value: "314", label: "components, atoms to organisms" }
  - { value: "277", label: "colour tokens, 142 of them semantic" }
  - { value: "23", label: "text styles, no hand-set sizes" }
  - { value: "20", label: "page templates covering every DWA area" }
facts:
  - { label: "Role", value: "Product designer" }
  - { label: "Team", value: "Mostly solo" }
  - { label: "Product", value: "Dispatcher WebApp (DWA)" }
  - { label: "Year", value: "2026" }
links:
  - { label: "Interactive version", href: "/interactive/nexus-design-system.html" }
# The hero renders Order › All Orders live from the Nexus library, with the X-ray.
# The cover screenshot is the same screen: it shows until the library loads.
cover:
  src: img/nexus/listview.webp
  alt: "Order › All Orders, built from the Nexus library: page header and a full-width table"
hero:
  type: nexusXray
  caption: "Order › All Orders is rendered live here from the Nexus React library, with the same tokens and Roboto files as the Figma library. Turn on the X-ray to see what it's made of. Rows are QA sample data."

chapters:
  - id: problem
    nav: The problem
    kicker: The problem
    title: "The screens looked consistent, but none of the parts were ours"
    lede: "DWA is LogiNext's dispatcher console: orders, trip planning, the live map, settings. When invoicing was built on top of it under a two-month client deadline, I handed off every flow in about ten days on Ant Design. The speed worked. Then I audited the file, instance by instance, through the Figma Plugin API."
    skimNote: "In Full: the 51 flags in the conflict register, and what they were."
    blocks:
      - type: text
        paras:
          - "The audit pointed past invoicing. **DWA had no single source of truth.** The real values lived in production CSS, an internal Storybook and a Figma library, and they didn't always agree. So instead of patching invoicing, I rebuilt the system underneath it."
      - type: stats
        full: true
        title: "51 flags in the conflict register"
        items:
          - { value: "8", label: "Blocker" }
          - { value: "15", label: "High" }
          - { value: "19", label: "Medium" }
          - { value: "9", label: "Low" }
      - type: table
        full: true
        cols: [Finding, Evidence]
        rows:
          - ["**Two primary colours**", "Ant blue #1890FF on live screens next to LogiNext purple #6F0881"]
          - ["**Wrong library version**", "The blue seed and a 2px radius on 203 nodes are Ant Design 4 defaults, but the build targets antd 5. I worked this out from the values, since the labels said nothing."]
          - ["**No local system**", "0 components, 0 variables, 0 styles. 698 instances pointed at 100 remote components."]
          - ["**Hand-built fields**", "Form fields assembled by hand, competing with the library's own inputs"]
          - ["**Token gaps**", "Colour, type, sizing and shadow existed. Spacing, radius and motion didn't."]

  - id: rules
    nav: Four rules
    kicker: Principles
    title: "Four rules settled the arguments"
    lede: "I'm mostly a solo designer, so I can't settle things in meetings. I wrote these down first and used them for each call, from a hex value to whether a component should exist."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "Production is the spec", body: ["Copy what ships before improving it. Developers trust a system that matches the CSS they already wrote."], foot: "Table text stays `#333` instead of the system black." }
          - { title: "Tokens name the job", body: ["Components reference `action-primary-bg`, never `purple-500`. A rebrand changes one mapping, and nobody hunts through screens."], foot: "12 semantic tokens point at one purple." }
          - { title: "Decide once, on record", body: ["Each departure from production gets an ID, an owner and a date, so nobody argues it again on the next screen."], foot: "HD-01: Nexus purple is the colour authority. The Ant blue is residue." }
          - { title: "Components document themselves", body: ["Each one ships a README with its contract, production metrics, tokens, accessibility notes and the drift still open."], foot: "Table: \"production divider ≈ #E0E0E0 vs divider #E5E5E5\"." }

  - id: mirror
    nav: Mirror first
    kicker: The approach
    title: "Mirror first. Normalise only on record."
    lede: "I started from production instead of an ideal. I reproduced it exactly, flaws included, and change things one recorded decision at a time. I kept even a contrast failure as shipped, and its token now carries the warning and a usage rule."
    skimNote: "In Full: five places where production was kept exactly, and why."
    blocks:
      - type: table
        full: true
        cols: [Where, Production, In Nexus, Why it stays]
        rows:
          - ["Table text", "#333", "`text-table` → `grey-750`", "Dispatchers read the grid all day. Matching production means no visible shift when screens migrate."]
          - ["SLA neutral badge", "#A5A5A5", "`grey-390`", "Two units off `grey-400`. Kept exact by decision instead of snapped to the scale."]
          - ["Warning text", "3.54:1", "`status-warning-fg`", "Below 4.5:1. Kept as shipped, with a rule: pair it with an icon or a word."]
          - ["Toolbar meta", "3.73:1", "`text-table-meta`", "Scoped to pagination and counts. Never body copy."]
          - ["Off-scale sizes", "15px", "`size-14`", "Snaps to the nearest lower step. One rule, no case-by-case rounding."]

  - id: sources
    nav: Three sources
    kicker: Sources of truth
    title: "Three sources of truth, merged into one record"
    lede: "Each source caught something the others missed. The Figma file had structure, production had the real values, and the live product had components nobody had ever drawn."
    skimNote: "In Full: the drift I log instead of hiding."
    blocks:
      - type: points
        cols: 3
        items:
          - { tag: "269", title: "From the Figma library", body: ["Each library component that exists in production, organised Atoms → Molecules → Organisms, plus Icon."] }
          - { tag: "45", title: "Crawled from the live product", body: ["Three crawls of the QA environment: header panels and Control Tower, then forms, detail pages, reports and payments, then a coverage-driven sweep."] }
          - { tag: "100%", title: "Values from production CSS", body: ["Colours, radii, shadows and type read from the shipped stylesheet. Weights map 100 → Regular, 500–600 → Medium, 700–800 → Bold."] }
      - type: callout
        body: "**314 components** in one Nexus library, each with a README written from the component's Figma description."
      - type: text
        full: true
        title: "Drift I log instead of hiding"
        paras: ["When sources disagree, the component's README says so under \"Open in the file\". I don't smooth anything over."]
      - type: list
        full: true
        items:
          - "Table divider: production ≈ #E0E0E0, Nexus `divider` is #E5E5E5"
          - "Table card: production applies its shadow twice, so it renders heavier"
          - "Toolbar view actions: 25px circles in production, Nexus reuses a 24px square Tertiary S"
          - "Legacy form fields: 40px with a #979797 border, against Input Field's 42px. New work uses Input Field."
          - "`order-attempted` aliased to `grey-500` until the production value is confirmed"

  - id: tokens
    nav: Tokens
    kicker: Tokens
    title: "Tokens name the job a colour does"
    lede: "Three layers, pointing one way. 135 primitives exist so 142 semantic tokens have something to point at. Components bind to the semantic layer and nothing else. Change the primitive below and the live components on this page follow, including the screen at the top."
    blocks:
      - type: nexusBrand

  - id: domain
    nav: Logistics colours
    kicker: Domain tokens
    title: "Logistics gets its own colour vocabulary"
    lede: "A generic kit gives you success, warning and error. A dispatcher needs unassigned, assigned, in transit, picked up, delivered, cancelled and attempted, plus order-type badges and SLA states. They drive map pins, legends, timelines and live cards, so I made them first-class tokens, each with its own contrast note."
    blocks:
      - type: chips
        items: ["Unassigned · `order-unassigned-fg`", "Assigned · `order-assigned-fg`", "In transit · `order-in-transit-fg`", "Picked up · `order-picked-up-fg`", "Delivered · `order-delivered-fg`", "Cancelled · `order-cancelled-fg`"]
      - type: callout
        body: "In transit is 2.58:1 on white, so its token says: markers and dots only, never small text. **Status colour never carries meaning alone.**"

  - id: type
    nav: Type
    kicker: Typography
    title: "Density is a type decision"
    lede: "DWA is table-first, so I tuned the scale for dense grids. It has 23 styles, and anything off-scale binds to the nearest lower step."
    skimNote: "In Full: the six styles that carry most screens."
    blocks:
      - type: table
        full: true
        cols: [Style, Size, Used for]
        rows:
          - ["`heading-xl`", "24/32 Bold", "Page titles"]
          - ["`heading-lg`", "20/28 Bold", "Section and modal titles"]
          - ["`body-md`", "14/20", "The default: body, form values"]
          - ["`body-sm`", "13/18", "Compact tables, secondary text"]
          - ["`body-xs`", "12/16", "Dense tables, tooltips, form labels"]
          - ["`code-md`", "14/20 Mono", "IDs and coordinates"]
      - type: points
        cols: 3
        items:
          - { title: "Two dense steps", body: ["12/16 and 13/18 give dense and compact tables without dropping below a readable size."] }
          - { title: "Mono for IDs", body: ["Fixed-width digits line up, so similar order IDs and coordinates are easier to tell apart."] }
          - { title: "Roboto everywhere", body: ["Production uses Gotham Rounded, which isn't available in Figma. Roboto stands in across all files and tools."] }

  - id: table
    nav: The Table
    kicker: Components
    title: "The rules live inside the component"
    lede: "The Table is the most-used organism in DWA. Order lists run past 20 columns and carry more than six actions. An Actions column would scroll out of view with everything else, so actions belong to the selection, in the toolbar, and the columns hold data."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "Actions follow the selection", body: ["With nothing selected, the bulk-action group sits at 40% and is disabled. Select a row and it wakes up, with \"N Selected\" before the pager."] }
          - { title: "Filters sit in the column", body: ["Search and select filters live under each header instead of a separate panel."] }
          - { title: "Empty cells stay blank", body: ["No dash, no N/A. Detail pages say \"Not Available\" instead."] }
          - { title: "Selection is a tint", body: ["A selected row takes `surface-brand-subtle`. The selection column stays sticky while the grid scrolls sideways."] }

  - id: copy
    nav: Copy
    kicker: Content
    title: "Copy is specified like a component"
    lede: "Plain operational English for logistics staff: name the object and the action, with no marketing tone and no exclamation marks. The confirmation rule is a UX decision. Ask first, then state the consequence, so the user sees the irreversible part."
    skimNote: "In Full: the six copy patterns, with examples."
    blocks:
      - type: table
        full: true
        cols: [Pattern, Rule, Example]
        rows:
          - ["Validation", "One sentence, full stop", "Order Type is mandatory."]
          - ["Confirmation", "Ask, then state the consequence", "You can't undo this action."]
          - ["Success toast", "Past tense, no full stop", "Order created successfully"]
          - ["Empty state", "Name the state, offer a way out", "No Data Available · Clear Filters"]
          - ["Units", "In parentheses after the label", "Weight (Kg), Service Time (mins)"]
          - ["Required", "A spaced asterisk", "Customer ID *"]
      - type: callout
        body: "The empty state offers **Clear Filters** or **Change Date Range**, because the most common cause of an empty list is the user's own filters."

  - id: templates
    nav: Templates
    kicker: Templates
    title: "Twenty templates across the product"
    lede: "Each template is composed only from Nexus components, drawn at the Figma template width of 1464. A new screen starts from one of these, so a designer or a developer begins with the right frame, gutters and card rhythm instead of a blank page."
    blocks:
      - type: carousel
        note: "Rendered from the library with QA sample data"
        label: "Templates gallery"
        items:
          - { src: img/nexus/listview.webp, alt: "List View template", caption: "**List View.** Order › All Orders: page header and a full-width table" }
          - { src: img/nexus/liveops.webp, alt: "Live template", caption: "**Live.** The live map with order and fleet panes, no page header" }
          - { src: img/nexus/tripplanning.webp, alt: "Trip Planning template", caption: "**Trip Planning.** Planning table beside the map, wizard footer pinned" }
          - { src: img/nexus/detailview.webp, alt: "Detail View template", caption: "**Detail View.** Order history: milestone timeline, tabs and map" }
          - { src: img/nexus/formpage.webp, alt: "Order Form template", caption: "**Order Form.** All sections in one card, split by section headers" }
          - { src: img/nexus/settingspermissions.webp, alt: "Settings › Permissions template", caption: "**Settings › Permissions.** Access profile editor, crawled from the live product" }
          - { src: img/nexus/settingsconfighub.webp, alt: "Settings › Configuration hub template", caption: "**Settings › Configuration hub.** Crawled from QA, now a template" }
          - { src: img/nexus/saptiers.webp, alt: "Service Area Profile template", caption: "**Service Area Profile.** Promoted from the SAP pilot" }
          - { src: img/nexus/walletbalance.webp, alt: "Wallet Balance template", caption: "**Wallet Balance.** Promoted from the Shipper Payments pilot" }

  - id: governance
    nav: Governance
    kicker: Governance
    title: "How I keep it from drifting again"
    lede: "People work around a system when the rules for changing it are vague. So I specified how Nexus changes as tightly as the components."
    skimNote: "In Full: how a new component earns its place, and the pilots before rollout."
    blocks:
      - type: cards
        items:
          - { label: "HD-01", tone: accent, title: "Colour authority", body: "Nexus tokens are authoritative for colour. The Ant blue came from an incomplete repaint, so we removed it instead of tokenising it." }
          - { label: "HD-02", tone: accent, title: "Build target and radius", body: "Invoicing builds on antd 5 with radius 0. That's neither an antd default nor in Nexus, so the record is the only authority." }
          - { label: "HD-03", tone: accent, title: "Detachments", body: "None of the detached instances were intended local variants. Re-attach them to the library instead of preserving the drift." }
      - type: steps
        full: true
        title: "A new component has to earn its place"
        items:
          - { title: "Screens use library components only", where: "No local one-offs on a delivery page." }
          - { title: "A gap becomes a slot", where: "The screen gets a dashed placeholder, so the flow can still be reviewed." }
          - { title: "The proposal lives on its own page", where: "Built in the system's language, with the evidence for why nothing existing fits." }
          - { title: "Approved, it replaces the slot", where: "And enters the library. Recent examples: the What's New card and the Video card." }
      - type: list
        full: true
        title: "Pilots before rollout"
        items:
          - "**Service Area Profile.** The first real PRD on Nexus, with a hard rule: no edits to existing pages and no new library variants. Anything new stayed local to the pilot page."
          - "**Shipper Payments and Carrier Branch Visibility.** Two more pilots on real PRDs."
          - "**Promoted into the library.** Seven pilot screens became library templates. The first pilot's frames are marked \"do not build from\"."
      - type: callout
        full: true
        body: "**Things I removed: the Tag.** Production has no bounded status pill, so lists use plain text and Badge."

  - id: tradeoffs
    nav: Trade-offs
    kicker: Trade-offs
    title: "What I chose, and what it costs"
    lede: "I made each of these on purpose. I'd make most of them again, and the first two are where the normalise phase starts."
    blocks:
      - type: table
        cols: [Choice, What it gained, What it costs]
        rows:
          - ["**Mirror known issues**", "Parity with production on day one. Developers trust it because it matches what they shipped.", "Debt carried until normalising: 12 colour pairs sit below 4.5:1. Each token says so."]
          - ["**Spacing as recorded literals**", "Exact production gaps, with no invented grid to fight", "No spacing tokens yet, so spacing can't be themed or changed globally"]
          - ["**Roboto for Gotham Rounded**", "One available face across Figma and every tool", "Design files aren't pixel-identical to production"]
          - ["**Removed the Tag**", "The system contains only what the product has", "Designers lose a familiar pill and have to use Badge or plain text"]
          - ["**Light theme only**", "Effort went where dispatchers work", "Dark mode later means a full second semantic mapping"]

  - id: next
    nav: What's next
    kicker: What's next
    title: "Next: the normalise layer"
    lede: "The mirror is done. Now each fix happens as a recorded decision, on top of a system everyone already trusts. The same playbook already runs on mobile: the Dispatcher Mobile App system mirrors as-shipped values first, then normalises."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "Spacing, radius, motion", body: ["Turn the README literals into the token collections the audit found missing."] }
          - { title: "Contrast", body: ["Fix the 12 flagged pairs, starting with warning text and in-transit markers."] }
          - { title: "Open drift", body: ["Close the logged gaps: divider, double shadow, view-action shape."] }
          - { title: "Dark theme", body: ["A second semantic mapping. Components should stay as they are."] }
      - type: callout
        body: "Case study 1 of 3. Next: Nexus as an AI workflow, then the PRD-to-design plugin."
---
