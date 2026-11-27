---
# From loginext-table-toolbar-page.zip (Saurav, 27 Nov 2026): copy and figures as supplied.
shortTitle: One toolbar for every table
category: focused
context: b2b
where: LogiNext
format: Short read
topics:
- Workflows
- Interaction design
- Design systems
chips: []
keywords:
- table
- toolbar
- row actions
- bulk actions
- batch
- selection
- list view
- data table
- row menu
- rollout
- pilot
- opt in
- component
description: Replacing per-row action menus with one selection toolbar across every table in LogiNext.
kicker: LogiNext · Enterprise logistics SaaS
title: One toolbar for every table
subtitle: Row actions used to hide in a menu at the end of each row. I moved them into one toolbar above the table, built once and used on every list view in the product.
readTime:
  skim: 2 min
  full: 5 min
stats:
- value: 10+
  label: actions per row, pulled out of hiding
- value: 4 to 40
  label: columns, one pattern for all of them
- value: '5'
  label: wireframe directions explored
- value: '4'
  label: busiest pages piloted before rollout
facts:
- label: Role
  value: Lead product designer
- label: Team
  value: Me + frontend engineers
- label: Timeline
  value: Under a month
- label: Shipped to
  value: Every table
  live: true
cover:
  src: img/table-toolbar/01-hero-orders-table.webp
  alt: The orders table with the new toolbar
chapters:
- id: problem
  nav: The problem
  kicker: The problem
  title: The work was in the tables. The actions were hidden.
  skimNote: 'In Full: the four heuristics it failed, and why this came first.'
  blocks:
  - type: points
    cols: 2
    items:
    - title: Invisible
      body:
      - Every action sat behind an icon at the end of the row. You only found them by opening it.
    - title: One row at a time
      body:
      - 'Most ops jobs are batch jobs: assign 40 orders, notify 12 riders.'
    - title: In the way
      body:
      - The actions column had to be pinned on wide tables, eating space from the data.
    - title: Long and nested
      body:
      - 10+ items in one list, with sub-menus under Mark as and Notify.
  - type: text
    full: true
    title: Why it's a problem
    paras:
    - 'It failed four heuristics at once:'
  - type: list
    full: true
    items:
    - '**Visibility of choices.** Actions were hidden until you opened a menu.'
    - '**Recognition over recall.** People had to remember which menu an action lived in.'
    - '**Flexibility and efficiency.** No way to act on many records, in a product built on batch work.'
    - '**Minimise cognitive load.** A long, nested list to read through on every click, and a pinned column taking space from the data.'
  - type: callout
    full: true
    body: '**Why this one first.** Tables are where ops teams spend most of their shift, so small friction there adds up every day. And every new feature added another item to the row menu. Left alone, it would only get worse.'
  - type: figs
    items:
    - src: img/table-toolbar/02-before-row-menus.webp
      alt: 'Before: one menu per row, 10+ actions, some nested.'
      caption: 'Before: one menu per row, 10+ actions, some nested.'
- id: approach
  nav: The approach
  kicker: The approach
  title: Sort every action by what it touches
  skimNote: 'In Full: why scope, not the menu, was the real fix.'
  blocks:
  - type: timeline
    steps:
    - title: Inventory
      body: Listed every action on every table.
    - title: Split by scope
      body: Acts on selected rows (assign, update, notify) or on the whole table (paging, export, filters)?
    - title: Rank by use
      body: Usage data decided what goes in front. The long tail goes under More.
    - title: One rule
      body: Actions always stay visible. What you select decides what's clickable.
  - type: callout
    full: true
    body: '**Why this approach.** The real mess wasn''t the menu. It was that record actions had no home of their own, so they got crammed into every row. Sorting by scope gave each kind of action a natural place. Ranking by usage, not by the order features were built, put the everyday actions in front. And one availability rule made the toolbar predictable on every table.'
- id: wireframes
  nav: Wireframes
  kicker: Wireframes
  title: Five directions, four dropped
  blocks:
  - type: figs
    cols: 2
    items:
    - src: img/table-toolbar/07-rejected-a-row-icons.webp
      alt: 'Concept A: icons in every row'
      caption: '**A · Icons in every row.** Saves a click, keeps every other problem. Icons need tooltips.'
    - src: img/table-toolbar/08-rejected-b-hover.webp
      alt: 'Concept B: actions on hover'
      caption: '**B · Show on hover.** Tidy, but invisible while scanning. No batch actions, no hover on touch.'
    - src: img/table-toolbar/09-rejected-c-floating-bar.webp
      alt: 'Concept C: floating bar'
      caption: '**C · Floating bar.** Good for batches, but covers the last rows and the pager.'
    - src: img/table-toolbar/10-rejected-d-toolbar-swap.webp
      alt: 'Concept D: toolbar swap'
      caption: '**D · Swap the toolbar.** Closest to final. Lost paging, export and filters mid-task.'
  - type: text
    paras:
    - Concept E kept D's idea that selection deserves its own space, without taking anything away to make room.
  - type: figs
    items:
    - src: img/table-toolbar/12-wireframe-to-product.webp
      alt: Concept E, from wireframe to product.
      caption: Concept E, from wireframe to product.
- id: shipped
  nav: What shipped
  kicker: What shipped
  title: Two zones, one count between them
  skimNote: 'In Full: why position tells you scope.'
  blocks:
  - type: figs
    items:
    - src: img/table-toolbar/03-anatomy.webp
      alt: Row actions on the left, table tools on the right.
      caption: Row actions on the left, table tools on the right.
  - type: points
    cols: 2
    items:
    - title: 'Left: row actions'
      body:
      - Directly above the checkboxes that feed them. Frequent ones in front.
    - title: 'Right: table tools'
      body:
      - Paging, export, filters, columns. Next to the pager they belong with.
    - title: 'Middle: the count'
      body:
      - You know how many records your next click will touch.
    - title: Faded, not hidden
      body:
      - Unavailable actions dim instead of disappearing, so the layout never jumps and fast users can work by position.
  - type: callout
    full: true
    body: '**Why this layout.** Position tells you scope before you read a label: anything on the left acts on your selection, anything on the right acts on the whole table. Putting the count between them answers the riskiest question, "how many records will this touch?", right before you click.'
  - type: figs
    items:
    - src: img/table-toolbar/04-selection-states.webp
      alt: Same layout at 0, 1 and 3 selected. Only what's clickable changes.
      caption: Same layout at 0, 1 and 3 selected. Only what's clickable changes.
- id: principles
  nav: Principles
  kicker: Principles
  title: Why it holds up
  blocks:
  - type: cards
    min: 220
    items:
    - title: Consistency
      body: Same place, same behaviour on every table.
    - title: Familiar idiom
      body: Select, then act. Like email and file managers.
    - title: Visible choices
      body: Labelled actions you can see before you need them.
    - title: Design for errors
      body: Actions that don't fit the selection can't be clicked.
    - title: Scope by position
      body: Row actions by the rows, table tools by the pager.
    - title: Feedback
      body: Rows highlight and the count updates on every tick.
  - type: figs
    items:
    - src: img/table-toolbar/06-same-pattern-two-tables.webp
      alt: 'Orders and delivery associates: different data, same toolbar.'
      caption: 'Orders and delivery associates: different data, same toolbar.'
- id: rollout
  nav: Rollout
  kicker: Rollout
  title: Opt in first, default later
  blocks:
  - type: timeline
    steps:
    - title: Pilot
      body: A "new table view" switch on Trips, Orders, Milestones and Order Requests.
    - title: Safety net
      body: Going back to the old view was always one click.
    - title: Measure
      body: Ran old and new side by side and tracked the metrics below.
    - title: Replace
      body: Once the numbers held, the new view became the default on every table.
  - type: figs
    items:
    - src: img/table-toolbar/11-rollout-opt-in-switch.webp
      alt: The opt-in switch used during the pilot. The new view is the shipped product.
      caption: The opt-in switch used during the pilot. The new view is the shipped product.
- id: measuring
  nav: Measuring it
  kicker: Measuring it
  title: What we tracked to decide
  skimNote: 'In Full: the six signals behind the decision.'
  blocks:
  - type: cards
    full: true
    min: 280
    items:
    - title: Adoption
      body: Share of active users on the pilot pages who switched to the new view.
    - title: Retention
      body: Share who were still on it weeks later, not just on day one.
    - title: Switch-backs
      body: How many went back to the old view, and what they told us when they did.
    - title: Time on batch jobs
      body: Time to assign, update or notify a set of records, old view vs new.
    - title: Multi-row actions
      body: Share of actions run on more than one record at once.
    - title: Discovery
      body: Use of actions that used to sit deep in the row menu, like Suggest Trips and Mark as.
  - type: callout
    body: '**The bar to replace the old view:** most pilot users switch and stay, switch-backs stay rare, and batch jobs get faster, not slower.'
- id: outcome
  nav: Outcome
  kicker: Outcome
  title: It cleared the bar
  skimNote: 'In Full: the people who never switched.'
  blocks:
  - type: panel
    metrics:
    - value: Most
      label: pilot users switched to the new view and stayed on it
    - value: Rare
      label: switch-backs to the old view
    - value: Faster
      label: table-level jobs, by clients' own account
    - value: Every table
      label: now on one shared component
    tracking: []
  - type: text
    paras:
    - Exact figures are confidential.
  - type: text
    full: true
    title: The people who never switched
    paras:
    - Adoption wasn't 100%, so I followed up with the people who never turned the new view on. Most of them barely used tables. Their work lived elsewhere in the product. Low adoption in that group said nothing about the design, so it didn't block the rollout.
  - type: callout
    body: '**Next:** keyboard shortcuts for the top actions, and letting power users pin their own favourites.'
---
