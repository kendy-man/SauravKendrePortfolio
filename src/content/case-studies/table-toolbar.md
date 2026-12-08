---
# Copy and figures from loginext-table-toolbar-page.zip (27 Nov 2026), retold in the order it happened,
# from Saurav's own account: found as a new joiner during UAT, analysed in spare time, iterated,
# tested with other new joiners, validated with account managers, shipped behind an opt-in switch.
# No adoption or usage metrics were tracked, so none are claimed.
shortTitle: One toolbar for every table
category: focused
context: b2b
where: LogiNext
format: Short read
topics: [Workflows, Interaction design, Usability]
chips: []
keywords: [table, toolbar, row actions, bulk actions, batch, selection, list view, data table, row menu, uat, usability testing, new joiners, onboarding, discoverability, opt in, switch, component]
description: "As a new joiner I couldn't find the actions I needed during UAT. I took it on in my spare time, tested it with other new joiners, and replaced per-row menus with one toolbar on every table."

kicker: "LogiNext · Enterprise logistics SaaS"
title: "One toolbar for every table"
subtitle: "I found this problem as a new joiner, hunting for actions during UAT. Row actions hid in a menu at the end of each row. I moved them into one toolbar above the table, tested it with other new joiners, and built it once for every list view in the product."
readTime: { skim: "2 min", full: "5 min" }
stats:
  - { value: "10+", label: "actions per row, pulled out of hiding" }
  - { value: "4 to 40", label: "columns, one pattern for all of them" }
  - { value: "5", label: "wireframe directions, tested with new joiners" }
  - { value: "1 click", label: "back to the old view, any time" }
facts:
  - { label: "Role", value: "Lead product designer" }
  - { label: "Team", value: "Me + frontend engineers" }
  - { label: "Timeline", value: "Under a month" }
  - { label: "Shipped to", value: "Every table", live: true }
cover:
  src: img/table-toolbar/01-hero-orders-table.webp
  alt: "The orders table with the new toolbar"

chapters:
  - id: found
    nav: How I found it
    kicker: How I found it
    title: "I was the user who couldn't find the button"
    lede: "I was new at LogiNext and doing UAT on a few designs. To test them I had to perform actions on tables, and I couldn't find the right ones."
    blocks:
      - type: text
        paras:
          - "Every action was tucked away somewhere, and finding it took far longer than it should have. Most of my time went into discovery, not into the test itself."
          - "**It felt like a problem I could solve.** So I noted it down, to come back and test when I had time."

  - id: problem
    nav: The problem
    kicker: The problem
    title: "The work was in the tables. The actions were hidden."
    lede: "When I had some spare time, I went back and analysed the current UI properly. Four problems stood out, and they were worth my spare time."
    skimNote: "In Full: the four heuristics it failed, and why tables came first."
    blocks:
      - type: points
        cols: 2
        items:
          - { title: "Invisible", body: ["Every action sat behind an icon at the end of the row. You only found them by opening it."] }
          - { title: "One row at a time", body: ["Most ops jobs are batch jobs: assign 40 orders, notify 12 riders."] }
          - { title: "In the way", body: ["The actions column had to be pinned on wide tables, eating space from the data."] }
          - { title: "Long and nested", body: ["10+ items in one list, with sub-menus under Mark as and Notify."] }
      - type: text
        full: true
        title: "Why it's a problem"
        paras: ["It failed four heuristics at once:"]
      - type: list
        full: true
        items:
          - "**Visibility of choices.** Actions were hidden until you opened a menu."
          - "**Recognition over recall.** People had to remember which menu an action lived in."
          - "**Flexibility and efficiency.** No way to act on many records, in a product built on batch work."
          - "**Minimise cognitive load.** A long, nested list to read through on every click, and a pinned column taking space from the data."
      - type: callout
        full: true
        body: "**Why tables.** Tables are where ops teams spend most of their shift, so small friction there adds up every day. And every new feature added another item to the row menu. Left alone, it would only get worse."
      - type: figs
        items:
          - { src: img/table-toolbar/02-before-row-menus.webp, alt: "Before: one menu per row, 10+ actions, some nested.", caption: "Before: one menu per row, 10+ actions, some nested." }

  - id: approach
    nav: The approach
    kicker: The approach
    title: "Sort every action by what it touches"
    skimNote: "In Full: why scope, not the menu, was the real fix."
    blocks:
      - type: timeline
        steps:
          - { title: "Inventory", body: "Listed every action on every table." }
          - { title: "Split by scope", body: "Acts on selected rows (assign, update, notify) or on the whole table (paging, export, filters)?" }
          - { title: "Rank by use", body: "Usage data decided what goes in front. The long tail goes under More." }
          - { title: "One rule", body: "Actions always stay visible. What you select decides what's clickable." }
      - type: callout
        full: true
        body: "**Why this approach.** The real mess wasn't the menu. It was that record actions had no home of their own, so they got crammed into every row. Sorting by scope gave each kind of action a natural place. Ranking by usage, not by the order features were built, put the everyday actions in front. And one availability rule made the toolbar predictable on every table."

  - id: wireframes
    nav: Wireframes
    kicker: Wireframes
    title: "Five directions to put in front of people"
    lede: "I created five directions to give actions a home. Four were dropped. Here is the catch in each."
    blocks:
      - type: figs
        cols: 2
        items:
          - { src: img/table-toolbar/07-rejected-a-row-icons.webp, alt: "Concept A: icons in every row", caption: "**A · Icons in every row.** Saves a click, keeps every other problem. Icons need tooltips." }
          - { src: img/table-toolbar/08-rejected-b-hover.webp, alt: "Concept B: actions on hover", caption: "**B · Show on hover.** Tidy, but invisible while scanning. No batch actions, no hover on touch." }
          - { src: img/table-toolbar/09-rejected-c-floating-bar.webp, alt: "Concept C: floating bar", caption: "**C · Floating bar.** Good for batches, but covers the last rows and the pager." }
          - { src: img/table-toolbar/10-rejected-d-toolbar-swap.webp, alt: "Concept D: toolbar swap", caption: "**D · Swap the toolbar.** Closest to final. Lost paging, export and filters mid-task." }

  - id: testing
    nav: Testing
    kicker: Testing with new joiners
    title: "I tested it on people in the same spot I'd been in"
    lede: "I ran the iterations with other people who had just joined the company, the same position I had been in. I gave them actions to perform and measured how they got there."
    blocks:
      - type: cards
        title: What I measured
        min: 200
        items:
          - { title: "Time to complete", body: "How long the action took, start to finish." }
          - { title: "Route taken", body: "The path they took to reach the action." }
          - { title: "Time to discover", body: "How long it took to find the action at all." }
          - { title: "Errors", body: "The mistakes they made on the way." }
      - type: text
        paras:
          - "**The data picked the design.** Based on it, I finalised direction E. It kept D's idea that selection deserves its own space, without taking anything away to make room. The new design felt easier, and friendlier to bulk and repeated actions on a table."
          - "Then I **validated it with the account managers** before it went into the product."
      - type: figs
        items:
          - { src: img/table-toolbar/12-wireframe-to-product.webp, alt: "Concept E, from wireframe to product.", caption: "Concept E, from wireframe to product." }

  - id: shipped
    nav: What shipped
    kicker: What shipped
    title: "Two zones, one count between them"
    skimNote: "In Full: why position tells you scope."
    blocks:
      - type: figs
        items:
          - { src: img/table-toolbar/03-anatomy.webp, alt: "Row actions on the left, table tools on the right.", caption: "Row actions on the left, table tools on the right." }
      - type: points
        cols: 2
        items:
          - { title: "Left: row actions", body: ["Directly above the checkboxes that feed them. Frequent ones in front."] }
          - { title: "Right: table tools", body: ["Paging, export, filters, columns. Next to the pager they belong with."] }
          - { title: "Middle: the count", body: ["You know how many records your next click will touch."] }
          - { title: "Faded, not hidden", body: ["Unavailable actions dim instead of disappearing, so the layout never jumps and fast users can work by position."] }
      - type: callout
        full: true
        body: "**Why this layout.** Position tells you scope before you read a label: anything on the left acts on your selection, anything on the right acts on the whole table. Putting the count between them answers the riskiest question, \"how many records will this touch?\", right before you click."
      - type: figs
        items:
          - { src: img/table-toolbar/04-selection-states.webp, alt: "Same layout at 0, 1 and 3 selected. Only what's clickable changes.", caption: "Same layout at 0, 1 and 3 selected. Only what's clickable changes." }

  - id: rollout
    nav: Rollout
    kicker: Rollout
    title: "A switch, not a swap"
    lede: "Nobody had their tables changed under them. The new view shipped behind a switch, so people could move over when they were ready."
    blocks:
      - type: timeline
        steps:
          - { title: "Switch on", body: "A \"new table view\" switch, first on Trips, Orders, Milestones and Order Requests." }
          - { title: "Safety net", body: "Going back to the old view was always one click." }
          - { title: "One component", body: "Built once, so every table gets the same toolbar." }
      - type: figs
        items:
          - { src: img/table-toolbar/11-rollout-opt-in-switch.webp, alt: "The opt-in switch. The new view is the shipped product.", caption: "The opt-in switch. The new view is the shipped product." }

  - id: holds
    nav: Why it holds up
    kicker: Why it holds up
    title: "Six principles, on every table"
    lede: "Different data, same toolbar. These are what make it feel the same everywhere."
    blocks:
      - type: panel
        metrics: []
        trackingTitle: "The principles behind it"
        tracking:
          - { title: "Consistency", body: "Same place, same behaviour on every table." }
          - { title: "Familiar idiom", body: "Select, then act. Like email and file managers." }
          - { title: "Visible choices", body: "Labelled actions you can see before you need them." }
          - { title: "Design for errors", body: "Actions that don't fit the selection can't be clicked." }
          - { title: "Scope by position", body: "Row actions by the rows, table tools by the pager." }
          - { title: "Feedback", body: "Rows highlight and the count updates on every tick." }
      - type: figs
        items:
          - { src: img/table-toolbar/06-same-pattern-two-tables.webp, alt: "Orders and delivery associates: different data, same toolbar.", caption: "Orders and delivery associates: different data, same toolbar." }
      - type: callout
        body: "**Next:** keyboard shortcuts for the top actions, and letting power users pin their own favourites."
---
