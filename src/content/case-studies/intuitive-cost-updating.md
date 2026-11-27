---
# Migrated from the live case "intuitive-cost-updating" in site/index.html -> CONTENT.cases.
# Chapters keep the live sections in order. Blocks marked full: true only show in Full mode.
shortTitle: Intuitive Cost Updating
category: focused
context: b2b
where: LogiNext
format: Short read
topics:
- Workflows
chips: []
keywords:
- cost
- estimate
- pricing
- rate chart
- dispatcher
- shipper
- audit log
- inline edit
- popup
description: An editable pricing screen for a logistics platform where rate charts run the business.
kicker: Feature update · Enterprise logistics
title: Intuitive Cost Updating
subtitle: An editable pricing screen for a logistics platform where **rate charts run the business**.
readTime:
  skim: 8 min
  full: 13 min
stats:
- value: 42 → 11
  unit: min
  label: Median time to revise an estimate
- value: 18 → 0
  label: Rate-chart edits a week
- value: 61 → 94
  unit: '%'
  label: Task success, edit and confirm
- value: −56
  unit: '%'
  label: Support tickets about wrong estimates
facts:
- label: Role
  value: Sole Product Designer
- label: Stakeholders
  value: VP of Product · 2 PMs · Web, Mobile & Backend Eng
- label: Timeline
  value: 2 sprints (~4 weeks) · 10+ iterations
- label: Platforms
  value: Web (Dispatcher) + Mobile
cover:
  src: img/site/wyi6eRE5RnePIT1fdVmmO26FLoE.png
  alt: Intuitive Cost Updating, final design
links:
- label: Try the interactive prototype
  href: /prototypes/cost-estimates.html
# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: At LogiNext, rate charts set the price of every shipment. The estimates that came out of them were read-only.
  - label: Problem
    head: the problem
    say: So every correction became a Slack thread, and dispatchers started editing the rate charts themselves to push one change through.
  - label: My part
    head: my part
    say: I was the sole designer, over two sprints, with the VP of Product, two PMs and engineering.
  - label: What I did
    head: what I did
    say: I interviewed dispatchers and shipper ops managers, then designed one popup. You edit only the safe fields, see the math on every row, and every change is logged.
  - label: Result
    head: the result
    say: Tested on twelve accounts, then shipped to everyone. Revising an estimate went from forty-two minutes to eleven, and rate-chart edits went to zero.
chapters:
- id: glance
  nav: At a glance
  kicker: At a glance
  title: The short version
  blocks:
  - type: cards
    items:
    - label: The problem
      tone: red
      body: Estimates were **read-only**. Every correction became a Slack thread, and Dispatchers started ==editing the rate charts, the source of truth==, to push one-off changes through.
    - label: What I did
      tone: accent
      body: 'Designed **one popup** where a correction can live: **inline edits on the safe fields only**, the math visible on every row, Draft and Final states, and an automatic audit log.'
    - label: The result
      tone: green
      body: Tested on **12 accounts against 12 matched accounts** for three weeks, then shipped to everyone. ==Rate-chart edits went from 18 a week to zero== and stayed there.
- id: framing
  nav: Framing
  kicker: The framing
  title: What this looked like vs. what it actually was
  lede: 'At first glance, this was a feature request: **let users edit the cost estimate**. Once I started looking at the system, it was ==a much harder problem than that==.'
  blocks:
  - type: text
    paras:
    - Estimates were generated automatically from rate charts that Dispatchers configured during onboarding. Those rate charts were **the source of truth for the entire business**. The minute we made a number on screen editable, we risked one of two things going wrong. A user could **accidentally rewrite the pricing logic** of the company. Or the UI could be **locked down so tightly** that editing was technically possible but practically useless.
    full: true
  - type: callout
    body: How do you give users meaningful control over a number without giving them control over the system that produced it?
  skimNote: There is more detail here in Full.
- id: interviews
  nav: Interviews
  kicker: User interviews
  title: Talking to the people the ticket volume hid
  lede: The first week of Sprint 1 was for listening. I set up calls with **three Dispatchers and two Shipper ops managers** across our US, Singapore, and Middle East accounts.
  blocks:
  - type: text
    paras:
    - Small sample, sharp signal. I wasn't testing a design. I was trying to hear where the read-only estimate hurt in their day.
    - Each session had three questions. Walk me through the last time an estimate was wrong. What did you do to fix it? What did you wish had been there instead? I took notes, recorded with permission, and stayed away from leading follow-ups. The themes clustered fast.
    full: true
  - type: quotes
    items:
    - body: I know the rate chart is wrong for this one client. I edit the chart, run the estimate, then remember to edit it back. **Sometimes I forget.**
      by: Dispatcher · Dallas, TX · 8 yrs Ops
      note: Rate-chart pollution is a symptom of a missing override surface.
    - body: The number is off by three thousand. **I don't know if it's the weight, the slab, or a discount** that didn't apply. I just message them and wait.
      by: Shipper Ops · Chicago
      note: Users can't reason about a number they can't see the math behind.
    - body: I don't touch the rate charts. **I raise a ticket.** My manager gets annoyed at how long it takes.
      by: Dispatcher · Dubai · New Hire
      note: Fear of breaking pricing pushes edits into Slack and email.
    - body: When we finally agree on the correction, I paste it in an email so I have a paper trail. **That's the audit log.**
      by: Shipper Ops · Singapore
      note: The absence of a system audit trail forces users to invent one.
  - type: text
    paras:
    - 'Five conversations produced four insights I hadn''t come in with. The most important one: the fix wasn''t "make the estimate editable." It was ==to build a legitimate place for a correction to live==, with the math, the audit trail, and the two-party handshake all in one surface.'
    full: true
  skimNote: There is more detail here in Full.
- id: personas
  nav: Personas
  kicker: Personas
  title: Two people on either side of the same number
  lede: I don't build personas as posters. For me they're **compression**. Five interviews plus product analytics folded into **two archetypes** I could design against without checking notes.
  blocks:
  - type: people
    items:
    - name: Marcus Reyes
      role: Dispatcher · Dallas, TX
      body: Owns pricing logic. **40+ Shipper accounts**. Under pressure to move fast without touching the rate chart.
      groups:
      - label: Goals
        items:
        - Correct a wrong estimate in under a minute
        - Never accidentally rewrite pricing for other Shippers
        - Show his manager who changed what, when
      - label: Frustrations
        items:
        - Rate charts are the only place to edit, so one-offs pollute them
        - No audit trail means he becomes the audit trail
        - Slab math done manually creates arithmetic errors under time pressure
      foot: Edit, then Draft, then Send. Rate chart untouched. Log entry auto-created.
      footLabel: What success looks like
    - name: Wei Ling Tan
      role: Shipper Ops Manager · Singapore
      body: Books **20 to 60 shipments a week**. Doesn't see the rate chart. **Sees the number.**
      groups:
      - label: Goals
        items:
        - Understand why an estimate is what it is, without a call
        - Propose a correction with evidence, not a paragraph
        - Have a paper trail for finance without inventing one
      - label: Frustrations
        items:
        - Estimates are opaque, with no visible math
        - Corrections happen over Slack and email, not in the product
        - No sense of what's a firm price vs. a working draft
      foot: Sees the breakdown. Proposes a change inline. Dispatcher confirms.
      footLabel: What success looks like
    full: true
  skimNote: There is more detail here in Full.
- id: problem
  nav: Problem
  kicker: The problem
  title: What was actually breaking
  lede: Before the redesign, estimates were **read-only**. Any correction, whether it was a wrong weight, a missed discount, or a one-off surcharge, kicked off **a chain of Slack messages, tickets, and manual recalculations** between Shippers and Dispatchers.
  blocks:
  - type: text
    paras:
    - The worse problem was downstream. Dispatchers had started ==editing the rate charts themselves== to push through one-off changes. They were **polluting the source of truth** to solve a single transaction, because that was the only place in the product where the edit could happen.
    full: true
  - type: callout
    body: The symptoms looked operational. The cause was a missing surface in the UI.
  - type: video
    label: Problem walkthrough
    href: https://www.youtube.com/watch?v=s38nu1TmJ3E
    host: YouTube
    caption: 'Problem walkthrough: how the read-only flow broke down'
  skimNote: There is more detail here in Full.
- id: competitors
  nav: Competitors
  kicker: Competitor research
  title: Where other pricing tools fell short
  lede: I audited **six adjacent products**, three in freight and three outside of it, to see how each handled **the editable-number-with-consequences problem**.
  blocks:
  - type: text
    paras:
    - I wasn't looking for inspiration. I was looking for the specific point at which each of them broke.
    full: true
  - type: table
    cols:
    - Product
    - Inline edit
    - Math transparency
    - Audit trail
    - Where it broke
    rows:
    - - Uber Freight
      - ✕
      - ◐
      - ✕
      - Estimates fixed. Corrections happen offline.
    - - Convoy (legacy)
      - ◐
      - ✕
      - ◐
      - Edit exists, but hidden inside a form modal three clicks deep.
    - - Flexport
      - ✕
      - ✓
      - ✓
      - Beautiful breakdown, but read-only. Users still email for edits.
    - - Shipwell
      - ✓
      - ✕
      - ◐
      - Everything editable, including things that shouldn't be. Rate-chart drift.
    - - Stripe Billing
      - ✓
      - ✓
      - ✓
      - Excellent, but built for one-side ownership. No two-party handshake.
    - - Excel / Sheets
      - ✓
      - ✓
      - ◐
      - The mental model users already have. Zero guardrails.
    full: true
  - type: text
    paras:
    - '**Nothing in freight combined** inline edit + visible math + audit trail + two-party review. Stripe Billing came closest, but Stripe is built for a single owner of the price. Freight has two. ==That gap became the design brief.=='
    full: true
  skimNote: There is more detail here in Full.
- id: journey
  nav: Journey
  kicker: User journey
  title: Before and after, the same correction
  lede: I mapped the correction journey twice. Once as it existed, once as I wanted it to feel. Same user, same problem, **different amount of friction** between them and the fix.
  blocks:
  - type: steps
    items:
    - title: Estimate generated
      where: Web app
      mood: 😐
    - title: Shipper spots error
      where: Web app
      mood: 😕
    - title: Slack to Dispatcher
      where: Slack
      mood: 😩
    - title: Dispatcher edits rate chart
      where: Web app
      mood: 😬
    - title: Re-runs estimate
      where: Web app
      mood: 😑
    - title: Emails PDF confirmation
      where: Email
      mood: 😮‍💨
    title: 'Before: 6 steps, 3 people, 2 tools'
    foot: 'Time to resolution: **30–90 minutes**. Rate chart polluted.'
    tone: before
  - type: steps
    items:
    - title: Shipper edits inline
      where: Estimate popup
      mood: 🙂
    - title: Dispatcher reviews & confirms
      where: Estimate popup
      mood: 😊
    - title: Audit log auto-written
      where: System
      mood: 😌
    title: 'After: 3 steps, 2 people, 1 surface'
    foot: 'Time to resolution: **Under 3 minutes**. Rate chart untouched.'
    tone: after
  - type: callout
    body: Cutting six steps to three wasn't the win. ==Cutting three tools to one surface was.== Every tool switch is where context (and trust) leaks out of the workflow.
- id: constraints
  nav: Constraints
  kicker: Constraints
  title: Naming the tradeoffs before wireframing
  lede: I wrote down **the constraints first**, because the tradeoffs needed to be visible to me and to the team.
  blocks:
  - type: table
    cols:
    - The system needs…
    - The user needs…
    rows:
    - - Rate charts to stay immutable
      - To override numbers when reality doesn't match the chart
    - - An audit trail for every change
      - Speed. Edits in seconds, not forms.
    - - Math consistency across slabs
      - A screen simple enough to read at a glance
    full: true
  - type: text
    paras:
    - Most pricing tools I benchmarked **solved one side of this and broke the other**. ==The interesting design work was in the middle.==
    full: true
  skimNote: There is more detail here in Full.
- id: mental-models
  nav: Mental models
  kicker: Mental models
  title: Two metaphors that did most of the work
  lede: Before pixels, I went looking for metaphors that already lived in users' heads. Two of them ended up **shaping almost every layout decision**.
  blocks:
  - type: points
    cols: 2
    items:
    - title: Excel, for the logic
      body:
      - Dispatchers already think in spreadsheets. Rows, columns, totals, overrides. Excel works because **every cell has a visible reason** for the number it shows.
      - I borrowed that contract. ==Every number on screen should be traceable== to a rule or an explicit override. No magic. No silent recalculations.
      tag: Model 1
    - title: City planning, for the density
      body:
      - 'The estimate packed wildly different row types onto one surface. So I planned the table **the way you''d zone a city block**:'
      - 'Low-density: flat fees, basic surcharges'
      - 'Medium-density: discounts with conditions'
      - 'High-density: slab pricing with internal structure'
      tag: Model 2
  - type: figs
    cols: 1
    items:
    - src: img/site/bUV2WoPk0GlV3dWvKXm2JEQeKpM.webp
      alt: 'Design framework: the density system mapped to row types.'
      caption: 'Design framework: the density system mapped to row types.'
  - type: text
    paras:
    - This wasn't decoration. A Dispatcher scanning the estimate could **feel the weight of each line before reading it**. Simple lines looked simple. Complex lines announced their complexity upfront.
    full: true
  skimNote: There is more detail here in Full.
- id: system-map
  nav: System map
  kicker: Information architecture
  title: Mapping the system in Figma before touching a screen
  lede: The estimate isn't a screen. It's ==the visible tip of a system== that starts with rate charts and should end in an audit log.
  blocks:
  - type: figs
    cols: 1
    items:
    - src: img/site/cost-ia-map.webp
      alt: The system map. The popup can write scoped overrides and nothing else. The rate chart stays read-only from this surface.
      caption: The system map. The popup can write scoped overrides and nothing else. The rate chart stays read-only from this surface.
  - type: text
    paras:
    - The estimate isn't a screen. It's the visible tip of a system that starts with rate charts, moves through the estimation engine, lands on the Shipper's screen, and (should) end in an audit log. I mapped that whole chain in Figma before I designed the popup, so the edit surface knew what it was allowed to touch.
    - The diagram lived on the first Figma page. Every design decision after it had to be reconcilable with the map. When engineering asked "can the popup update the rate chart in edge case X?" the answer was already visible. **No, that arrow doesn't exist.**
    full: true
  skimNote: There is more detail here in Full.
- id: wireframes
  nav: Wireframes
  kicker: Wireframes
  title: Wireframing in Figma Make AI, once I knew what to build
  lede: Wireframing **didn't start on day one**. By the time I opened Figma Make AI it was already **the tail end of Sprint 1**.
  blocks:
  - type: text
    paras:
    - The interviews were done, the competitor audit was written up, the system map was on the wall. I knew what the surface had to do. What I didn't know yet was what shape it should take.
    - Figma Make let me prompt structure instead of drawing it. In an afternoon I had **four candidate layouts** on screen, each loaded with **real production numbers** pulled from a live account (no lorem-ipsum, no placeholder slabs). The point wasn't speed for its own sake. It was to let **the hard rows**, the slab pricing with a discount stacked on top, collide with the layout ==before I fell in love with any of them==.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/IMdVq4H3Z0BZa4jTOiBRaVHa6U0.webp
      alt: 'Wireframe v1: flat editable list generated in Figma Make. Fails, because slab rows need internal structure.'
      caption: 'Wireframe v1: flat editable list generated in Figma Make. Fails, because slab rows need internal structure.'
    - src: img/site/rvkeAgKT2fVpIFg8KmyT1HRMT8.webp
      alt: 'Wireframe v2: grouped by fee type. Better, but slab still hidden behind expand.'
      caption: 'Wireframe v2: grouped by fee type. Better, but slab still hidden behind expand.'
    - src: img/site/nfKplz7BZEooL5Eem8EAPm38Q.webp
      alt: 'Wireframe v3: density-tiered rows stress-tested with a live rate chart.'
      caption: 'Wireframe v3: density-tiered rows stress-tested with a live rate chart.'
    - src: img/site/d4fCHkn7X3TrWsq0Zk5zrmptxus.webp
      alt: 'Wireframe v4: the final structure. Slab handled inline with clear override slots.'
      caption: 'Wireframe v4: the final structure. Slab handled inline with clear override slots.'
  - type: text
    paras:
    - I walked a Dispatcher and a PM through v2 and v3 over a screen share on the last day of Sprint 1. The "where does the discount go?" **hesitation on v2 killed it** before I sunk time into visual polish. Sprint 2 was where the surviving structure got pressure-tested with engineering and the edge cases nobody wanted to name.
    full: true
  skimNote: There is more detail here in Full.
- id: decisions
  nav: Decisions
  kicker: Decisions
  title: Design moves, and what I rejected
  blocks:
  - type: points
    cols: 2
    items:
    - title: A popup, not a full edit page
      body:
      - A full page gave more room but **broke the user's mental thread**. The popup keeps the original estimate visible behind it, so editing feels like ==an overlay on reality, not a detour==.
    - title: Progressive disclosure
      body:
      - Showing every editable field by default signalled "everything is up for grabs." The default is read-only and calm; a single Edit CTA unlocks the table. **Control is available, not assumed.**
    - title: Draft and Final as two states
      body:
      - Stakeholders pushed for one Save button. **I pushed back**, because real revisions are rarely one-shot. Splitting Draft and Final gave the workflow a place to pause without committing.
    - title: Helper text per row, not a legend
      body:
      - A top legend would have been cleaner but forced a context switch each time a number confused the user. Inline helper text is denser, but **removes the lookup**.
- id: outcome
  nav: Outcome
  kicker: The outcome
  title: The resulting screen
  lede: '**One popup.** Inline edits **only on the fields that are safe to edit**. Slab-based rows that expand into editable sub-structures **without breaking the parent row''s rhythm**.'
  blocks:
  - type: text
    paras:
    - A live cost summary at the bottom that updates as edits happen, so ==the consequence of any change is visible before it's saved==.
    - The Dispatcher still has final say on their side. The Shipper proposes, the Dispatcher confirms or adjusts. **Asymmetric control, made visible in the layout.**
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/wyi6eRE5RnePIT1fdVmmO26FLoE.png
      alt: 'Final solution: popup interaction.'
      caption: 'Final solution: popup interaction.'
    - src: img/site/JqnhKj96USyOZNI9Ccn3yHEMIO0.webp
      alt: 'Final solution: slab-based pricing.'
      caption: 'Final solution: slab-based pricing.'
  - type: video
    label: Prototype walkthrough
    href: https://www.youtube.com/watch?v=ajX8xarHEEY
    host: YouTube
    caption: Prototype walkthrough, end to end
  skimNote: There is more detail here in Full.
- id: a-b-test
  nav: A/B test
  kicker: A/b testing
  title: How we knew it was actually better
  lede: Enterprise logistics **doesn't get clean 50/50 traffic splits**. The accounts are too few and too different.
  blocks:
  - type: text
    paras:
    - 'Instead I ran **a cohorted rollout**: **12 Dispatcher accounts** on the new estimate popup, **12 matched accounts** on the existing read-only flow, tracked side by side for **three weeks**.'
    full: true
  - type: table
    cols:
    - Metric
    - Control (old flow)
    - Variant (popup)
    - Delta
    rows:
    - - Median time to revision
      - 42 min
      - 11 min
      - '**−74%**'
    - - Rate-chart edits per week
      - '18'
      - '0'
      - '**−100%**'
    - - Support tickets ("estimate wrong")
      - 9 / week
      - 4 / week
      - '**−56%**'
    - - Manual slab calc errors
      - 6 / week
      - '0'
      - '**−100%**'
    - - Task success rate (edit + confirm)
      - 61%
      - 94%
      - '**+33 pts**'
  - type: points
    cols: 3
    items:
    - title: What we measured
      body:
      - 'Time-on-task, edit accuracy, ticket volume, and the one everyone forgets: **rate-chart pollution rate**.'
    - title: What we didn't
      body:
      - CSAT surveys. Three weeks was too short. We went back for qualitative in week 5.
    - title: What surprised us
      body:
      - Dispatchers using the popup started sending fewer Slack messages to each other. **The audit log became the shared reference.**
  - type: text
    paras:
    - 'The variant shipped to 100% of accounts after week 3. The rate-chart-edits-per-week number ==stayed at zero==. That was the strongest signal the design had done its actual job: it gave a one-off correction a place to live that wasn''t the source of truth.'
    full: true
  skimNote: There is more detail here in Full.
- id: process
  nav: Process
  kicker: Process
  title: Two sprints, ten-plus iterations
  lede: Sprint 1 was **for understanding**. Week one went into interviews across the US, Singapore and Dubai accounts, plus the competitor audit and the persona work.
  blocks:
  - type: text
    paras:
    - Week two was mapping. I put the whole system on a Figma page (rate charts, estimation engine, the missing edit surface, the audit log) so the team could argue about the same picture. Only after the map settled did I open Figma Make AI and start wireframing, on the last few days of the sprint, with real production numbers loaded straight into the frames.
    - Sprint 2 was **for pressure**. Interactive prototype in Figma, walkthroughs with engineering, edge cases dragged out of the audit-log and rate-chart integration paths, then the cohorted rollout. I iterated **in front of PMs and engineers** rather than behind closed doors. Faster loop, fewer surprises at handoff.
    full: true
  skimNote: There is more detail here in Full.
- id: impact
  nav: Impact
  kicker: Impact
  title: What it moved
  lede: Numbers are directional, based on observed workflows after launch.
  blocks:
  - type: table
    cols:
    - Metric
    - Result
    - What design move drove it
    rows:
    - - Estimate revision time
      - '**~60–80% faster**'
      - One editing surface replaced multi-channel back-and-forth
    - - Dispatcher/Shipper support tickets
      - '**~40–50% reduction**'
      - Inline transparency removed the "what changed?" question
    - - Manual slab calculation errors
      - '**Near zero**'
      - The system owns the math, the user owns the inputs
    - - Rate-chart pollution
      - '**Eliminated**'
      - One-offs finally had a legitimate place to live
    - - Cross-platform consistency
      - '**Reused on mobile**'
      - The density framework scales without redesign
  - type: text
    paras:
    - ==The pattern is now the default== for any future cost-editing surface in the product.
    full: true
  skimNote: There is more detail here in Full.
- id: takeaways
  nav: Takeaways
  kicker: Takeaways
  title: What I'd take into the next problem
  blocks:
  - type: points
    cols: 2
    items:
    - title: Density is a design material
      body:
      - Row height and structure as a designed dimension, not a side effect of content, was **the single most useful decision** in the project.
    - title: Transparency isn't a feature you bolt on
      body:
      - It's **the system being honest by default**. Every number having a visible reason was the thing that made editing safe to allow at all.
    - title: Metaphors beat rules when the problem is unfamiliar
      body:
      - '"Like Excel" and "like city planning" moved the team faster than any spec section. People need **a shared picture to argue against**.'
    - title: Friction can be a design choice
      body:
      - Making Edit a deliberate CTA instead of an always-on affordance was friction I added on purpose. The cost of an accidental edit was **higher than one extra click**.
  - type: callout
    body: When design works, it disappears. The Dispatcher doesn't notice the city plan. They just find the number they were looking for.
---
