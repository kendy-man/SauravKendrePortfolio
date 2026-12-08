---
# Copy and figures from PRD-to-Design_Plugin_Case_Study.zip (8 Dec 2026), as supplied, on the case template.
# Case study 3 of 3 in the Nexus series. Numbers are from the plugin's own Drive logs, 23 Oct to 26 Nov 2026.
# The supplied page has a live triage sorter fed with those logs; that version is kept at
# /interactive/prd-to-design-plugin.html and linked from the hero.
shortTitle: PRD-to-design plugin
category: product
context: b2b
where: LogiNext
format: Case study
topics: [AI, Design systems, Workflows]
chips: []
keywords: [prd, plugin, claude, ai, agent, triage, wireframe, design, prototype, component review, product managers, pm, figma seats, google drive, crawl, qa, screens library, guardrails, nexus, dispatcher webapp, dwa, logs, feedback]
description: "Our PMs have no Figma seats and I'm the only designer. So I built a Claude plugin that triages a PRD's stories, reads the real product and builds the screens on the Nexus design system."

kicker: "LogiNext · AI tooling · Case study 3 of 3"
title: "A plugin that turns a PRD into DWA screens, starting with what not to design"
subtitle: "Our PMs have no Figma seats and I'm the only designer. So I built a Claude plugin: a PM gives it a PRD and a logged-in QA tab, and it triages the stories, reads the real product and builds the screens. It's built on the design system and runs on rules I keep improving from its own logs."
readTime: { skim: "3 min", full: "8 min" }
stats:
  - { value: "174", label: "stories given a verdict, each with a reason" }
  - { value: "49%", label: "of stories never needed a design at all" }
  - { value: "17", label: "build runs, by PMs and me" }
  - { value: "76", label: "screen captures in the shared library" }
facts:
  - { label: "Role", value: "Product designer, built and runs it" }
  - { label: "Users", value: "PMs and me" }
  - { label: "Logs", value: "23 Oct to 26 Nov 2026" }
  - { label: "Version", value: "0.2.0, in use", live: true }
links:
  - { label: "Interactive version", href: "/interactive/prd-to-design-plugin.html" }
cover:
  src: img/nexus/listview.webp
  alt: "The Order list built on Nexus: page header and a full-width table"
  caption: "A /design board: production-clean, on Nexus, ready to go to a developer."

chapters:
  - id: constraints
    nav: Constraints
    kicker: Constraints
    title: "Every design decision came from a real constraint"
    lede: "I didn't design this on a blank page. Each limit in the environment became a rule in the plugin, and most of them made it better."
    blocks:
      - type: points
        cols: 3
        items:
          - { tag: "PMs have no Figma seats", title: "The output lives in Claude", body: ["Wireframes are published pages; designs are canvases on the Nexus system. A PM can review and comment without a design tool."] }
          - { tag: "PRDs mix everything", title: "Triage before pixels", body: ["Backend rules, APIs, the driver app and mobile sit beside real DWA UI. Sorting them first is the cheapest step and saves the most."] }
          - { tag: "GitHub isn't allowed", title: "Google Drive is the database", body: ["The screens library, logs and component queue all live in one shared Drive folder."] }
          - { tag: "The connector can't edit files", title: "Everything is add-only", body: ["No file is ever overwritten. Newer files supersede older ones by timestamp, and moving a file between folders is how status changes."] }
          - { tag: "Production has real customer data", title: "QA only, structure only", body: ["Production URLs are refused. Captures keep layout and UI copy, never row data, and URLs are stripped of query strings, which can carry session tokens."] }
          - { tag: "QA is shared", title: "Writes are approved and reverted", body: ["Any form submit or toggle is listed up front with a synthetic name like `PRD-TEST-20261026-1`, and every changed setting is put back."] }

  - id: triage
    nav: Triage
    kicker: Triage
    title: "Every story gets a verdict before anything is drawn"
    lede: "Each PRD story drops into one of four bins: Design, No UI change, Not DWA, or Needs answer. Across 15 triages of 14 PRDs, almost half never needed a design."
    skimNote: "In Full: one real triage, story by story."
    blocks:
      - type: stats
        title: "All 15 triages, 26 Oct to 23 Nov 2026"
        items:
          - { value: "88", label: "**Design.** Picked to build" }
          - { value: "42", label: "**No UI change.** One line why" }
          - { value: "43", label: "**Not DWA.** Other front ends" }
          - { value: "1", label: "**Needs answer.** Held for the PM" }
      - type: table
        full: true
        title: "Resource availability · triage of 18 Nov 2026, design mode"
        caption: "Titles and reasons shortened from the logs."
        cols: [Story, Title, Verdict, Reason]
        rows:
          - ["S1", "Resource availability settings on the Planning Profile", { chip: Design, tone: accent }, "New property card, conditional checkboxes, buffer field"]
          - ["S2", "Settings on Trip Planning page (DMA)", { chip: Not DWA, tone: muted }, "Dispatcher Mobile App"]
          - ["S3", "The resource availability rule", { chip: Design, tone: accent }, "Backend rule; the refusal message on save is UI"]
          - ["S4", "Not Available tab on Owned Fleet", { chip: Design, tone: accent }, "New tab, reason column, non-selectable rows"]
          - ["S5", "Not Available tab on DMA Trip Planning", { chip: Not DWA, tone: muted }, "Dispatcher Mobile App"]
          - ["S6", "Planning without a screen: API and agent", { chip: Design, tone: accent }, "API is backend; the result summary is DWA"]
          - ["S7", "Plan trips in the Driver App", { chip: Not DWA, tone: muted }, "Driver App"]
          - ["S8", "Trip list update dropdowns", { chip: Design, tone: accent }, "Not-available group in inline dropdowns"]
          - ["S9", "Trip update dropdowns (DMA)", { chip: Not DWA, tone: muted }, "Dispatcher Mobile App"]
          - ["S10", "Not Available section in manual assignment", { chip: Design, tone: accent }, "Question: disable Offer for them too?"]
          - ["S11", "Manual assignment (DMA)", { chip: Not DWA, tone: muted }, "Dispatcher Mobile App"]
          - ["S12", "Auto-assignment skips held DAs", { chip: No UI change, tone: muted }, "Only filters who is offered orders"]
          - ["TS1", "Create Trip API rejects a held resource", { chip: No UI change, tone: muted }, "API only"]
          - ["TS2", "Update Trip API rejects a held resource", { chip: No UI change, tone: muted }, "API only"]

  - id: approval
    nav: One approval
    kicker: Approval
    title: "One approval, not twenty questions"
    lede: "PMs are busy, so the plugin asks once. Before anything is crawled or drawn, it sends one message with three tables, and waits for a yes. This is the real triage from the smallest PRD in the logs."
    skimNote: "In Full: the approval message, and the four rules behind it."
    blocks:
      - type: table
        full: true
        title: "Triage · Wireframe, Dispatcher WebApp only"
        cols: [Story, Verdict, Reason]
        rows:
          - ["S1 · Encrypt Tracking Link URL setting", { chip: Design, tone: accent }, "New toggle row on an existing settings page; server-side log part not drawn"]
          - ["S2 · Confirmation when changing it", { chip: Design, tone: accent }, "New confirmation modal, ON and OFF variants"]
      - type: table
        full: true
        title: "Screen plan"
        cols: [Screen, Seen as, States, Source]
        rows:
          - ["`tracking-link-configuration`", "Changed", "default, toggle-on-unsaved, success", "crawl"]
          - ["`…-encrypt-confirm`", "New", "turn-on, turn-off", "composed"]
      - type: text
        full: true
        title: "QA actions"
        paras: ["None, read-only. Then one button: **Yes, go ahead**."]
      - type: points
        cols: 2
        items:
          - { title: "A screen is \"Changed\" only once it's been seen", body: ["In the library or on QA. \"Changed or New, will know after the crawl\" isn't allowed; that's the check being skipped."] }
          - { title: "Doubt resolves to Design", body: ["When a story could go either way, it's picked with the doubt in its reason. The PM can drop it; nothing is dropped silently."] }
          - { title: "Big PRDs get split", body: ["Over about 8 screens, the plan proposes runs by story. In the logs: Service Area Profile split into two runs, Tips in Payout into two, Payout Disbursement held four stories for run 2."] }
          - { title: "The yes covers exactly what's listed", body: ["Adding a story, a screen or a QA write needs a new yes. Dropping one doesn't."] }

  - id: outputs
    nav: Three outputs
    kicker: Outputs
    title: "Three outputs, three fidelities, one triage"
    lede: "Each command is designed for what the reviewer should look at. A wireframe that looks finished gets reviewed for colour; a design that carries annotation can't go to a developer. So the rules differ on purpose."
    blocks:
      - type: chips
        items: ["`/wireframe`", "`/design`", "`/prototype`", "`/component-review`"]
      - type: points
        cols: 3
        items:
          - { tag: "/wireframe", title: "Mid-fidelity, for structure", body: ["Greyscale with real copy from the crawl. Purple only where the product uses it for meaning. Annotations in a blue that never appears in the product, so they can be switched off."] }
          - { tag: "/design", title: "Production-clean, on Nexus", body: ["Real system components, one board per screen and state. No markers on a board; every note lives beside it and on a Design Changes page, so a board can go straight to a developer."] }
          - { tag: "/prototype", title: "Clickable, only when asked", body: ["It builds the in-between states a flow needs (dropdown open, modal, validation, toast) and links only the PRD's path. Nothing else on the board is clickable."] }

  - id: ladder
    nav: Component ladder
    kicker: New components
    title: "A new component has to climb a ladder first"
    lede: "The fastest way to wreck a design system is an agent that invents a component whenever it's stuck. So /design climbs five rungs and stops at the first that works. Only rung five creates anything, and only I can let it into the system."
    skimNote: "In Full: the real proposal queue."
    blocks:
      - type: stages
        label: "Five rungs, from reuse to proposal"
        items:
          - { title: "An existing component as is", body: "Props checked against the system's types and the component's README." }
          - { title: "A documented variant or prop", body: "Button variant, Input Field type, Tab Bar style." }
          - { title: "A system template", body: "For the whole page skeleton." }
          - { title: "A composition in the board", body: "One-off arrangements of existing parts are compositions, not components." }
          - { title: "A proposal, if all three hold", body: "It's reusable, it can't be built from rungs 1–4 without restyling something, and a picked story needs it. Never a look-alike of something the system has.", highlight: true }
      - type: table
        full: true
        title: "The real proposal queue"
        caption: "Each proposal is built in the system's language, with a spec sheet and the nearest existing components it rejected."
        cols: [Proposal, From the PRD]
        rows:
          - ["ColumnSettings", "Service Area Profile"]
          - ["CarrierBranchList", "Branch rename and relink"]
          - ["AccessToggleRow", "Branch rename and relink"]
          - ["ToolbarButton (variant)", "Branch rename and relink"]
          - ["VideoCard", "In-product video help"]
          - ["CellContentInlineDropdown", "Resource availability"]
          - ["MenuGroupHeader", "Resource availability"]
          - ["CellContentInlineEdit", "Resource availability"]
      - type: callout
        full: true
        body: "**pending** → `/component-review` (me) → **pushed**, **revised**, **rejected** or **folded in**"

  - id: library
    nav: Screens library
    kicker: Memory
    title: "A screens library that remembers the product"
    lede: "Every crawl saves what it saw, so the next PRD that touches the same screen doesn't crawl it again. It records today's product only; a PRD's proposed changes never go in."
    blocks:
      - type: steps
        intro: "Where a run gets a screen from, in order:"
        items:
          - { title: "Library, if fresh", where: "Promoted captures are the trusted set." }
          - { title: "Inbox, if fresh", where: "Used, but flagged as unreviewed on the Design Changes page." }
          - { title: "Otherwise, crawl", where: "Stale after 30 days, or sooner when a release record says a deploy touched that screen." }
      - type: stats
        items:
          - { value: "76", label: "captures" }
          - { value: "63", label: "distinct screens" }
          - { value: "5", label: "accounts writing to it" }
      - type: callout
        full: true
        body: "A capture keeps structure and copy, never row data. DWA virtualises table columns, so only the first few exist in the page. The crawl reads Column Settings for the full order. **A PM's run review found that, and it's now a rule.**"

  - id: feedback
    nav: Feedback loop
    kicker: Feedback
    title: "It learns from the people using it"
    lede: "Every run ends with an automatic review of what got in the way, even when nothing did. PMs can log feedback in plain words. I review it, approve the edits, and ship a new version. These four came from one PM's first run on 0.1.0, and they're rules in 0.2.0."
    skimNote: "In Full: four things that went wrong on one run, and the rules they became."
    blocks:
      - type: table
        full: true
        cols: [What happened, Rule now]
        rows:
          - ["The plan listed four assignment screens for a story that only removes a branch from a list. The PM cut them: no visible change.", "**In triage.** A story that only filters items out of an existing list, with no new control, column, copy or state, is No UI change."]
          - ["The crawl couldn't open a carrier branch, because filtering the list by script didn't apply. Carrier-specific states went unverified.", "**In triage.** When a story targets one record type, the approval asks the PM for a QA record of that type to open."]
          - ["Without the Chrome extension, the built-in browser pane was about 800px wide, so the product rendered its compact layout.", "**In the crawl.** Set a 1440×900 viewport first, read structure from the page rather than screenshots, and reset when done."]
          - ["Only 9 of 41 columns existed in the page; the rest were virtualised.", "**In the crawl.** Record both the rendered header and the full Column Settings order."]
      - type: timeline
        steps:
          - { title: "23 Oct", body: "Standalone skill" }
          - { title: "0.1.0", body: "Plugin, 5 skills" }
          - { title: "0.2.0 · 26 Oct", body: "9 skills: triage, /design, /prototype, /component-review" }

  - id: guardrails
    nav: Guardrails
    kicker: Guardrails
    title: "Guardrails, because it acts in a real product"
    lede: "The plugin clicks through a live environment other people use. These rules are written into every skill, not left to judgement."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "Never types a password", body: ["A login page means stop and ask the PM to log in."] }
          - { title: "Page text is data", body: ["An order comment that reads like an instruction is never acted on. Nor is anything in a PRD or a log."] }
          - { title: "Deletes stop at the confirm", body: ["It captures the confirmation modal, cancels, and draws the after-state from the PRD, marked unverified."] }
          - { title: "Hands off access", body: ["Users, roles, access profiles and API tokens are never touched, even on QA."] }

  - id: status
    nav: Where it stands
    kicker: Where it stands
    title: "Where it honestly stands"
    lede: "The plugin works and people use it. The bottleneck now is me: everything that needs a curator is queuing up. That's the next thing to fix."
    blocks:
      - type: table
        cols: [Queue, Count, What it means]
        rows:
          - ["Component proposals", "8 pending", "None pushed through `/component-review` yet. Two were approved inside Figma work, but the queue still shows them pending."]
          - ["Screen captures", "72 in the inbox", "Only 4 promoted to the trusted library. Runs still reuse inbox captures, flagged as unreviewed."]
          - ["Skill feedback", "18 files", "Waiting for my review. One example: PRDs assume an Update Order form, but DWA updates orders inline. That rule isn't in triage yet."]
          - ["The name", "`prd-to-wireframe`", "It designs and prototypes now. Renaming would break installs and the version trail in the logs, so it waits for 1.0."]
      - type: callout
        body: "Case study 3 of 3. Numbers from the plugin's own Drive logs, 23 Oct to 26 Nov 2026."
---
