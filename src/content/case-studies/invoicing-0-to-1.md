---
# Sources: design-reference/CaseStudy.dc.html (title, eyebrow, intro, structure) and the live
# case "invoicing-0-to-1" in site/index.html -> CONTENT.cases (every fact below).
title: "Shipping GST-ready invoicing by deciding what v1 would not do"
shortTitle: "Invoicing, scoped to ship"
category: product
context: b2b
where: LogiNext
format: Case study
eyebrow: "B2B SaaS · Finance · Case study"
intro: "Business customers needed invoices, credit and debit notes, tax handling, e-way bills and e-invoicing with IRN inside the SaaS platform they already used. I designed the product end to end and argued for a smaller first release."
description: "How I designed invoicing, tax, e-invoicing and e-way bills inside LogiNext's Dispatcher Web App in 10 days, by learning the domain fast and scoping v1 hard."
facts:
  role: "Lead Product Designer, sole designer"
  team: "4 PMs, 4 developers, the VP of Product"
  timeline: "10 days to wireframes and first handoff"
  platform: "Web, enterprise SaaS"
cover: img/invoicing/simulator.webp
coverAlt: "The tax determination simulator: a test invoice on the left, the outcome and a step-by-step trace on the right."
coverCaption: "The tax simulator. A test invoice on the left in finance's own words, the outcome first, then the trace. Here the registration check fails: no active registration in Jammu and Kashmir, so the line is out of scope, and the fix is obvious."
topics: [Finance and tax, Workflows]
chips: [0 to 1, Tax compliance, Sole designer]
keywords: [invoice, invoicing, gst, tax, taxation, e-way bill, e-invoicing, irn, credit note, debit note, simulator, dispatcher, ant design, scope, 0 to 1]

challenge: |
  Indian invoicing is not one form. A single shipment can need a tax invoice, an e-way bill to move the goods, an IRN from the government portal, and later a credit or debit note when something changes. Each has its own rules, and finance teams were stitching them together across tools.

  A client asked LogiNext to build invoicing **inside the Dispatcher Web App they already use every day**: invoicing for both relationships, e-way bills, e-invoicing (which gives you an IRN), and tax accounting. Their timeline was about two months. **Finance was new to all of us**, not just me, and we already knew clients in the US and Singapore would come later. Backend needed a head start, so **I had 10 days**. On top of that, the PRDs, which were written with AI, asked for even more, like payments and ledgers.

  Two invoicing relationships run on one platform, both built on orders and trips that already exist in the system. That's why invoicing had to sit on top of that data, not next to it.

  - **Dispatcher bills the shipper for delivery.** The logistics company running deliveries in our Dispatcher Web App needs a services bill. Invoice and tax are enough, and whether to create an IRN is their call.
  - **Shipper bills the customer for goods.** Goods move, so taxation, invoice, IRN and e-way bill are all required by law.

  And every document stands on the one before it. Tax decides the invoice. The invoice creates the IRN. The IRN creates the e-way bill, which connects the orders to the trip. **If tax is wrong, everything after it is wrong too.**

decisions:
  - title: "Ship a narrower v1"
    body: |
      I gave myself two days to learn the domain, then mapped who the users are and what they're trying to get done **before drawing a single screen**. With that, I could cut scope with confidence. The rule I scoped by: avoid feature creep. Find the exact goal the user wants to reach, and the best way to get there.

      - **In v1:** taxation (the backbone for everything else), invoicing (the core goal), e-invoicing with IRN (required shipper to customer, optional otherwise) and e-way bills (goods can't move without one).
      - **Recorded manually:** payments. A simple Record payment on the invoice instead of a payments module. The client didn't need one, and it never blocks an invoice. It covers the need without the build.
      - **Out:** ledgers. Beyond the invoicing goal.
  - title: "Design in dependency order, with IRN and e-way bills as optional layers"
    body: |
      Taxation looks like a settings page, but it's the foundation, so I designed in dependency order: tax, then invoice, then IRN, then e-way bill. Taxation itself follows the order a finance person thinks: **setup** (jurisdiction, tax regimes, registrations), then **rules and rates** (tax codes and classifications, tax rules, exceptions), then **operations** (the tax simulator).

      If I had pushed everyone through every step, **dispatchers would be clicking through things they don't need**. So IRN and e-way bills became optional layers on top of the invoice, not mandatory steps in every flow. One invoice, end to end: create it from an order, see the tax applied, send it for an IRN, create the e-way bill, record a payment.
  - title: "Keep tax changes safe"
    body: |
      **One wrong rule quietly mis-taxes every invoice after it**, so saving a draft wasn't enough. Every change starts as a draft, can be scheduled against an end-dated current rule, gets tested in the simulator, and goes live on its start date. **Old rules are never overwritten**, so finance can always see which rate applied when.

      The simulator, and what each choice costs:

      - **Show the trace, not just the answer.** People can't fix what they can't see, so each step says what happened and why. The cost: it's dense and speaks tax. It's built for finance admins, not occasional users.
      - **A sandbox on the real engine.** No invoice, no record, so it's safe. Same engine as production, so results can be trusted. The cost: a separate place to go, so drafts lead users there.
      - **Draft rules on a toggle.** A scheduled change is tested against live rules before it publishes. The cost: one more mode to keep in mind, so the toggle sits next to Run.
      - **Outcome first, detail below.** Users scan for the answer, then drill into the line that's off. The cost: totals can look healthy while a line is out of scope, so the red gate carries the warning.
  - title: "Let scroll be the navigation"
    body: |
      The first create form had a step legend on the left and a live summary on the right. Five people filled the form without knowing it was a test. **They just scrolled.** Picking an order filled most of it, and even when the legend pointed at an error, scrolling felt easier.

      So the legend went: scroll is the navigation, and submit autoscrolls to the first error. Everything else on the form stayed: picking an order fills it, the total stays pinned as you scroll, each order number validates as you type, and customer and supplier details appear as soon as you pick them.
  - title: "Keep invoice detail in the layout people already know"
    body: |
      The first invoice detail showed the tax invoice with IRN, payment and activity beside it. Some people liked having it all in one place, but when asked to find one detail they struggled, and **the group on the Dispatcher layout found it faster**.

      So the final detail uses the Dispatcher layout users already know, with labelled sections and a tab each for IRN, e-way bill and payments. The full document is still a Download or Print away.
  - title: "Familiar by default, careful at the edges"
    body: |
      Most of this runs on its own: invoices come from orders, rules apply tax, IRN and e-way bills go out through APIs. People actually work in two places, **setting things up and fixing things when they fail**. So design effort went to setup that is hard to get wrong and exceptions that are easy to find and fix.

      - **Familiar by default.** Ant Design and Dispatcher Web App patterns, so users switching between the two never relearn, and the only new thing is the finance.
      - **Charges locked on statements.** Changed only through the order's actual cost in the Dispatcher app. One source of truth.
      - **The unhappy paths, designed.** Order numbers validated inline. Required fields flagged in place. Invoice numbers locked to the series. Issued invoices amended, not edited. The IRN cancel window shown. Failed e-invoicing in red in the list.

      The principles I designed by: **match the real world** (the invoice looks like the tax invoice users already print), **recognition over recall** (customer and supplier details appear the moment you pick them, status shows in the list), **visibility of system status** (a live total while you create; IRN, payment and activity status on every invoice), **error prevention** (draft before publish, simulate before go-live, auto-numbers locked, charges locked to their source), **progressive disclosure** (IRN and e-way bills as optional layers, collapsible form sections, setup tucked in settings) and **consistency and standards**.

processIntro: |
  How the 10 days went. Two days to learn invoicing and tax. Then user journeys and the information architecture, and two directions explored as sandboxes in Claude Code. Then wireframes on Ant Design in our own layout. **They looked like our real product**, so PMs, developers and the VP could react straight away. Alignment took days, and backend started early. Handoff went module by module to the UI designers, then flows and edge cases in Figma.
process:
  - src: img/invoicing/create-v1.webp
    alt: "Create invoice, iteration 1: a step legend on the left and a live summary on the right."
    label: "Create invoice, iteration 1"
    caption: "A step legend on the left and a live summary on the right. In testing, people ignored the legend and scrolled."
  - src: img/invoicing/create-final.webp
    alt: "Create invoice, final: one long form with the summary pinned."
    label: "Create invoice, final"
    caption: "Scroll is the navigation. One order number fills the form, the summary stays pinned, and submit jumps to the first error."
  - src: img/invoicing/detail-v1.webp
    alt: "Invoice detail, iteration 1: the tax invoice with IRN, payment and activity beside it."
    label: "Invoice detail, iteration 1"
    caption: "The tax invoice with IRN, payment and activity beside it. Great to glance at, slow to search."
  - src: img/invoicing/detail-final.webp
    alt: "Invoice detail, final: the Dispatcher layout with labelled sections and tabs for IRN, e-way bill and payments."
    label: "Invoice detail, final"
    caption: "The Dispatcher layout users already know, with labelled sections and a tab each for IRN, e-way bill and payments."

results:
  - value: "10 days"
    label: "From a blank page to wireframes and first handoff"
  - value: "2 days"
    label: "To learn invoicing and tax from zero"
  - value: "6"
    label: "Modules shipped, UAT passed"
  - value: "Live"
    label: "In production, tracking starts now"
measuring:
  - title: "Failure handling"
    body: "How fast exceptions are found and fixed. That's where the real work lives."
  - title: "Support tickets"
    body: "What users can't solve alone shows where the UX still falls short."
  - title: "Time to complete an invoice"
    body: "Whether order-first autofill really saves the time it promised."
  - title: "Rule customisation"
    body: "How far users bend the tax rules shows what setup must support next."
resultsNote: |
  The scope got smaller and the product got clearer. It went from a PRD asking for payments and ledgers, in a domain nobody knew, to tax, invoice, IRN and e-way bill, in dependency order, inside the Dispatcher app.

  After handoff, things changed, which is normal. The dashboard and payment management were deprioritised, tax rules were made label-driven so they'd work outside India, and the UX was lined up with the Dispatcher app. Because the design was built on rules, labels and shared patterns, none of this forced a redesign of the core flows.

  The one I'm still pushing for is **an exception control tower**. IRN, e-way bills and invoices run on APIs, and when they fail, that is the work. Today users filter each list one module at a time. It didn't make v1, but I kept making the case, and **it's agreed for the next iteration**.

differently: |
  Document the wireframes better. **Flows built at different times drifted apart**, and I had to tweak them back to the one I intended.

  What I'm taking into the next 0 to 1: find the exact goal the user wants to reach, and the simplest way to get them there.

  - **Learn fast, then scope hard.** Two days on the domain saved weeks of building the wrong things.
  - **Wireframe on a real system.** Realistic wireframes aligned 4 PMs, devs and the VP quickly.
  - **Design for the exceptions.** Automate the everyday. Put the design effort where people actually work.

next: control-tower
---
