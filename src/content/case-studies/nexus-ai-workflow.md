---
# Copy and figures from Nexus_AI_Workflow_Case_Study.zip (8 Dec 2026), as supplied, on the case template.
# Case study 2 of 3 in the Nexus series. The supplied page has an animated relay, a file viewer and
# a live request simulator; that version is kept at /interactive/nexus-ai-workflow.html and linked from the hero.
shortTitle: Nexus as an AI workflow
category: product
context: b2b
where: LogiNext
format: Case study
topics: [AI, Design systems]
chips: []
keywords: [ai, agent, llm, claude, workflow, design system, nexus, closed world, extraction, prompt, storybook, figma plugin api, production css, crawl, decision record, agent contract, readme, tokens, prd, pilot, slots, proposals]
description: "AI is fast and confidently wrong in exactly the places a design system exists to prevent. I set it up as a relay: AI reads, extracts and builds; I decide, review and approve; every decision goes back into the system."

kicker: "LogiNext · AI workflow · Case study 2 of 3"
title: "How I taught AI to build with Nexus, not around it"
subtitle: "AI is fast and confidently wrong in exactly the places a design system exists to prevent. So I set it up as a relay: AI reads, extracts and builds; I decide, review and approve; and every decision goes back into the system so the next run starts smarter."
readTime: { skim: "3 min", full: "8 min" }
stats:
  - { value: "1,450", label: "elements harvested from 115 Storybook stories, 0 errors" }
  - { value: "51", label: "conflicts flagged before anything was built" }
  - { value: "15", label: "gaps the first pilot surfaced as slots, not inventions" }
  - { value: "314", label: "components an agent can call by name" }
facts:
  - { label: "Role", value: "Product designer" }
  - { label: "Team", value: "Me + an AI agent" }
  - { label: "Sources", value: "4, read by machine" }
  - { label: "Year", value: "2026" }
links:
  - { label: "Interactive version", href: "/interactive/nexus-ai-workflow.html" }
cover:
  src: img/nexus/saptiers.webp
  alt: "Service Area Profile tiers screen, built from Nexus components"
  caption: "Service Area Profile, the first PRD built on Nexus. The agent built from library components; I made the calls."

chapters:
  - id: relay
    nav: The relay
    kicker: The workflow
    title: "AI reads, extracts and builds. I decide, review and approve."
    lede: "Every station has one owner. Every correction and approved component goes back into Nexus, so the loop closes."
    blocks:
      - type: stages
        label: "The relay, from sources to screens"
        items:
          - { title: "Read the product", body: "**AI.** Figma file, production CSS, Storybook and the live QA app, read by machine, not by memory." }
          - { title: "Extract, closed world", body: "**AI.** Only what's observably there. Every line cites a node. Gaps and conflicts are flagged, never filled." }
          - { title: "Decide on record", body: "**Me.** The run stops for me. My answers become numbered decisions the agent has to obey.", highlight: true }
          - { title: "Nexus", body: "**AI + me.** Tokens, 314 components, a README contract each, layouts and templates. Written for a reader with no memory." }
          - { title: "Build from the library", body: "**AI.** Screens in Figma or on a canvas, from library components only. Missing pieces become slots." }
          - { title: "Review and approve", body: "**Me.** I correct, approve proposals, and turn every repeated correction into a rule.", highlight: true }

  - id: failure
    nav: How AI fails
    kicker: Starting point
    title: "First, I designed against how AI fails"
    lede: "My early experiments weren't wasted. Each one showed me a specific way an agent goes wrong with a design system, and each fix is now a rule in the workflow."
    blocks:
      - type: points
        cols: 3
        items:
          - { tag: "It autocompletes", title: "It invents what \"should\" exist", body: ["It sees a primary button and adds a danger variant. It sees three spacing values and rounds them to a 4pt grid. The output looks plausible and quietly drifts from the product."], foot: "**Fix:** a closed world. If it can't cite a node, it doesn't ship." }
          - { tag: "It searches badly", title: "Runtime lookups are noisy", body: ["In my first PRD-to-Figma chain, the generator searched the library while building. Results came back fuzzy and from the wrong libraries, even with a filter set."], foot: "**Fix:** resolve components before the build, never during it." }
          - { tag: "It hits a straw", title: "Tools cap what they return", body: ["Pulling Storybook values through the browser tool truncated at about 1,500 characters. One Input Field alone blew past it: about 80 round trips just to move the data."], foot: "**Fix:** move data as files. One in-browser harvest, saved as JSON." }

  - id: closed
    nav: "Rule 1: closed world"
    kicker: Rule 1
    title: "A closed world, where every line has a source"
    lede: "I wrote the extraction prompt so the agent reverse-engineers the system instead of designing one. Irregularity becomes a flagged conflict, not a rounding error. Absent states are listed as absent, not filled in."
    skimNote: "In Full: the four phases, and the files the first run produced."
    blocks:
      - type: quotes
        items:
          - { body: "**The one hard rule: closed world.** The design system contains only what is observably present in this Figma file. Do not invent a danger variant because a primary exists. Do not normalize away irregularity. If two buttons differ by 2px of padding, that is a conflict to flag. Every line must be traceable to a node. If you cannot cite a node, the line does not ship. Work in phases. Stop after Phase 1 and report.", by: "From the extraction prompt" }
      - type: table
        full: true
        cols: [Phase, What happens]
        rows:
          - ["Phase 0", "Access and inventory. Every instance traced to its main component."]
          - ["Phase 1", "Foundations and tokens, then **a hard stop for my review**."]
          - ["Phase 2", "Atomic classification: atoms, molecules, organisms, templates."]
          - ["Phase 3", "Conflict audit across 11 classes, blockers first."]
      - type: callout
        full: true
        body: "**First run, on the invoicing file:** 698 instances traced to 100 remote components, a 68-component spec, and 51 conflicts (8 blocker, 15 high, 19 medium, 9 low)."
      - type: points
        full: true
        cols: 2
        items:
          - { title: "`design-system.json`", body: ["Tokens, props, states and anatomy, each with evidence and a confidence level"] }
          - { title: "`design-system.md`", body: ["The same catalogue for people, foundations first"] }
          - { title: "`conflicts.md`", body: ["Every drift with an ID, a severity and a fix"] }
          - { title: "`agent-contract.md`", body: ["The rules a fresh agent with no memory must follow"] }

  - id: sources
    nav: "Rule 2: read the product"
    kicker: Rule 2
    title: "AI reads the product, not my memory of it"
    lede: "Each source needed a different technique, and each one caught something the others missed. I chose the technique; the agent did the reading."
    skimNote: "In Full: the technique behind each source, and what it caught."
    blocks:
      - type: points
        full: true
        cols: 2
        items:
          - { title: "Figma library", body: ["**How.** Plugin API scripts that walk every variable collection with its alias chains, and resolve each instance to its main component, one by one, because there's no batch call.", "**What it caught.** The primitive-to-semantic structure behind every colour, and 269 library components to build from."] }
          - { title: "Production CSS", body: ["**How.** Computed styles read from the shipped app, mapped to tokens, with weights translated (100 → Regular, 500–600 → Medium, 700–800 → Bold).", "**What it caught.** The real values: #333 table text, the 3.54:1 warning, a shadow that production applies twice."] }
          - { title: "Internal Storybook", body: ["**How.** A DOM harvester run inside the VPN-protected Storybook through my browser, across 115 stories in one pass, saved as a 188 KB JSON file.", "**What it caught.** It was a separate lineage: blue #5698D3, a 2px radius, no token layer, and Roboto never loaded. A source I could have trusted by mistake."] }
          - { title: "Live QA product", body: ["**How.** Three crawls through my logged-in browser: header panels and Control Tower, then forms, details, reports and payments, then a sweep driven by a coverage list.", "**What it caught.** 45 components that existed in the product and had never been drawn in Figma."] }

  - id: decide
    nav: "Rule 3: decide on record"
    kicker: Rule 3
    title: "The agent stops, and I decide on record"
    lede: "The audit raised questions only a person could answer, like whether the blue was intentional. The agent asked; I answered once; the answer became a numbered decision it reads on every run. My corrections work the same way: said once, they become rules."
    skimNote: "In Full: four corrections that became rules."
    blocks:
      - type: cards
        items:
          - { label: "HD-01", tone: accent, body: "Nexus tokens are authoritative for colour. The Ant blue is residue, so it's removed, not tokenised." }
          - { label: "HD-02", tone: accent, body: "Invoicing builds on antd 5 with radius 0. The record is the only authority for it." }
          - { label: "HD-03", tone: accent, body: "Every detachment was accidental. Re-attach instead of preserving the drift." }
      - type: table
        full: true
        cols: [What the agent did, My rule]
        rows:
          - ["Inlined a raw 24px text node for a page title instead of a Text component", "Build the component first, then use it. Never inline raw styles."]
          - ["Drew a row-level Actions column in the SAP pilot tables", "Actions live in the Table Toolbar, disabled until a row is selected. No Actions column, anywhere. It's now in the Table's README."]
          - ["Suggested adding a Text Area variant to the shared Input Field", "For pilots: no edits to library pages, no new variants. New things stay local until approved."]
          - ["Production turned out to have no bounded status pill", "I removed the Tag. The agent diffed the new system and reworked every affected screen to plain text and Badge."]

  - id: readable
    nav: "Rule 4: no memory"
    kicker: Rule 4
    title: "Write the system for a reader with no memory"
    lede: "An agent can't look at a Figma file and infer intent. So Nexus ships as files it can read cold: tokens with usage notes, a contract per component, layout rules and template recipes."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "`tokens.json`", body: ["**Values carry their own rules.** `status-warning-fg` notes its 3.54:1 contrast is below 4.5:1: production value kept, pair with an icon or word.", "142 semantic tokens alias 135 primitives, so an agent never needs to pick a hex value."] }
          - { title: "Table `README.md`", body: ["**Every component has a contract.** What the consumer supplies, the measured production metrics, the tokens, accessibility, and the drift that's still open.", "The README is paraphrased from the description on the Figma component, so designers and agents read the same rules."] }
          - { title: "`Layouts.md`", body: ["**Layout is written down, not implied.** Spacing isn't tokenised yet, so the real gaps from the templates are recorded as numbers to reuse, not invent.", "Twenty templates act as composition recipes: a new screen starts from one."] }
          - { title: "`agent-contract.md`", body: ["**The contract is the leash.** It turns \"be careful\" into checkable rules, and it's written so a fresh agent with no memory of the audit can follow it.", "The stop-and-ask rule is why gaps show up as slots instead of made-up components."] }
      - type: list
        full: true
        title: "From agent-contract.md"
        items:
          - "Component IDs are the only vocabulary. To place a button, use `atom.button`, never author one."
          - "If a needed component does not exist, **stop and ask the human**. Do not compose a substitute."
          - "Never hardcode a value that has a token."
          - "Never use a prop value or state not listed as observed for that component."
          - "Components carrying a blocker conflict may not be used until it's resolved."

  - id: requests
    nav: Real requests
    kicker: In practice
    title: "Ask the agent for something"
    lede: "These are requests I actually see, and the rule that decides each outcome. When a component exists, the agent places it by name. When it doesn't, I get a slot and a question."
    skimNote: "In Full: six requests and what the agent does with each."
    blocks:
      - type: table
        full: true
        cols: [Request, Outcome, What happens]
        rows:
          - ["\"A primary Save button\"", { chip: "Exact match", tone: accent }, "Button, variant primary. The library has it, so the agent places it by name. It never authors a button."]
          - ["\"A notes field on the order form\"", { chip: "Observed prop", tone: accent }, "Input Field, type Multiline. Covered by an observed prop value, with the label rule from the content guide. No new component needed."]
          - ["\"Add an Actions column with Edit and Delete\"", { chip: "Refused by convention", tone: muted }, "The Table README rules out an Actions column. Bulk actions sit in the toolbar and wake up when rows are selected."]
          - ["\"Show order status as a coloured pill in the table\"", { chip: "Refused by record", tone: muted }, "Production has no bounded status pill, so the Tag was removed from Nexus. Table cells use plain text; Badge carries status outside tables."]
          - ["\"A phone number input with a country code\"", { chip: "Stop and ask", tone: amber }, "A known open slot in the pilot templates. The agent leaves a dashed slot so the flow can still be reviewed, and puts the proposal on its own page for my approval."]
          - ["\"Make the warning text darker, it fails contrast\"", { chip: "Needs a decision record", tone: muted }, "The value is production-exact and its note says so. Changing it belongs in the normalise layer as a recorded decision. Until then, the agent pairs warning text with an icon."]

  - id: proof
    nav: Proof
    kicker: Proof
    title: "Real PRDs, built on the system"
    lede: "The workflow is only worth something if it holds up on real work. In each of these, the agent built from Nexus components, and I made the calls."
    blocks:
      - type: figs
        cols: 3
        items:
          - { src: img/nexus/saptiers.webp, alt: "Service Area Profile tiers screen", caption: "**Service Area Profile pilot.** The first PRD on Nexus, in Figma. Gaps went into a register instead of becoming invented components; afterwards the agent checked that the library pages were untouched." }
          - { src: img/nexus/walletbalance.webp, alt: "Wallet balance screen", caption: "**Shipper Payments.** Triaged before designing, checked against QA, built from real components. When I changed the system, the agent diffed it and reworked every affected screen." }
          - { src: img/nexus/listview.webp, alt: "Order list screen", caption: "**Resource availability in trip planning.** Six stories built straight into Figma from the library. Two boards I corrected against production screenshots; the new pieces went to a proposal page and replaced their slots once I approved them." }
      - type: table
        full: true
        cols: [PRD, Built, Surfaced]
        rows:
          - ["Service Area Profile pilot", "19 screens", "15 gaps as slots, 0 library edits"]
          - ["Shipper Payments", "9 artboards", "7 use cases triaged out, 5 PRD gaps surfaced"]
          - ["Resource availability in trip planning", "6 stories built", "2 boards corrected, 8 stories excluded with reasons"]
      - type: list
        full: true
        title: "Also built on the system"
        items:
          - "**What's New panel.** A Nexus redesign and an exact production replica, side by side."
          - "**Column search, 3-character minimum.** Four states on the real Table and Tooltip components."
          - "**In-product video help.** A Video Card proposed, approved, then used."
          - "**Marketing poster.** Built from product UI components, not screenshots."

  - id: split
    nav: Who does what
    kicker: Outcome
    title: "Who does what now"
    lede: "The work didn't disappear; it moved. The agent does the reading, the tracing and the production. I spend my time on the decisions that used to get made by accident."
    skimNote: "In Full: where it still breaks."
    blocks:
      - type: table
        cols: [Step, The agent, Me]
        rows:
          - ["**Reading the product**", "Walks Figma, CSS, Storybook and QA; traces every instance", "Picks the technique and the source of truth for each layer"]
          - ["**Building the system**", "Writes tokens, components, READMEs and templates from the evidence", "Answers the stop-and-ask questions; signs every decision record"]
          - ["**Designing a PRD**", "Builds screens from library components; leaves slots for gaps", "Decides what needs design, corrects screens, approves proposals"]
          - ["**Keeping it current**", "Diffs a changed system and reworks affected screens", "Turns repeated corrections into rules in the system"]
      - type: points
        full: true
        title: "Where it still breaks"
        cols: 2
        items:
          - { title: "Variants from Storybook", body: ["Each story renders one default state, so the harvest gave 115 states, not the full variant matrix. Variants still come from the Figma file."] }
          - { title: "Icons from an icon font", body: ["Storybook glyphs came out as empty boxes. Nexus uses the Remix set instead, and real artwork is passed in where production uses rasters."] }
          - { title: "Maps and real-time behaviour", body: ["Map overlays and live updates render as states from props. Wiring real interaction is still a developer's job."] }
          - { title: "No component source", body: ["The bundle has no editable source, so approved components are appended to it, with a backup kept in case it's ever regenerated."] }

  - id: advice
    nav: For other designers
    kicker: What I'd tell another designer
    title: "What I'd tell another designer doing this"
    blocks:
      - type: points
        cols: 3
        items:
          - { title: "Give it less freedom, not more context", body: ["A closed world with a stop point beat every long prompt I wrote before it."] }
          - { title: "Make your opinions files", body: ["Decision records and README rules are what stop plausible-but-wrong output. Tokens alone don't."] }
          - { title: "Every correction is a rule waiting to be written", body: ["If I said it twice, it belongs in the system, not in my next prompt."] }
      - type: callout
        body: "Case study 2 of 3. Next: the PRD-to-design plugin that runs this workflow for PMs."
---
