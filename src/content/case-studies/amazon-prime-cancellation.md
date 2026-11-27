---
# Migrated from the live case "amazon-prime-cancellation" in site/index.html -> CONTENT.cases.
# Chapters keep the live sections in order. Blocks marked full: true only show in Full mode.
shortTitle: Cancelling Prime Video, measured
category: research
context: academic
where: IDC, IIT Bombay
format: Study
topics:
- Usability
chips: []
keywords:
- prime
- amazon
- cancellation
- unsubscribe
- sus
- sherpa
- tobii
- eye tracking
- heuristic
- hfid
- dark patterns
description: A human-factors teardown of the mobile cancellation flow, and a redesign that cut exit time in half.
kicker: Human factors · UX research
title: Unsubscribing from Amazon Prime
subtitle: A human-factors teardown of the mobile cancellation flow, and a redesign that ==cut exit time in half==.
readTime:
  skim: 5 min
  full: 7 min
stats:
- value: 54.6 → 26.8
  unit: s
  label: Time on task, about 51% faster
- value: 11 → 5
  label: Taps to reach a confirmed cancel
- value: 38.5 → 92
  label: SUS score, grade F to grade A
- value: 5 of 5
  label: Predicted errors matched the heatmaps
facts:
- label: Role
  value: Heuristic audit co-lead, SHERPA, redesign prototype & visual system
- label: Team
  value: Siddhesh Shirsekar · Saurav Kendre · Anagha Dandekar
- label: Mentor
  value: Prof. Swati Pal, IDC IIT Bombay
- label: Timeline
  value: 5 days · ~60 hours · Amazon Prime mobile (India)
cover:
  src: img/site/prime-hero-cover.webp
  alt: 'Unsubscribing from Amazon Prime: hero cover'
links: []
# Trailer, from the live site: one notebook page per chapter, drawn while the caption shows.
trailer:
  chapters:
  - label: Setting
    head: the setting
    say: This was a human factors study at IDC, IIT Bombay, on how you cancel Amazon Prime on a phone in India.
  - label: Problem
    head: the problem
    say: Joining takes three taps. Leaving takes eleven, sends you to a browser without warning, and guilt-trips you on the way out.
  - label: My part
    head: my part
    say: We were three people with five days. I co-led the heuristic audit, ran the error prediction, and built the redesign prototype.
  - label: What I did
    head: what I did
    say: We pulled the flow apart with four methods, including eye-tracking. Then we rebuilt the path, not the look.
  - label: Result
    head: the result
    say: Every participant cancelled faster. Time halved, taps went from eleven to five, and usability went from grade F to grade A, with five participants.
chapters:
- id: glance
  nav: At a glance
  kicker: At a glance
  title: 3 taps to join. 11 taps to leave. That gap is the whole story.
  lede: 'Prime is one of the most-used subscriptions in India, and one of the hardest to walk away from. Over a week at IDC School of Design, IIT Bombay, our team pulled the mobile cancellation flow apart using four overlapping methods: task analysis, a heuristic audit, SHERPA error prediction, and Tobii eye-tracking. Then we rebuilt it.'
  blocks:
  - type: cards
    items:
    - label: The problem
      tone: red
      body: '**Signing up for Prime takes 3 taps.** ==Cancelling takes 11==, ends in a browser without warning, and guilt-trips you on the way out.'
    - label: What I did
      tone: accent
      body: 'Pulled the mobile flow apart with **four methods**: task analysis, a heuristic audit, SHERPA error prediction and Tobii eye-tracking. Then rebuilt it on four principles.'
    - label: The result
      tone: green
      body: '**Every participant cancelled faster** on the new flow. Time on task halved, ==taps dropped from 11 to 5==, and the usability score went from **grade F to grade A**.'
- id: framing
  nav: Framing
  kicker: The framing
  title: What we were really looking at
  lede: You sign up for Prime in **three taps**. ==Cancelling takes eleven==, if you find the right path on the first try.
  blocks:
  - type: text
    paras:
    - The app doesn't even handle the final step itself. It **throws you out to a browser** without telling you it's about to.
    - 'This isn''t a bug. There''s a name for it: **the roach motel**. Easy in, intentionally hard out. We weren''t satisfied with describing it though. We wanted to measure the friction, predict where people would trip, and show that ==a cleaner version of the flow doesn''t actually cost the business anything real==.'
    full: true
  - type: video
    label: The cancellation journey today, recorded on a phone
    href: https://drive.google.com/file/d/1eajjmjz5QcrHZez9IyqzrJORFkKjs9PV/view
    host: Google Drive
  skimNote: There is more detail here in Full.
- id: why-it-matters
  nav: Why it matters
  kicker: Why it matters
  title: A regulatory gap, and a research gap
  lede: 'India''s DPDP Act, along with newer rules in Germany, France and the UK, is converging on a pretty simple idea: ==ending a subscription should be as easy as starting one==.'
  blocks:
  - type: text
    paras:
    - The existing literature on dark patterns tends to stay abstract, and most Prime audits we found focused on the desktop web. **Nobody had done a careful, step-by-step look at the mobile flow in India** specifically, which is where Prime's bundle (shipping plus content) bites hardest and where most of its users actually live.
    - That's the gap we wanted to close.
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/prime-cancellation-time.webp
      alt: 'Average cancellation time across OTTs: infographic'
      caption: 'Average cancellation time across OTTs: infographic'
  skimNote: There is more detail here in Full.
- id: benchmark
  nav: Benchmark
  kicker: Benchmark
  title: How does Prime compare?
  lede: We walked through cancellation on **five OTT apps** on mobile, just to make sure Prime wasn't reflecting an industry norm.
  blocks:
  - type: table
    cols:
    - Service
    - Cancel path (steps)
    - Dark-pattern intensity
    - Psychological barrier
    rows:
    - - Netflix
      - 3–5
      - Moderate
      - Low
    - - Disney+ Hotstar
      - 4–6
      - Moderate
      - Low
    - - JioCinema
      - 5–7
      - Moderate–High
      - Medium
    - - SonyLIV
      - 5–7
      - High
      - Medium
    - - Amazon Prime
      - 7–11+
      - High
      - High (bundled)
    full: true
  - type: text
    paras:
    - Prime's path is ==roughly twice as long as a typical OTT== and scores higher than anyone else for dark patterns. It's also **the only one on the list where leaving costs you shipping too**.
    full: true
  skimNote: There is more detail here in Full.
- id: method
  nav: Method
  kicker: Method
  title: Four lenses, stacked
  lede: We picked four methods on purpose. **Any one of them has blind spots.** ==Layering them made the findings harder to dismiss.==
  blocks:
  - type: table
    cols:
    - Lens
    - What it gave us
    rows:
    - - HTA (Hierarchical Task Analysis)
      - Broke "cancel Prime" into atomic sub-tasks and exposed the forced handoff to the Shopping app
    - - Heuristic gap audit
      - Friction points scored by severity against Nielsen's heuristics
    - - SHERPA
      - Credible human errors predicted before testing, scored by Probability × Criticality
    - - Tobii eye-tracking + SUS
      - Gaze paths, heatmaps, time-on-task, and a standardised usability score
  - type: figs
    cols: 1
    items:
    - src: img/site/prime-hta-tree.webp
      alt: Hierarchical Task Analysis tree diagram
      caption: Hierarchical Task Analysis tree diagram
  - type: text
    paras:
    - We tested with 5 users between 18 and 30. When we asked them upfront how easy they'd rate Prime cancellation, the average was about 6.4 out of 10. **Nobody called it easy.** Most assumed the option would live somewhere in Profile or Settings. **None of them were right.**
    - 'We also ran a parallel survey with **58 respondents** in the same age range. The phrasing changed but the answer didn''t: ==too much hassle, so I just kept paying==.'
    full: true
  - type: quotes
    items:
    - body: Bahoot kich kich hai isliye rakh diya!
      by: Survey respondent, age 24
  skimNote: There is more detail here in Full.
- id: findings
  nav: Findings
  kicker: The findings
  title: Five interface gaps
  blocks:
  - type: points
    cols: 2
    items:
    - title: 1. Buried entry point
      body:
      - '**Cancel sits six taps deep. Sign-up takes one.** The Account screen also looks almost identical to Home, so there''s no signal you''ve changed context. A "Subscriptions" option sits there pretending to be the right path. It isn''t.'
      tag: High severity
    - title: 2. Misleading "Manage or cancel" label
      body:
      - It over-promises. The screen gives a renewal-notice toggle and a cancel link, then **silently bounces you out to a browser**. No warning. No auth continuity. No explanation of what cancelling will do.
      tag: Moderate severity
    - title: 3. Guilt framing
      body:
      - On the way to the exit, the app shows a screen called "benefits you enjoyed." **Loss aversion, deployed on purpose.** A few participants visibly stalled when they hit this screen.
      tag: High severity
    - title: 4. Cancel hidden inside a collapsed row
      body:
      - The actual cancel action is buried inside a dropdown labelled "Manage membership, cancel and more." **Wrong UI pattern for a destructive action.** Users read it as a settings toggle and scroll right past.
      tag: High severity
    - title: 5. Unclear outcome
      body:
      - The final confirmation **never says when access ends**, what you lose, or whether you can change your mind. You hit the last screen of an exhausting flow and now also have to guess what you just did.
      tag: Moderate severity
  - type: callout
    body: SHERPA called every one of these failure points before we ran a single eye-tracking session. ==The heatmaps then confirmed them==, almost gaze for gaze.
  - type: figs
    cols: 1
    items:
    - src: img/site/prime-fake-entry-points.webp
      alt: Annotated Account screen showing fake entry points
      caption: Annotated Account screen showing fake entry points
    - src: img/site/prime-benefits-enjoyed.webp
      alt: '"Benefits you enjoyed" loss-aversion screen'
      caption: '"Benefits you enjoyed" loss-aversion screen'
    - src: img/site/prime-sherpa.webp
      alt: 'SHERPA worksheet: predicted errors by probability and criticality'
      caption: 'SHERPA worksheet: predicted errors by probability and criticality'
- id: redesign
  nav: Redesign
  kicker: Redesign
  title: Four principles, not a re-skin
  lede: We didn't redesign the look. ==We redesigned the path.==
  blocks:
  - type: points
    cols: 2
    items:
    - title: 1. Symmetry of effort
      body:
      - If sign-up takes three taps, **cancel shouldn't take eleven**.
      foot: Fixes gap 1
    - title: 2. Honest labels
      body:
      - '"Cancel membership," **said plainly**. Drop the "…and more."'
      foot: Fixes gaps 2 and 4
    - title: 3. Neutral framing
      body:
      - Replace "benefits you enjoyed" with **a factual summary** of what ends, when it ends, and how to reverse it.
      foot: Fixes gap 3
    - title: 4. A clear end-state
      body:
      - Show the exact date access stops. Send a confirmation email. Offer **a real Undo** for users who change their mind.
      foot: Fixes gap 5
  - type: text
    paras:
    - 'We also added an optional, skippable exit-feedback prompt. It **never blocks the exit**, so it adds no friction, but it gives the business a real signal about why someone is leaving. The argument is straightforward: you don''t need dark patterns to learn why people churn. ==You just need to ask them after they''ve already left freely.=='
    full: true
  - type: video
    label: The redesigned flow, prototype walkthrough
    href: https://drive.google.com/file/d/1CWtbTP6Q-CmCkriJ9K9DIxyxrA7XwXmz/view
    host: Google Drive
  skimNote: There is more detail here in Full.
- id: results
  nav: Results
  kicker: Results
  title: What it moved
  blocks:
  - type: table
    cols:
    - Metric
    - Original
    - Redesigned
    - Δ
    rows:
    - - Average time-on-task
      - 54.6s
      - '**26.8s**'
      - ~51% faster
    - - Taps to cancel
      - '11'
      - '**5**'
      - −55%
    - - SUS score
      - 38.5 / 100
      - '**92.0 / 100**'
      - +139%
    - - SUS grade
      - F
      - A ("Excellent")
      - ·
  - type: text
    paras:
    - '**Every single participant cancelled faster** on the new flow. Every one of them rated it significantly more usable. And ==none of them noticed the absence of the dark patterns== we''d pulled out.'
    full: true
  - type: figs
    cols: 1
    items:
    - src: img/site/prime-final-comparison.webp
      alt: 'Final comparison: original vs redesigned cancellation flow'
      caption: 'Final comparison: original vs redesigned cancellation flow'
  - type: video
    label: Original and redesigned flow, side by side
    href: https://drive.google.com/file/d/1fKcpZdykhIj6aOQ03Va56v8unkvz6y-f/view
    host: Google Drive
  skimNote: There is more detail here in Full.
- id: takeaways
  nav: Takeaways
  kicker: Takeaways
  title: What I'd take into the next problem
  blocks:
  - type: points
    cols: 2
    items:
    - title: Most friction is order, not absence
      body:
      - The screens were already there. They were just stacked in a way designed to confuse. **Labels and sequence did most of the damage.**
    - title: SHERPA earned its reputation
      body:
      - Predicting failure modes on paper and then watching them play out frame by frame in eye-tracking was **the most validating moment of the project**.
    - title: Users wanted honesty, not fewer screens
      body:
      - Nobody asked for a shorter flow. ==They asked for one that told them the truth.==
    - title: Triangulation is the ethics argument
      body:
      - For a finding like this, one method isn't enough. **Layering four** is what made the case impossible to wave away.
- id: limitations
  nav: Limitations
  kicker: Limitations
  title: What this didn't cover
  lede: '**Sample size is small (n=5)**, so the data is directional rather than statistical. **We only audited mobile.**'
  blocks:
  - type: text
    paras:
    - The lab setting meant no real billing was at stake, so we couldn't capture genuine cancellation regret. Mobile eye-tracking is also fussier to calibrate than desktop, and we lost some data to that.
    - For next steps, I'd want to run the same protocol against Hotstar, SonyLIV and JioCinema for a proper cross-OTT benchmark, **A/B test the redesign in a live environment**, and find a way to actually quantify "dark-pattern intensity" so regulators have something to act on, not just describe.
    full: true
  skimNote: There is more detail here in Full.
- id: why-it-travels
  nav: Why it travels
  kicker: Why it's here
  title: The methodology travels
  lede: The four-lens stack (HTA + Heuristic + SHERPA + eye-tracking + SUS) ==works on any flow with an exit problem==.
  blocks:
  - type: text
    paras:
    - Onboarding. Paywalls. Account deletion. Plan downgrades. **Anywhere a product makes leaving harder than arriving**, this stack will surface why and where, before a single redesign decision gets made.
    full: true
  - type: callout
    body: Dark patterns are a design choice. ==So is the alternative.==
  - type: figs
    cols: 1
    items:
    - src: img/site/prime-eyetracking-1.webp
      alt: Moment during eye-tracking testing
      caption: A moment during eye-tracking testing.
    - src: img/site/prime-eyetracking-2.webp
      alt: Moment during eye-tracking testing
      caption: A moment during eye-tracking testing.
  - type: facts
    items:
    - label: Tools
      value: Figma · Tobii Pro Lab · Google Forms · SHERPA worksheet · Notion
  skimNote: There is more detail here in Full.
---
