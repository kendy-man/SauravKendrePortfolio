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
description: A self-serve knowledge base for a multi-product logistics platform, redesigned around how users actually look for things.
kicker: Website design · Enterprise logistics
title: Help Centre Redesign
subtitle: A self-serve knowledge base for a multi-product logistics platform, redesigned **around how users actually look for things**.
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
  title: What this looked like vs. what it actually was
  lede: On paper this was **a website refresh**. In practice ==it was a wayfinding problem==.
  blocks:
  - type: text
    paras:
    - LogiNext is a logistics platform with very different user types living inside the same product. Dispatchers, shippers, drivers, and internal teams all spend hours in the system every day, and all of them sometimes need to look something up. The old Help Centre **treated them as one audience**. Articles for dispatchers sat next to articles for drivers, with no categorisation, no segmentation, and no fast path to the thing you actually came for.
    - For users who live in the product all day, that friction compounds. **A 30-second lookup that takes 3 minutes**, repeated across thousands of users, ==becomes a real operational cost==.
    full: true
  - type: callout
    body: How do you build one Help Centre for multiple products and multiple audiences, without making any of them feel like an afterthought?
  skimNote: There is more detail here in Full.
- id: problem
  nav: Problem
  kicker: The problem
  title: What was actually breaking
  lede: 'The old Help Centre had a few specific problems, but they all rolled up to the same thing: ==the page didn''t reflect how users thought about their own work==.'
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
      - Excessive vertical space pushed the actual content below the fold.
    - title: Static, unloved article pages
      body:
      - Nothing about the layout made reading or scanning easier.
  - type: text
    paras:
    - None are dramatic on their own. Together they meant **most users gave up on the Help Centre and pinged support** instead, exactly what it existed to prevent.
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
  lede: The article database and backend architecture had to stay as-is. ==I was redesigning the surface, not the system.==
  blocks:
  - type: text
    paras:
    - That sounds like a limitation, but it actually clarified the work. This was never going to be a content overhaul. It was **a navigation and presentation problem**. Every design decision had to earn its place by helping users find existing content faster, not by restructuring what that content was.
    full: true
  skimNote: There is more detail here in Full.
- id: audiences
  nav: Audiences
  kicker: Information architecture
  title: Start from the audience, not the content
  lede: The first move was rebuilding the IA ==around who is using the Help Centre, not what articles exist==.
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
    - Sounds obvious in hindsight, but the old Help Centre never made this split explicit. By putting the product segmentation **on the landing page itself**, a user lands and immediately sees the part of the system they actually work in. The cognitive load of "is this article for me?" **drops to near zero**.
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
  lede: The part of this project I'm most proud of **isn't on the final screen**. ==It's how we got to the final screen.==
  blocks:
  - type: text
    paras:
    - 'A normal wireframing cycle goes: designer drafts in Figma, sends to stakeholders, waits, gets feedback over a few days, iterates, sends again. For a project with CEO and VP-of-Product visibility, **that loop eats weeks**.'
    - Instead, I used Lovable.app to generate a working preliminary version of the landing page directly, then ran a live working session with stakeholders against that artefact instead of static wireframes. **Edits happened in the room. Decisions happened in the room.** Foundational approval that would normally take a week **happened in 3–4 hours**.
    - 'This wasn''t AI as a novelty. It was AI used to remove a specific bottleneck in the design process: **the asynchronous feedback gap**. The output was a wireframe everyone had already agreed to, which made the high-fidelity phase dramatically faster because nothing fundamental was still under negotiation.'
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
  lede: With the wireframe locked, I moved into Figma for the visual layer. This was where the design system came together, and where I made **the calls that would carry across every future Help Centre page**.
  blocks:
  - type: points
    cols: 2
    items:
    - title: Colour, why purple
      body:
      - Modern and technological **without being as overused as blue** in logistics/SaaS. Reads as premium for enterprise buyers. Vibrant enough to anchor an information-dense interface without feeling sterile.
      - It became the unifying visual element across all five product areas, the segmentation could have visually fragmented the site, **the shared colour ties it back together**.
      tag: Decision 1
    - title: Typography, Open Sans, with a reason
      body:
      - Open Sans for primary, Noto Sans as fallback. **Practical, not aesthetic.** LogiNext operates across multiple regions and languages. Open Sans has **broad language coverage**, an open-source licence, and renders cleanly at the small sizes a docs site needs.
      - A flashier display face would have looked nicer in a portfolio screenshot. ==It would have failed users reading docs in Hindi, Arabic, or Spanish.==
      tag: Decision 2
    - title: Handoff, a real design system
      body:
      - Formalised colour, type scale, spacing, and component specs into a Style Guide. Engineering got **a single source of truth** instead of measuring screenshots.
      - '**A few days upfront. Weeks saved during build.**'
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
    - 'It''s still early days, so **I''m not going to fabricate impact numbers**. What I can say: the team has ==stopped pointing at the Help Centre as a known weakness==, and the architecture decisions made here are **already being reused** in adjacent product surfaces.'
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
    - title: Audience segmentation beats content reorganisation when you can't touch the backend
      body:
      - I couldn't restructure the article database, but I could **restructure how users approach it**. Most of the user-facing improvement came from that single move.
    - title: AI is most useful when it removes a process bottleneck, not when it adds a feature
      body:
      - Using Lovable for stakeholder-facing wireframes compressed a multi-week loop into hours. The design quality didn't come from AI. ==The speed of consensus did.==
    - title: Colour and font choices deserve real reasoning in B2B
      body:
      - Purple wasn't a vibe. Open Sans wasn't a default. Both have specific jobs in a multilingual, enterprise, docs-heavy product, and being able to explain those jobs out loud is part of being **a designer instead of a stylist**.
    - title: Design systems pay for themselves at handoff
      body:
      - Upfront cost of formalising tokens and components looks like overhead. At build time, it's the thing that prevents engineers from **rebuilding a button six different ways**.
- id: team
  nav: Team
  kicker: Team
  title: Sole designer, not solo
  lede: '**Two Product Managers** ran functional execution. The **Tech Writing team** owned the content side and shaped the information architecture with me.'
  blocks:
  - type: text
    paras:
    - '**The CEO and VP of Product were direct stakeholders**, which raised the stakes on stakeholder alignment, which is why the synchronous AI wireframing session mattered as much as it did.'
    full: true
  skimNote: There is more detail here in Full.
---
