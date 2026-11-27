---
# Migrated from the live case "jioevents-revamp" in site/index.html -> CONTENT.cases.
# Chapters keep the live sections in order. Blocks marked full: true only show in Full mode.
shortTitle: JioEvents Revamp
category: product
context: b2b
where: Jio Platforms
format: Case study
topics:
- Workflows
- Information architecture
chips: []
keywords:
- jioevents
- events
- virtual events
- webinar
- jiomeet
- organiser
- attendee
- retention
- csat
description: Reimagining Jio's virtual events platform end to end. Taking a boilerplate meeting tool and turning it into something organisers, speakers, and attendees actually enjoy using.
kicker: Product design · Enterprise SaaS
title: JioEvents Revamp
subtitle: Reimagining Jio's virtual events platform **end to end**. Taking a boilerplate meeting tool and turning it into ==something organisers, speakers, and attendees actually enjoy using==.
readTime:
  skim: 7 min
  full: 8 min
stats:
- value: '+133'
  unit: '%'
  label: Organiser retention, 21% to 49%
- value: '+48'
  unit: '%'
  label: Events conducted, 97 to 144
- value: −50
  unit: '%'
  label: Time to publish a first event, 2.3 days to 0.9
- value: +24 / +14
  label: Organiser and attendee CSAT points
facts:
- label: Role
  value: Product Design Lead, leading a team of 4 designers
- label: Team
  value: 1 Design Head, 1 Tech Lead, 1 CSM Lead, 3 PMs, 1 QA Lead
- label: Platform
  value: JioEvents, built on top of JioMeet
- label: Timeline
  value: 12 weeks, from research to evaluation
cover:
  src: img/site/jioevents/7.webp
  alt: JioEvents Revamp case study cover
links: []
# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: JioEvents is Jio's virtual events platform, built on JioMeet. More than thirteen hundred organisers use it every month.
  - label: Problem
    head: the problem
    say: It began as a webinar mode bolted onto a meeting tool, and organisers were leaving after their first event.
  - label: My part
    head: my part
    say: I led the design, with four designers, for twelve weeks, from research to evaluation.
  - label: What I did
    head: what I did
    say: We ran research and a competitor sweep across a hundred and twenty-five parameters, then rebuilt the information architecture and every journey, for organisers and attendees.
  - label: Result
    head: the result
    say: Six months after launch, organiser retention more than doubled, events grew by almost half, and a first event went live in under a day.
chapters:
- id: glance
  nav: At a glance
  kicker: At a glance
  title: The short version
  lede: Organiser retention more than doubled. Event creation grew by almost half. The time it took a first-time organiser to publish an event dropped from over two days to under one. Both organisers and attendees rated the new experience noticeably higher.
  blocks:
  - type: cards
    items:
    - label: The problem
      tone: red
      body: JioEvents began as **a webinar mode bolted onto a meeting tool**. It felt like a meeting room with an audience, and ==organisers were leaving after their first event==.
    - label: What I did
      tone: accent
      body: '**Led four designers** through a **12-week redesign** of the organiser and attendee journeys: research, a **125-parameter competitor sweep**, new information architecture, and UI across most modules.'
    - label: The result
      tone: green
      body: Six months after launch, ==organiser retention more than doubled==, **events grew by almost half**, and a first event went live in **under a day instead of over two**.
- id: overview
  nav: Overview
  kicker: Overview
  title: The project and my role
  lede: JioEvents is the virtual-events extension of JioMeet, Jio's meeting platform. Every month it serves **1300+ active organisers** and roughly 1.5 to 2 lakh attendees, adding up to **about 4 million cumulative attendee minutes**.
  blocks:
  - type: text
    paras:
    - It started life as a webinar mode bolted onto the meeting tool. That worked to get things off the ground, but it also meant the product looked and felt like a meeting room with an audience, not an event. **Organisers were leaving after their first event.** Attendees showed up, sat through, and left. ==Nobody hated it. Nobody loved it.==
    - I led the redesign as **Product Design Lead, running a team of four designers**. Beyond leading the team, I owned research direction, solution definition, and **hands-on UI execution across most of the modules**. I also stayed close to engineering and PM through the build so that what shipped matched what we designed.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/9.webp
      alt: My role and how the team was set up around the design lead
      caption: My role and how the team was set up around the design lead
  skimNote: There is more detail here in Full.
- id: approach
  nav: Approach
  kicker: Approach
  title: A 12-week plan, five stages
  lede: Research and analysis, defining the problem, ideation and wireframing, UI design, and evaluation.
  blocks:
  - type: text
    paras:
    - Each stage had **a concrete output that fed the next one**, so we were never debating in the abstract.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/10.webp
      alt: 'Execution plan: a 12-week timeline broken across five stages'
      caption: 'Execution plan: a 12-week timeline broken across five stages'
  skimNote: There is more detail here in Full.
- id: research
  nav: Research
  kicker: Research & analysis
  title: What worked, what hurt, and what the market was doing
  lede: '**Three tracks running in parallel.** Stakeholder sessions to figure out what people genuinely liked about the current product (==so we didn''t accidentally break it==).'
  blocks:
  - type: text
    paras:
    - User interviews and **CSM tracker data** to surface where organisers and attendees were actually stuck. And a **125+ parameter sweep** across Airmeet, Hopin, Hubilo, and BigMarker to see where the market was going.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/11.webp
      alt: 'What organisers loved about the product: trust, simplicity, streaming quality, sponsor value'
      caption: 'What organisers loved about the product: trust, simplicity, streaming quality, sponsor value'
    - src: img/site/jioevents/12.webp
      alt: 'Where users were stuck: customisation, engagement, networking, analytics, and the dull feel of it all'
      caption: 'Where users were stuck: customisation, engagement, networking, analytics, and the dull feel of it all'
    - src: img/site/jioevents/13.webp
      alt: Competitor analysis across 125+ parameters vs Airmeet, Hopin, Hubilo, and BigMarker
      caption: Competitor analysis across 125+ parameters vs Airmeet, Hopin, Hubilo, and BigMarker
  skimNote: There is more detail here in Full.
- id: personas
  nav: Personas
  kicker: Personas & requirements
  title: Three users, one platform
  lede: Whatever we built had to work equally well for **the organiser setting up an event**, **the speaker delivering it**, and **the attendee sitting through it**.
  blocks:
  - type: text
    paras:
    - Insights from interviews, personas, journey maps, and an audit of the old UI eventually mapped onto a shared set of requirements for each of them.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/14.webp
      alt: 'Redefined personas: Shristy the organiser, Dr. Rawat the speaker, Sohan the attendee'
      caption: 'Redefined personas: Shristy the organiser, Dr. Rawat the speaker, Sohan the attendee'
    - src: img/site/jioevents/14a.webp
      alt: Redesign requirements mapped to each of the three personas
      caption: Redesign requirements mapped to each of the three personas
  skimNote: There is more detail here in Full.
- id: dashboard
  nav: Dashboard
  kicker: Organiser journey
  title: Shristy at the dashboard
  lede: 'The old dashboard basically offered **two verbs**: start an event, or download a report. Everything else took a click or three to find.'
  blocks:
  - type: text
    paras:
    - The new home surfaces upcoming events, cross-event analytics, and a quick create action right on the first screen. ==Same organiser, a lot less hunting.==
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/15.webp
      alt: 'Old dashboard: event team hidden, no easy way to reuse assets from earlier events'
      caption: 'Old dashboard: event team hidden, no easy way to reuse assets from earlier events'
    - src: img/site/jioevents/16.webp
      alt: 'Old dashboard: analytics buried inside each event, with no cross-event view'
      caption: 'Old dashboard: analytics buried inside each event, with no cross-event view'
    - src: img/site/jioevents/17a.webp
      alt: What the new dashboard needed to do
      caption: What the new dashboard needed to do
    - src: img/site/jioevents/17b.webp
      alt: 'New dashboard: welcome state with quick create, schedule, and events analytics all in view'
      caption: 'New dashboard: welcome state with quick create, schedule, and events analytics all in view'
    - src: img/site/jioevents/17c.webp
      alt: Scheduled events with clear ongoing and upcoming states
      caption: Scheduled events with clear ongoing and upcoming states
    - src: img/site/jioevents/17d.webp
      alt: Overall events analytics visible right on the home
      caption: Overall events analytics visible right on the home
    - src: img/site/jioevents/17e.webp
      alt: Global left nav that ties every part of the platform together
      caption: Global left nav that ties every part of the platform together
  skimNote: There is more detail here in Full.
- id: event-creation
  nav: Event creation
  kicker: Organiser journey
  title: Event creation, first impressions
  lede: The old create-event modal was one cramped form and a slightly sad photo. The new flow splits it into **basic and additional information**, adds **visual category chips**, and treats event creation as a moment worth spending a bit of design on.
  blocks:
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/19.webp
      alt: 'Old event creation: a small, boring modal that made a poor first impression'
      caption: 'Old event creation: a small, boring modal that made a poor first impression'
    - src: img/site/jioevents/19b-1.webp
      alt: 'New event creation: full-screen, categorised, and a lot more inviting'
      caption: 'New event creation: full-screen, categorised, and a lot more inviting'
- id: setup
  nav: Setup
  kicker: Organiser journey
  title: Setup and customisation, organising the chaos
  lede: ==Setup was where organisers dropped off.== Too many settings, no grouping, no sense of what belonged with what.
  blocks:
  - type: text
    paras:
    - I laid out every card the platform exposed, sorted them into **four buckets** (Event and Team, Setup, Customise, Content), and **rebuilt the information architecture** around those groups.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/20.webp
      alt: 'Old setup: a wall of toggles that overwhelmed the organiser'
      caption: 'Old setup: a wall of toggles that overwhelmed the organiser'
    - src: img/site/jioevents/21.webp
      alt: 'Card sort: every setting grouped into four coherent buckets'
      caption: 'Card sort: every setting grouped into four coherent buckets'
    - src: img/site/jioevents/22.webp
      alt: New global navigation reflecting the grouped information architecture
      caption: New global navigation reflecting the grouped information architecture
    - src: img/site/jioevents/23.webp
      alt: New in-event settings with clear cards, previews, and inline explanations
      caption: New in-event settings with clear cards, previews, and inline explanations
    - src: img/site/jioevents/24.webp
      alt: Setup screen detail
    - src: img/site/jioevents/25.webp
      alt: Setup screen detail
    - src: img/site/jioevents/26.webp
      alt: Setup screen detail
    - src: img/site/jioevents/27.webp
      alt: Setup screen detail
  skimNote: There is more detail here in Full.
- id: live-event
  nav: Live event
  kicker: Organiser journey
  title: Live event, controls in reach
  lede: While the event is live, the organiser needs to nudge, moderate, and monitor **without pulling attention away from the audience**.
  blocks:
  - type: text
    paras:
    - The new live controls surface **the fast actions right where the hand goes**, and keep the rest tucked away until you ask for them.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/28.webp
      alt: 'Live event: starting layout wireframe'
      caption: 'Live event: starting layout wireframe'
    - src: img/site/jioevents/29.webp
      alt: 'Live event: control affordances appearing on demand'
      caption: 'Live event: control affordances appearing on demand'
    - src: img/site/jioevents/30.webp
      alt: 'Live event: moderation controls'
      caption: 'Live event: moderation controls'
    - src: img/site/jioevents/31.webp
      alt: 'Live event: engagement panel'
      caption: 'Live event: engagement panel'
    - src: img/site/jioevents/32.webp
      alt: 'Live event: final high-fidelity view'
      caption: 'Live event: final high-fidelity view'
    - src: img/site/jioevents/33.webp
      alt: 'Live event: organiser view with sponsor rail'
      caption: 'Live event: organiser view with sponsor rail'
  skimNote: There is more detail here in Full.
- id: post-event
  nav: Post-event
  kicker: Organiser journey
  title: Post-event, closing the loop
  lede: 'The old flow ended with a "download reports" button and **a folder full of PDFs**. The new post-event surface ==tells a story instead==: a summary, an engagement timeline, video snippets, and shareable takeaways.'
  blocks:
  - type: text
    paras:
    - '**Designed to be read, not filed.**'
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/34.webp
      alt: 'Old post-event: download the reports and figure it out yourself'
      caption: 'Old post-event: download the reports and figure it out yourself'
    - src: img/site/jioevents/35.webp
      alt: 'New post-event: summary, engagement timeline, video snippets, and reports in one place'
      caption: 'New post-event: summary, engagement timeline, video snippets, and reports in one place'
  skimNote: There is more detail here in Full.
- id: attendee
  nav: Attendee
  kicker: Attendee journey
  title: 'Sohan: arrive, join, engage, connect'
  lede: Attendees don't sign up for logistics. ==They sign up for the event.==
  blocks:
  - type: text
    paras:
    - The new attendee flow leads with a branded landing page, opens straight into the main stage, and layers in networking, contests, and booths **without ever getting in the way** of what people came for.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/jioevents/36.webp
      alt: 'Attendee flow: before'
      caption: 'Attendee flow: before'
    - src: img/site/jioevents/37.webp
      alt: 'Attendee flow: landing detail'
      caption: 'Attendee flow: landing detail'
    - src: img/site/jioevents/38.webp
      alt: 'Attendee flow: event discovery'
      caption: 'Attendee flow: event discovery'
    - src: img/site/jioevents/39.webp
      alt: 'Attendee flow: registration'
      caption: 'Attendee flow: registration'
    - src: img/site/jioevents/40.webp
      alt: 'Attendee landing page: branded and engaging'
      caption: 'Attendee landing page: branded and engaging'
    - src: img/site/jioevents/41.webp
      alt: 'Attendee flow: schedule check'
      caption: 'Attendee flow: schedule check'
    - src: img/site/jioevents/42.webp
      alt: 'Attendee flow: joining the main event'
      caption: 'Attendee flow: joining the main event'
    - src: img/site/jioevents/43.webp
      alt: 'Attendee flow: sponsor rails and reactions'
      caption: 'Attendee flow: sponsor rails and reactions'
    - src: img/site/jioevents/44.webp
      alt: 'Attendee flow: engagement panel'
      caption: 'Attendee flow: engagement panel'
    - src: img/site/jioevents/44a.webp
      alt: 'Attendee main stage: high-fidelity view with sponsors and reactions'
      caption: 'Attendee main stage: high-fidelity view with sponsors and reactions'
    - src: img/site/jioevents/45.webp
      alt: 'Attendee flow: post-event follow up'
      caption: 'Attendee flow: post-event follow up'
  skimNote: There is more detail here in Full.
- id: results
  nav: Results
  kicker: Did it work?
  title: Measuring against the old product
  lede: To know whether the redesign actually moved the needle, we set up **a clean before and after**.
  blocks:
  - type: text
    paras:
    - '**Six months of pre-launch analytics, then six months of post-launch analytics**, for the same set of metrics. Alongside that, user observations and interviews gave us the qualitative side of the story.'
    - 'The metrics we cared about were the ones **tied to the pain we''d heard in research**: organiser retention, number of events created, time to publish the first event, CSAT for both sides, and how much attendees were actually clicking during a live event.'
    full: true
  - type: metrics
    items:
    - title: Organiser Retention Rate
      delta: +133%
      body: Organisers who came back to run another event within six months.
      before: 21%
      after: 49%
    - title: Total Events Conducted
      delta: +48%
      body: Events created and run on the platform over six months.
      before: 97 events
      after: 144 events
    - title: Average Event Publish Time
      delta: −50%
      body: How long a new organiser took to publish their first event after signing up.
      before: 2.3 days
      after: 0.9 days
    - title: Attendee Interaction Rate
      delta: +57%
      body: Polls, chats, reactions, and comments per attendee per 60 mins of event.
      before: 7 clicks
      after: 11 clicks
    - title: Organiser CSAT
      delta: +24 pts
      body: Satisfaction rating (4+ out of 5) collected from organisers after each event.
      before: 65%
      after: 89%
    - title: Attendee CSAT
      delta: +14 pts
      body: Satisfaction rating (4+ out of 5) collected from attendees after each event.
      before: 74%
      after: 88%
  skimNote: There is more detail here in Full.
- id: reflection
  nav: Reflection
  kicker: Reflection
  title: What I'm taking with me
  lede: A revamp of this size only lands with **tight planning**, **honest conversations with stakeholders**, and **a team that trusts each other** enough to execute in parallel.
  blocks:
  - type: text
    paras:
    - Three things stuck with me.
    full: true
  - type: points
    cols: 2
    items:
    - title: Planning and execution
      body:
      - A 12-week plan sounds like a lot of scaffolding until you're in week four and everyone knows what "done" means for the current stage. **Time spent up front kept us out of loops later.**
    - title: Stakeholder collaboration
      body:
      - Product, engineering, CSM, and business each had their own version of what "better" meant. Getting to a shared version took **real conversations, not just kickoff decks**.
    - title: Team co-ordination
      body:
      - Four designers moving in parallel needed clear ownership, **one source of truth for the design system**, and short daily loops so we caught drift before it compounded.
  - type: callout
    body: Make it exist first. Make it better later.
  - type: text
    paras:
    - A note to my future self, more than a takeaway.
  skimNote: There is more detail here in Full.
---
