---
# Migrated from the live case "help-centre-redesign" in site/index.html -> CONTENT.cases.
# Chapters keep the live sections in order. Blocks marked full: true only show in Full mode.
shortTitle: Help Centre redesign
category: product
context: b2b
where: LogiNext
format: Case study
topics:
- Information architecture
chips: []
keywords:
- help centre
- help center
- knowledge base
- support
- self-serve
- lovable
- chatbot
- navigation
description: A self-serve knowledge base for a multi-product logistics platform, redesigned around how users look for things.
kicker: Website design · Enterprise logistics
title: Help Centre Redesign
subtitle: A self-serve knowledge base for a multi-product logistics platform, redesigned **around how users look for things**.
readTime:
  skim: 4 min
  full: 6 min
stats:
- value: 3 to 4
  unit: hrs
  label: To foundational sign-off that normally takes a week
- value: '6'
  label: Entry points, one per audience, on the landing page
- value: '0'
  label: Changes to the article database or backend
facts:
- label: Role
  value: Sole Product Designer · end-to-end
- label: Stakeholders
  value: CEO · VP of Product · 2 PMs · Tech Writing
- label: Timeline
  value: ~10 iterations · multi-week effort
- label: Platforms
  value: Web · responsive across breakpoints
cover:
  src: img/site/572tCwafeoN5IuT43RXvSTWJI6M.webp
  alt: Help Centre Redesign, final design
links:
- label: Figma design compilation
  href: https://embed.figma.com/design/Br3yz1JTaMTluKtC5flivY/Design-Compilation?node-id=40000023-23867
- label: Open the final Figma file
  href: https://embed.figma.com/design/uCTCRURMthmODcPXDjKAv8/HelpCentre?node-id=0-1
# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: LogiNext has one Help Centre for all its products, used by dispatchers, shippers, drivers and employees.
  - label: Problem
    head: the problem
    say: It was one flat pile of articles. A thirty-second lookup took three minutes, so most people gave up and pinged support.
  - label: My part
    head: my part
    say: I was the sole designer, end to end, working with the CEO, the VP of Product, two PMs and tech writing.
  - label: What I did
    head: what I did
    say: I rebuilt the landing page around who is asking, without touching the article database, and ran the stakeholder review live on a working wireframe.
  - label: Result
    head: the result
    say: Sign-off took three to four hours instead of about a week. It shipped with audience-first navigation. It is early, so I am not claiming impact numbers yet.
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
      body: One flat pile of articles for dispatchers, shippers, drivers and employees. ==A 30-second lookup took 3 minutes==, so most people gave up and **pinged support**.
    - label: What I did
      tone: accent
      body: Rebuilt the landing page **around who is asking**, **without touching the article database**. Ran the stakeholder review live against **a Lovable-built wireframe** instead of static screens.
    - label: The result
      tone: green
      body: Shipped with **audience-first navigation**, a responsive design system and a slot reserved for the AI chatbot. It is early, so there are **no impact numbers to claim yet**.
- id: framing
  nav: Framing
  kicker: The framing
  title: A website refresh with a wayfinding problem inside
  lede: On paper this was **a website refresh**. Once I dug in, ==I found a wayfinding problem==.
  blocks:
  - type: text
    paras:
    - LogiNext is a logistics platform with very different user types living inside the same product. Dispatchers, shippers, drivers, and internal teams all spend hours in the system every day, and all of them sometimes need to look something up. The old Help Centre **treated them as one audience**. Articles for dispatchers sat next to articles for drivers, with no categorisation, no segmentation, and no fast path to what you came for.
    - For users who live in the product all day, that friction adds up. **A 30-second lookup that takes 3 minutes**, repeated across thousands of users, ==costs real hours of operations time==.
    full: true
  - type: callout
    body: How do you build one Help Centre for multiple products and multiple audiences, without making any of them feel like an afterthought?
  skimNote: There is more detail here in Full.
- id: problem
  nav: Problem
  kicker: The problem
  title: What was breaking
  lede: 'The old Help Centre had a few specific problems, and they all came from one root: ==the page didn''t match how users thought about their own work==.'
  blocks:
  - type: points
    cols: 2
    items:
    - title: Flat content pile
      body:
      - '**No product segmentation.** A dispatcher fixing a routing issue had to wade through articles about driver app installations.'
    - title: Too many steps between related articles
      body:
      - Navigation between adjacent topics took unnecessary clicks.
    - title: Headers ate the page
      body:
      - Oversized headers pushed the content below the fold.
    - title: Static, unloved article pages
      body:
      - Nothing about the layout made reading or scanning easier.
  - type: text
    paras:
    - None are dramatic on their own. Together they meant **most users gave up on the Help Centre and pinged support** instead, which is what the Help Centre exists to prevent.
    full: true
  - type: video
    label: The old Help Centre, walkthrough
    href: https://www.youtube.com/watch?v=7bXkSIbvtX8
    host: YouTube
    caption: The legacy Help Centre, flat, undifferentiated, slow to scan.
  skimNote: There is more detail here in Full.
- id: constraint
  nav: Constraint
  kicker: The constraint
  title: The one rule I couldn't break
  lede: The article database and backend architecture had to stay as-is. ==I could redesign the surface and nothing underneath it.==
  blocks:
  - type: text
    paras:
    - The limit made the work clearer. I had **a navigation and presentation problem**, and a content overhaul was off the table. Each design decision had to help users find existing content faster.
    full: true
  skimNote: There is more detail here in Full.
- id: audiences
  nav: Audiences
  kicker: Information architecture
  title: Start from the audience
  lede: I started by rebuilding the IA ==around who uses the Help Centre==, instead of around the articles that exist.
  blocks:
  - type: text
    paras:
    - I mapped the audiences and the products they use.
    full: true
  - type: points
    cols: 3
    items:
    - title: LogiNext Dispatcher
      body:
      - Dispatch & operations teams
    - title: LogiNext Shipper
      body:
      - Customers shipping through the platform
    - title: LogiNext Driver
      body:
      - Drivers on the road
    - title: Internal Knowledge Base
      body:
      - Employees
    - title: Misc & Web Links
      body:
      - Tracking URLs, product links, edge cases
    - title: AI Chatbot Slot
      body:
      - Reserved on day one for a future release
  - type: text
    paras:
    - It sounds obvious now, but the old Help Centre never made this split explicit. With the product segmentation **on the landing page itself**, you land and see the part of the system you work in. You stop asking **"is this article for me?"**
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/572tCwafeoN5IuT43RXvSTWJI6M.webp
      alt: Audience-first categorisation, segmentation exposed on the landing page itself.
      caption: Audience-first categorisation, segmentation exposed on the landing page itself.
  skimNote: There is more detail here in Full.
- id: process
  nav: Process
  kicker: Process
  title: Using AI to compress the stakeholder loop
  lede: I'm proudest of **how we got to the final screen**, more than the screen itself.
  blocks:
  - type: text
    paras:
    - 'A normal wireframing cycle goes: designer drafts in Figma, sends to stakeholders, waits, gets feedback over a few days, iterates, sends again. For a project with CEO and VP-of-Product visibility, **that loop takes weeks**.'
    - Instead, I used Lovable.app to generate a working preliminary version of the landing page directly, then ran a live working session with stakeholders against that artefact instead of static wireframes. **We made edits and decisions in the room.** Foundational approval that would normally take a week **took 3–4 hours**.
    - 'I used AI to remove one bottleneck in the design process: **the asynchronous feedback gap**. We came out with a wireframe everyone had already agreed to, so the high-fidelity phase went much faster. Nothing fundamental was still under negotiation.'
    full: true
  - type: video
    label: The stakeholder session against a Lovable-built wireframe
    href: https://www.youtube.com/watch?v=F1tC-cVUyRA
    host: YouTube
    caption: Stakeholder working session against a Lovable-built wireframe.
  skimNote: There is more detail here in Full.
- id: high-fidelity
  nav: High fidelity
  kicker: High fidelity
  title: Figma, and the calls I made
  lede: With the wireframe locked, I moved into Figma for the visual layer. There I built the design system and made **the calls that carry across future Help Centre pages**.
  blocks:
  - type: points
    cols: 2
    items:
    - title: Colour, why purple
      body:
      - Modern and technological **without being as overused as blue** in logistics/SaaS. Reads as premium for enterprise buyers. Vibrant enough to anchor an information-dense interface without feeling sterile.
      - The segmentation could have split the site visually across five product areas. **The shared purple ties them together.**
      tag: Decision 1
    - title: Typography, Open Sans, with a reason
      body:
      - Open Sans for primary, Noto Sans as fallback. **I chose it for practical reasons.** LogiNext operates across multiple regions and languages. Open Sans has **broad language coverage**, an open-source licence, and renders cleanly at the small sizes a docs site needs.
      - A flashier display face would have looked nicer in a portfolio screenshot. ==It would have failed users reading docs in Hindi, Arabic, or Spanish.==
      tag: Decision 2
    - title: Handoff, a real design system
      body:
      - Formalised colour, type scale, spacing, and component specs into a Style Guide. Engineering got **a single source of truth** instead of measuring screenshots.
      - '**It took a few days upfront and saved weeks during build.**'
      tag: Decision 3
- id: outcome
  nav: Outcome
  kicker: What shipped
  title: The outcome
  lede: The redesigned Help Centre went live with the new **audience-segmented landing page**, the **responsive design system** across breakpoints, and the architecture in place for **the AI chatbot** to slot in during the next release.
  blocks:
  - type: text
    paras:
    - QA ran as a full UAT cycle, tracked through JIRA, validating that the build matched the approved design and that usability held up under real article browsing patterns.
    - 'It''s still early, so **I won''t claim impact numbers**. The team has ==stopped pointing at the Help Centre as a known weakness==, and adjacent product surfaces **already reuse its architecture decisions**.'
    full: true
  - type: video
    label: The shipped Help Centre, walkthrough
    href: https://www.youtube.com/watch?v=rEGYr0GqPJw
    host: YouTube
    caption: The shipped Help Centre, audience-first, responsive, designed for scanning.
  skimNote: There is more detail here in Full.
- id: takeaways
  nav: Takeaways
  kicker: Takeaways
  title: What I'd take into the next problem
  blocks:
  - type: points
    cols: 2
    items:
    - title: When you can't touch the backend, segment by audience
      body:
      - I couldn't restructure the article database, but I could **restructure how users approach it**. Most of the user-facing improvement came from that one move.
    - title: Use AI to remove a process bottleneck
      body:
      - Lovable wireframes in front of stakeholders turned a multi-week loop into hours. AI didn't add design quality. ==It sped up agreement.==
    - title: Colour and font choices deserve real reasoning in B2B
      body:
      - I picked purple and Open Sans for specific jobs in a multilingual, enterprise, docs-heavy product. I should be able to **explain those jobs out loud**.
    - title: Design systems pay for themselves at handoff
      body:
      - Formalising tokens and components looks like overhead upfront. At build time, it stops engineers from **rebuilding a button six different ways**.
- id: team
  nav: Team
  kicker: Team
  title: Sole designer, with a team
  lede: '**Two Product Managers** ran functional execution. The **Tech Writing team** owned the content side and shaped the information architecture with me.'
  blocks:
  - type: text
    paras:
    - '**The CEO and VP of Product were direct stakeholders**, so alignment carried high stakes. That made the live AI wireframing session matter even more.'
    full: true
  skimNote: There is more detail here in Full.
---
