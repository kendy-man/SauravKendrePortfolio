---
# Migrated from the live case "maxiq-revenue-workspace" in site/index.html -> CONTENT.cases.
# Chapters keep the live sections in order. Blocks marked full: true only show in Full mode.
shortTitle: MaxIQ Revenue Workspace
category: research
context: b2b
where: Independent
format: Design exercise
topics:
- Dashboards
chips: []
keywords:
- maxiq
- revenue
- sales
- pipeline
- forecast
- crm
- deal
- take-home
- kpi
description: One set of parts, two different questions. A revenue workspace where a sales rep and her manager each get their answer in ten seconds, from the same system.
kicker: Product design take-home · Sep 2026
title: MaxIQ Revenue Workspace
subtitle: One set of parts, two different questions. A revenue workspace where a sales rep and her manager **each get their answer in ten seconds**, from the same system.
readTime:
  skim: 6 min
  full: 7 min
stats:
- value: 4 of 7
  label: KPIs kept on the rep's screen. The other three moved onto the bars that give them meaning.
- value: '38'
  label: Vertex's health score. Her whole commit, and her first row by default.
- value: $1.11M
  label: The gap no amount of upside closes. The first thing the manager sees.
facts:
- label: Role
  value: Product designer, solo
- label: Timeline
  value: 4 days
- label: Asked for
  value: 3 screens, 1440 to 834
- label: Delivered
  value: 24 boards, foundations, a clickable prototype
cover:
  src: img/site/loremiq/pipeline.webp
  alt: A take-home exercise for MaxIQ's product designer role. My own work, with sample data from the brief.
  caption: A take-home exercise for MaxIQ's product designer role. My own work, with sample data from the brief.
links:
- label: Open the clickable prototype
  href: /prototypes/loremiq-revenue-workspace.html
# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: This was a take-home for MaxIQ. The brief asked for a revenue workspace for a sales team, in three screens.
  - label: Problem
    head: the problem
    say: A rep needs to know which deals to touch today. Her manager needs the team's gap. Each has about ten seconds.
  - label: My part
    head: my part
    say: I worked alone, for four days, with the sample data from the brief.
  - label: What I did
    head: what I did
    say: I read the numbers before opening Figma. I kept four of seven KPIs, put the riskiest deal first, and used colour only where someone needs to act.
  - label: Result
    head: the result
    say: I delivered twenty-four boards and a clickable prototype, with all states on laptop and tablet. It is a take-home, so there are no usage numbers.
chapters:
- id: glance
  nav: At a glance
  kicker: At a glance
  title: The short version
  blocks:
  - type: cards
    items:
    - label: The brief
      tone: red
      title: Two people, one laptop screen, a few minutes between meetings
      body: A rep needs today's deals. Her manager needs the team's gap. **Both open the product in passing.**
    - label: The approach
      tone: accent
      title: Read the numbers first, then cut
      body: '**Each element had to change a decision.** ==Colour marks only what needs action.=='
    - label: The result
      tone: green
      title: 3 screens asked, 24 boards delivered
      body: '**All states, on tablet and laptop**, a full foundations sheet and a working prototype.'
- id: users
  nav: Users
  kicker: Users
  title: The data had a story before I drew anything
  lede: I worked through the sample numbers **before opening Figma**. ==Each person's first question was sitting in them.==
  blocks:
  - type: people
    items:
    - name: Priya Nair
      role: Account executive · 22 open deals
      quote: What do I touch today?
      facts:
      - label: The data
        value: '**Her whole commit is one deal**: Vertex, $310K, health 38, close date slipped twice.'
      - label: So
        value: '**Vertex is her first row by default**, before she touches a filter.'
    - name: Daniel Okafor
      role: Sales manager · 7 reps · $8.4M target
      quote: Where is the gap, and which deal is causing it?
      facts:
      - label: The data
        value: Even if every best-case deal closes, the team ends at 87%, **still $1.11M short**.
      - label: So
        value: '**His screen leads with the gap, ahead of attainment.** His job is finding new commit.'
- id: process
  nav: Process
  kicker: Process
  title: How I worked
  lede: '**Principles first**, two days of benchmarking, **one screen until the language was right**, then scale.'
  blocks:
  - type: points
    cols: 4
    items:
    - title: Principles
      body:
      - 'Data-ink ratio, no redundant data, related numbers together, a Z-pattern scan. **Target: a ten-second read.**'
      tag: '01'
    - title: Benchmark
      body:
      - Stripe and Linear sandboxes for two days, four sessions a day. **Jira for what to keep, Salesforce for what to avoid.**
      tag: '02'
    - title: Iterate
      body:
      - Screen 1 until the visual language was right, then Screens 2 and 3 on the same parts.
      tag: '03'
    - title: Scale with Claude
      body:
      - Components, variables and edge-case boards built under rules I set. **The ideas and the visual language are mine.**
      tag: '04'
- id: colour-and-type
  nav: Colour and type
  kicker: Colour and type
  title: Colour only where it changes what someone does next
  lede: '**A healthy deal is the normal state, so it gets no colour.** So ==Vertex''s 38 reads from across the room==.'
  blocks:
  - type: figs
    cols: 3
    items:
    - src: img/site/loremiq/direction-1.webp
      alt: Direction 1. Green everywhere and a flag on most rows. Red meant nothing.
      caption: Direction 1. Green everywhere and a flag on most rows. Red meant nothing.
      tag: Explored
    - src: img/site/loremiq/direction-2.webp
      alt: Direction 2. Teal accent and stage grouping. Health bars still coloured.
      caption: Direction 2. Teal accent and stage grouping. Health bars still coloured.
      tag: Explored
    - src: img/site/loremiq/pipeline.webp
      alt: Four colours, four jobs. Indigo to act, slate for data, red only for today.
      caption: Four colours, four jobs. Indigo to act, slate for data, red only for today.
      tag: Final
  - type: points
    cols: 4
    items:
    - title: Indigo
      body:
      - You can act on it
    - title: Slate
      body:
      - 'Data: bars, meters, segments'
    - title: Red
      body:
      - 'Act today: health under 50'
    - title: Amber
      body:
      - CRM sync failed. Only that.
  - type: stats
    items:
    - value: $310,000
      label: 'Tables: full value'
    - value: $742K
      label: 'Summaries: 3 significant figures'
    - value: 4.6×
      label: 'Ratios: one decimal'
    - value: –
      label: Nothing to measure yet
    full: true
  - type: text
    paras:
    - Geist for words, **Geist Mono for every number in a column**, so amounts line up on the units. Seven sizes from 12 to 32, a 4px spacing base, 48px rows.
    full: true
  - type: figs
    cols: 2
    items:
    - src: img/site/loremiq/foundations-colour-type.webp
      alt: Colour roles and the type scale.
      caption: Colour roles and the type scale.
      tag: Final
    - src: img/site/loremiq/foundations-components.webp
      alt: Every component with its states.
      caption: Every component with its states.
      tag: Final
  skimNote: There is more detail here in Full.
- id: pipeline
  nav: Pipeline
  kicker: Screen 1 · My Pipeline · Priya
  title: Four KPIs instead of seven, and the riskiest deal first
  lede: 'Priya''s screen answers one question: ==what do I touch today?=='
  blocks:
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/pipeline.webp
      alt: 'My Pipeline at 1440: quota attainment, gap to quota, coverage and the deals that need attention.'
      caption: 'My Pipeline at 1440: quota attainment, gap to quota, coverage and the deals that need attention.'
      tag: Final
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/for-you.webp
      alt: '"What changed without me doing anything?" The For you panel holds manager questions, suggestions to confirm and meeting prep.'
      caption: '"What changed without me doing anything?" The For you panel holds manager questions, suggestions to confirm and meeting prep.'
      tag: Final
- id: deal-preview
  nav: Deal preview
  kicker: Screen 2 · Deal preview
  title: A panel, so the list stays in view
  lede: 'Priya opens deals in a rhythm: **open, read, close, next**. Daniel drills down and **cannot lose his place**. I tested four patterns against that.'
  blocks:
  - type: figs
    cols: 3
    items:
    - src: img/site/loremiq/rejected-split.webp
      alt: Split view. Left 624px for columns that need 974. The table reflowed on every open.
      caption: Split view. Left 624px for columns that need 974. The table reflowed on every open.
      tag: Rejected
    - src: img/site/loremiq/rejected-dialog.webp
      alt: Centred dialog. Best read of one deal, but it covers the list. 22 deals means 22 close-and-reopens.
      caption: Centred dialog. Best read of one deal, but it covers the list. 22 deals means 22 close-and-reopens.
      tag: Rejected
    - src: img/site/loremiq/deal-preview.webp
      alt: 720px panel over the list. The list keeps its shape. The next deal is one key away.
      caption: 720px panel over the list. The list keeps its shape. The next deal is one key away.
      tag: Chosen
  - type: points
    cols: 2
    items:
    - title: Full page
      body:
      - Lost the list, and Daniel's filter, halfway through a drill-down. No board kept.
      tag: Rejected
    full: true
  - type: text
    paras:
    - 'Inside, the order is **diagnosis, then commitment, then evidence**: health and its reasons, the agreed next step, then the last call and stakeholders.'
    full: true
  - type: text
    paras:
    - Every deal in Negotiation starts at 75. **Each signal moves it.**
    title: The reasons matter more than the number
  - type: stats
    items:
    - value: '75'
      label: Start, Negotiation
    - value: −18
      label: Momentum
    - value: −12
      label: Engagement
    - value: −9
      label: Stakeholders
    - value: −6
      label: Stage age
    - value: '+8'
      label: Champion
    - value: '38'
      label: Health
    chain: true
  - type: text
    paras:
    - 'Each signal says where it came from: **From CRM** for what a person entered, **Inferred** for the product''s reading, with its source.'
    full: true
    title: Designing the AI honestly
  - type: points
    cols: 3
    items:
    - title: The AI reads the call
      body:
      - '"Pricing is settled." Inferred from transcript, 12:40.'
      tag: '1'
    - title: Priya says "No, correct it"
      body:
      - Her note replaces the AI's line, which **stays visible, struck through**.
      tag: '2'
    - title: Health recalculates in place
      body:
      - 41 → 38
      tag: '3'
    full: true
  - type: callout
    body: The score went down after her correction. ==It aims to be accurate, even when the news is bad.==
  - type: figs
    cols: 2
    items:
    - src: img/site/loremiq/deal-healthy.webp
      alt: Healthy deal. Northwind at 82 reads calm.
      caption: Healthy deal. Northwind at 82 reads calm.
      tag: Final
    - src: img/site/loremiq/deal-thin.webp
      alt: Thin data. A two-day-old deal gets "Too early to score" and the reason, instead of a guess.
      caption: Thin data. A two-day-old deal gets "Too early to score" and the reason, instead of a guess.
      tag: Final
  skimNote: There is more detail here in Full.
- id: forecast
  nav: Forecast
  kicker: Screen 3 · Team forecast · Daniel
  title: The pixel Daniel looks at first
  lede: Team target $8.4M. **Best case lands at 87%**, and the dashed end of the bar is ==the $1.11M nobody can close==.
  blocks:
  - type: stats
    items:
    - value: 49%
      label: Closed
    - value: 68%
      label: Commit takes it to
    - value: 87%
      label: Best case takes it to
    - value: $1.11M
      label: Short, the dashed end
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/forecast.webp
      alt: One bar, one comparison against Q2, a rep table sorted lowest projection first, and five deals worth a conversation.
      caption: One bar, one comparison against Q2, a rep table sorted lowest projection first, and five deals worth a conversation.
      tag: Final
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/forecast-drill.webp
      alt: 'Drilling into Tom: the same table and preview Priya uses, filtered to one rep. Consistency broken on purpose in three places: his hero is the gap, his rep table is all numbers, his saved views are his own.'
      caption: 'Drilling into Tom: the same table and preview Priya uses, filtered to one rep. Consistency broken on purpose in three places: his hero is the gap, his rep table is all numbers, his saved views are his own.'
      tag: Final
- id: states
  nav: States
  kicker: States
  title: Each state says one honest sentence
  lede: Loading, empty, filtered to nothing and stale sync each get ==a plain sentence instead of a spinner or a blank==.
  blocks:
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/states.webp
      alt: Loading, empty, filtered to nothing and stale sync.
      caption: Loading, empty, filtered to nothing and stale sync.
  - type: figs
    cols: 1
    items:
    - src: img/site/loremiq/zero-vs-failed.webp
      alt: Zero versus didn't load. Grace's $0 is real. Tom's failed load shows a dash, a Retry banner, and totals that say they leave him out.
      caption: Zero versus didn't load. Grace's $0 is real. Tom's failed load shows a dash, a Retry banner, and totals that say they leave him out.
      tag: Final
- id: responsive
  nav: Responsive
  kicker: Responsive
  title: Restructure instead of scrolling
  lede: The chrome shrinks before the data does.
  blocks:
  - type: figs
    cols: 2
    items:
    - src: img/site/loremiq/laptop.webp
      alt: The sidebar becomes a 56px rail and every column stays.
      caption: The sidebar becomes a 56px rail and every column stays.
      tag: '1280'
    - src: img/site/loremiq/tablet.webp
      alt: Two-line 72px rows keep amount and health on screen. 44px targets, nothing on hover, the preview becomes a sheet.
      caption: Two-line 72px rows keep amount and health on screen. 44px targets, nothing on hover, the preview becomes a sheet.
      tag: '834'
- id: outcomes
  nav: Outcomes
  kicker: Outcomes
  title: What the design does for the two people it serves
  lede: '**No usage numbers on a take-home**, so these are what I can stand behind.'
  blocks:
  - type: points
    cols: 3
    items:
    - title: Seven KPIs became four
      body:
      - Each ends in **an answer you don't have to interpret**.
    - title: Priya's first row is her biggest risk
      body:
      - By default, before any filter.
    - title: Daniel lands on the $1.11M
      body:
      - The number that decides his Monday call.
    - title: Colour means four things
      body:
      - '**Red shows up rarely, so people notice it.**'
    - title: The AI can be wrong in public
      body:
      - Labelled, correctable, and **the score follows the correction**.
    - title: 24 boards and a prototype
      body:
      - All states and edge cases, clickable from KPI to filtered list to preview.
  - type: points
    cols: 2
    items:
    - title: Wrap text, found in Stripe
      body:
      - '**Names truncate by default** because even rows scan fastest. The spec is written: wrap to two lines, numbers never wrap, the setting saves with the view. **I ran out of time to draw it.**'
      tag: Next
    full: true
  - type: text
    paras:
    - 'Switch between Priya and Daniel in the prototype, open a deal, **correct the AI and watch the score move**. Best on a laptop: it is the 1440 design scaled to fit.'
  skimNote: There is more detail here in Full.
---
