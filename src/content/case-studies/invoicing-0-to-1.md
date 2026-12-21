---
# Copy from the approved canvas board "Case study: Invoicing, 0 to 1" (CaseStudy-a1t1.dc.html),
# which is written from the live case "invoicing-0-to-1" in site/index.html -> CONTENT.cases.
shortTitle: "Invoicing, scoped to ship"
category: product
context: b2b
where: LogiNext
format: Case study
topics: [Finance and tax, Workflows]
chips: [0 to 1, Tax compliance, Sole designer]
keywords: [invoice, invoicing, gst, tax, taxation, e-way bill, e-invoicing, irn, simulator, dispatcher, ant design, scope, 0 to 1, payments, ledgers]
description: "A GST-compliant finance layer, built inside a logistics dispatch tool. Designed in 10 days, in a domain nobody on the team knew."

kicker: "Product case study · B2B SaaS · Finance"
title: "Invoicing, 0 → 1"
subtitle: "A GST-compliant finance layer, built inside a logistics dispatch tool. Designed in 10 days, in a domain nobody on the team knew."
readTime: { skim: "2 min", full: "8 min" }
stats:
  - { value: "10", unit: "days", label: "Blank page to first handoff" }
  - { value: "2", unit: "days", label: "To learn invoicing and GST from zero" }
  - { value: "6", unit: "modules", label: "Shipped, UAT passed, live" }
  - { value: "2", unit: "asks cut", label: "Payments and ledgers, out of v1" }
facts:
  - { label: "Company", value: "LogiNext" }
  - { label: "Role", value: "Sole product designer" }
  - { label: "Team", value: "4 PMs, 4 developers, VP of Product" }
  - { label: "Status", value: "Live in production", live: true }
cover:
  src: img/invoicing/simulator.webp
  alt: "The tax simulator: a test invoice on the left, the outcome and a step-by-step trace on the right."
  caption: "The tax simulator, the screen behind the most important decision in this project."

# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: A client asked LogiNext to build invoicing inside the dispatch tool, with tax, e-invoicing and e-way bills.
  - label: Problem
    head: the problem
    say: Nobody on the team knew finance, me included. And backend needed designs in ten days.
  - label: My part
    head: my part
    say: I was the only designer, working with four PMs, four developers and the VP of Product.
  - label: What I did
    head: what I did
    say: I learned the domain in two days, cut the scope to what users needed, and designed six modules as one chain, from tax to e-way bill.
  - label: Result
    head: the result
    say: Wireframes were done in ten days, so backend could start early. Six modules shipped, and it is live.
chapters:
  - id: glance
    nav: At a glance
    kicker: At a glance
    title: "Ten days, a new domain, and a scope that had to shrink before it could ship."
    blocks:
      - type: cards
        items:
          - { label: Problem, tone: red, body: "A client wanted tax, invoices, e-invoicing and e-way bills inside the dispatch tool they already used. Finance was new to the whole org, and backend needed designs in 10 days." }
          - { label: What I did, tone: accent, body: "Learned the domain in two days, cut the PRDs back to what users needed, and designed six modules around one chain: tax, invoice, IRN, e-way bill." }
          - { label: Outcome, tone: green, body: "Wireframes in 10 days with backend building early. Six modules passed UAT and are live. Later changes landed without redesigning the core flows." }

  - id: context
    nav: Context
    kicker: Context
    title: "Finance, inside the tool dispatchers already use every day"
    lede: "Invoicing sits on top of LogiNext's Dispatcher Web App instead of in a separate app, and builds on the orders and trips already in the system."
    skimNote: "In Full: who bills whom."
    blocks:
      - type: cards
        title: Constraints I designed under
        min: 190
        items:
          - { title: "10 days", body: "Backend needed a head start. The client's own timeline was about two months." }
          - { title: "A new domain", body: "Finance was new to me and to the whole org." }
          - { title: "Bloated PRDs", body: "AI-written PRDs also asked for payments and ledgers." }
          - { title: "Global next", body: "Clients in the US and Singapore were already lined up." }
      - type: flow
        full: true
        title: Who bills whom
        parties:
          - { initial: D, name: Dispatcher, body: "The logistics company running deliveries on our app.", tone: accent }
          - { initial: S, name: Shipper, body: "The dispatcher's client, whose goods are moving.", tone: ink }
          - { initial: C, name: Customer, body: "The shipper's buyer, who receives the goods and the invoice.", tone: muted }
        links:
          - { label: "Services bill →", body: "Tax and invoice. IRN is their call." }
          - { label: "Goods bill →", body: "The full chain, required by law." }
        note: "Two billing relationships on one platform, both starting from data the system already has. So invoicing had to sit on top of that data."

  - id: insights
    nav: Insights
    kicker: Insights
    title: "Three things the domain taught me before I drew a screen"
    lede: "I gave myself two days to learn invoicing and GST. Then I mapped who the users are and what they need to get done."
    skimNote: "In Full: both journeys, step by step."
    blocks:
      - type: cards
        items:
          - { label: Insight 1, tone: accent, title: "Each document depends on the one before it", body: "If tax is wrong, the invoice, IRN and e-way bill are wrong too. So I designed in dependency order, starting with tax." }
          - { label: Insight 2, tone: accent, title: "People work at the exceptions", body: "Most of it runs on its own. People work in two places: setting things up, and fixing things when they fail." }
          - { label: Insight 3, tone: accent, title: "Two journeys need different things", body: "A goods bill needs the full chain by law. A services bill stops at the invoice, with the IRN optional." }
      - type: journeys
        full: true
        title: The two journeys, step by step
        rows:
          - label: "Shipper → Customer · goods move, every step required by law"
            steps:
              - { title: Taxation, body: "GST rules pick the tax from where goods go and what they are." }
              - { title: Invoice, body: "The legal bill. Its tax lines must be right first." }
              - { title: IRN, body: "The government portal registers the invoice and returns a reference number." }
              - { title: E-way bill, body: "The permit to move goods, tied to the vehicle and the trip." }
          - label: "Dispatcher → Shipper · a bill for a service"
            steps:
              - { title: Taxation, body: "The same rules, inherited by every document." }
              - { title: Invoice, body: "Built on the tax lines." }
              - { title: IRN, body: "The dispatcher decides, so it's an optional layer.", optional: true }
        callout: "**What this changed:** IRN and e-way bills became optional layers on top of the invoice, so dispatchers don't have to click through them."

  - id: scope
    nav: Scope
    kicker: Scope
    title: "v1 shipped the chain and left the wish list"
    lede: "My rule for cutting: find the exact goal the user is trying to reach, and the shortest way to get them there. Everything else waits."
    skimNote: "In Full: the scope before and after."
    blocks:
      - type: table
        caption: "What the PRDs asked for, and what v1 did with it"
        cols: [Asked for in the PRDs, v1 decision, Why]
        rows:
          - [Taxation, { chip: In, tone: accent }, The backbone for everything else]
          - [Invoicing, { chip: In, tone: accent }, The core goal]
          - [E-invoicing (IRN), { chip: In, tone: accent }, "Required for goods bills, optional for services"]
          - [E-way bills, { chip: In, tone: accent }, "Goods can't move without one"]
          - [Payments, { chip: Manual record, tone: amber }, "The client didn't need a module, and it never blocks an invoice"]
          - [Ledgers, { chip: Out, tone: muted }, Beyond the invoicing goal]
      - type: beforeAfter
        full: true
        title: Before and after scoping
        before: "PRDs asking for payments and ledgers, in a domain nobody knew."
        after: "Tax, invoice, IRN and e-way bill, in dependency order, inside the Dispatcher app."

  - id: process
    nav: Process and testing
    kicker: Process and testing
    title: "Testing took out two things I had designed"
    lede: "I wireframed on Ant Design inside our real layout, so the team reacted to something that looked like the product. Then I watched people use it. What they ignored, I removed."
    skimNote: "In Full: how the 10 days went, and what stayed."
    blocks:
      - type: timeline
        full: true
        title: How the 10 days went
        steps:
          - { title: Domain, body: "Learn invoicing and GST." }
          - { title: IA, body: "User journeys and information architecture." }
          - { title: Sandboxes, body: "Two directions explored in Claude Code." }
          - { title: Wireframes, body: "Ant Design, our layout. Backend started early." }
          - { title: Handoff, body: "Module by module, then edge cases in Figma." }
      - type: viewer
        screens:
          - id: create
            label: Create invoice
            before:
              src: img/invoicing/create-v1.webp
              alt: "Create invoice, before: a step legend on the left, the long form in the middle and a live summary on the right."
              caption: "Before: a step legend beside the form. People ignored it and scrolled."
              pins: [{ x: 11, y: 30, kind: rejected }, { x: 36, y: 21, kind: kept }, { x: 87, y: 9, kind: kept }]
              notes:
                - { kind: rejected, title: "A step legend beside the long form", body: "Five people filled the form without knowing it was a test. None used the legend. They scrolled." }
                - { kind: kept, title: "One order number fills the form", body: "Picking an order filled most of it, so it stayed in every version." }
                - { kind: kept, title: "Live summary on the right", body: "The total stays in view while you work." }
            after:
              src: img/invoicing/create-final.webp
              alt: "Create invoice, after: one scrolling column of sections, order numbers validated inline, a pinned summary and Issue invoice at the end."
              caption: "After: scroll is the navigation, and submit takes you to the first error."
              narrow: true
              pins: [{ x: 2, y: 40, kind: decided }, { x: 10, y: 8.5, kind: decided }, { x: 5, y: 95, kind: decided }, { x: 84, y: 8.5, kind: kept }]
              notes:
                - { kind: decided, title: "Scroll is the navigation", body: "Sections stack in one column. The page does the navigating." }
                - { kind: decided, title: "Order numbers validate as you type", body: "A wrong order is caught in the field, before anything depends on it." }
                - { kind: decided, title: "Submit jumps to the first error", body: "Scrolling felt easier than any legend, so the form scrolls for you." }
                - { kind: kept, title: "Summary stays pinned", body: "The total is visible however long the invoice gets." }
          - id: detail
            label: Invoice detail
            before:
              src: img/invoicing/detail-v1.webp
              alt: "Invoice detail, before: the printed tax invoice in the middle with IRN, payment and activity panels beside it."
              caption: "Before: everything in one view. Great to glance at, slow to search."
              pins: [{ x: 10, y: 14, kind: rejected }, { x: 76, y: 12.5, kind: rejected }, { x: 88, y: 3.5, kind: kept }]
              notes:
                - { kind: rejected, title: "One view with everything", body: "Some liked it. Asked to find one detail, they struggled." }
                - { kind: rejected, title: "IRN, payment and activity beside the document", body: "The group on the Dispatcher layout found details faster." }
                - { kind: kept, title: "Download and Print", body: "The full tax invoice stays one click away." }
            after:
              src: img/invoicing/detail-final.webp
              alt: "Invoice detail, after: the Dispatcher layout with labelled sections and tabs for Invoice, IRN, EWB, Payment Record and Activity Log."
              caption: "After: the layout users already know, with a tab for each document."
              pins: [{ x: 9.5, y: 8.5, kind: decided }, { x: 2.5, y: 16, kind: decided }, { x: 88, y: 3.5, kind: kept }]
              notes:
                - { kind: decided, title: "A tab each for IRN, e-way bill and payments", body: "In testing, this group found a single detail faster." }
                - { kind: decided, title: "Labelled sections, Dispatcher layout", body: "It matches the app people use every day. Nothing to relearn." }
                - { kind: kept, title: "Download and Print", body: "The printable invoice moved behind a button." }
      - type: chips
        full: true
        title: Kept through every version
        items:
          - Picking an order fills the form
          - The total stays pinned as you scroll
          - Order numbers validate as you type
          - Customer and supplier details appear as you pick them

  - id: decisions
    nav: Key decision
    kicker: Key decision
    title: "A tax rule change can't break invoices without warning"
    lede: "One wrong rule mis-taxes each invoice after it, so a saved draft wasn't enough. Each change now goes through four stages, and the system keeps old rules instead of overwriting them."
    skimNote: "In Full: trade-offs, smaller calls, unhappy paths and heuristics."
    blocks:
      - type: stages
        label: Life of a tax rule change
        items:
          - { title: Draft, body: "Each change starts here." }
          - { title: Schedule, body: "Set against an end-dated current rule." }
          - { title: Simulate, body: "Tested on the real engine. No records.", highlight: true }
          - { title: Live, body: "On its start date. History kept." }
      - type: figureNotes
        shot:
          src: img/invoicing/simulator.webp
          alt: "Tax simulator: a test invoice on the left, totals and a step-by-step trace on the right, with a draft rules toggle beside Run determination."
          caption: "Stage 3, the simulator: a test invoice in, the outcome and its trace out."
          pins: [{ x: 23, y: 12, kind: decided }, { x: 79, y: 8, kind: decided }, { x: 69, y: 22, kind: decided }, { x: 41, y: 45, kind: decided }, { x: 41, y: 51.5, kind: tradeoff }]
          notes:
            - { kind: decided, title: "A sandbox on the real engine", body: "Nothing is created, so it's safe. Same engine as production, so it's trusted." }
            - { kind: decided, title: "Draft rules on a toggle", body: "A scheduled change is tested against live rules before it publishes." }
            - { kind: decided, title: "Outcome first, detail below", body: "Scan for the answer, then drill into the line that's off." }
            - { kind: decided, title: "Show the trace with the answer", body: "People can't fix what they can't see." }
            - { kind: tradeoff, title: "Dense, and it speaks tax", body: "Built for finance admins. The red gate flags a line that's out of scope." }
      - type: table
        full: true
        title: What each simulator choice costs
        cols: [Choice, Why, Trade-off]
        rows:
          - [Show the trace, "Each step says what happened and why.", "Dense, and built for finance admins. Occasional users will find it heavy."]
          - [Sandbox on the real engine, "Safe, and the result can be trusted.", "A separate place to go, so drafts lead users there."]
          - [Draft rules on a toggle, "Test a scheduled change before it publishes.", "One more mode to keep in mind. The toggle sits next to Run."]
          - [Outcome first, "Users scan for the answer, then drill in.", "Totals can look healthy while a line is out of scope. The red gate warns."]
      - type: cards
        full: true
        title: Smaller calls that mattered
        items:
          - { title: "Taxation in the order finance thinks", body: "Setup, then rules and rates, then operations." }
          - { title: "Payments, recorded manually", body: "A Record payment button instead of a module. The need, without the build." }
          - { title: "Charges locked to their source", body: "Changed only through the order's actual cost. One source of truth." }
          - { title: "Familiar by default", body: "Dispatcher Web App patterns, so the only new thing is the finance." }
      - type: chips
        full: true
        title: Unhappy paths, designed in
        items:
          - Order numbers validated inline
          - Required fields flagged in place
          - Invoice numbers locked to the series
          - Issued invoices amended, not edited
          - IRN cancel window shown
          - Failed e-invoicing in red in the list
      - type: table
        full: true
        title: Heuristics, and where they show
        cols: [Heuristic, Where it shows]
        rows:
          - [Match the real world, "The invoice looks like the tax invoice users already print."]
          - [Recognition over recall, "Customer and supplier details appear the moment you pick them."]
          - [Visibility of system status, "A live total while you create. IRN, payment and activity status on every invoice."]
          - [Error prevention, "Draft before publish, simulate before go-live, numbers and charges locked."]
          - [Progressive disclosure, "IRN and e-way bills as optional layers. Collapsible form sections."]
          - [Consistency and standards, "Ant Design and Dispatcher Web App patterns throughout."]

  - id: outcome
    nav: Outcome
    kicker: Outcome
    title: "Live, and now the measuring starts"
    lede: "Six modules passed UAT and are in production. There's no usage data yet, so there are no numbers here. This is what I'm watching instead."
    skimNote: "In Full: what changed after handoff, and what's next."
    blocks:
      - type: panel
        metrics:
          - { value: "10 days", label: "To handoff, with backend building early" }
          - { value: "6 live", label: "Modules in production after UAT" }
          - { value: "0 redesigns", label: "Of the core flows, after scope changed" }
        tracking:
          - { title: Failure handling, body: "How fast exceptions are found and fixed." }
          - { title: Support tickets, body: "What users can't solve alone is where the UX falls short." }
          - { title: Time per invoice, body: "Whether order-first autofill saves the time it promised." }
          - { title: Rule customisation, body: "How far users bend tax rules shows what setup needs next." }
      - type: cards
        full: true
        min: 280
        items:
          - { label: After handoff, title: "Scope moved. The core flows didn't.", body: "The dashboard and payment management were deprioritised, tax rules became label-driven to work outside India, and the UX was lined up with the Dispatcher app. Because the design was built on rules, labels and shared patterns, none of it forced a redesign." }
          - { label: Still pushing for, tone: accent, title: "An exception control tower", body: "IRN, e-way bills and invoices run on APIs, and handling their failures is the daily work. Today users filter each list one module at a time. It didn't make v1. I kept making the case, and it's agreed for the next iteration." }

  - id: reflection
    nav: Reflection
    kicker: Reflection
    title: "What I'm taking into the next 0 to 1"
    lede: "Find the exact goal the user wants to reach, and the simplest way to get them there."
    blocks:
      - type: cards
        items:
          - { label: "01", tone: accent, title: "Learn fast, then scope hard", body: "Two days on the domain saved weeks of building the wrong things." }
          - { label: "02", tone: accent, title: "Wireframe on a real system", body: "Realistic wireframes aligned 4 PMs, developers and the VP quickly." }
          - { label: "03", tone: accent, title: "Design for the exceptions", body: "Automate the everyday. Put the effort where people work." }
          - { label: Next time, tone: amber, title: "Document the wireframes better", body: "Flows built at different times drifted apart, and I had to pull them back.", dashed: true }
---
