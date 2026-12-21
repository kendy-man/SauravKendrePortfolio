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
    say: We pulled the flow apart with four methods, including eye-tracking. Then we rebuilt the path and left the visual style alone.
  - label: Result
    head: the result
    say: All five participants cancelled faster. Time halved, taps went from eleven to five, and usability went from grade F to grade A, with five participants.
chapters:
- id: glance
  nav: At a glance
  kicker: At a glance
  title: Joining Prime takes 3 taps, and leaving takes 11
  lede: 'Prime is one of the most-used subscriptions in India, and one of the hardest to leave. Over a week at IDC School of Design, IIT Bombay, our team pulled the mobile cancellation flow apart using four overlapping methods: task analysis, a heuristic audit, SHERPA error prediction, and Tobii eye-tracking. Then we rebuilt it.'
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
      body: '**All five participants cancelled faster** on the new flow. Time on task halved, ==taps dropped from 11 to 5==, and the usability score went from **grade F to grade A**.'
- id: framing
  nav: Framing
  kicker: The framing
  title: What we were looking at
  lede: You sign up for Prime in **three taps**. ==Cancelling takes eleven==, if you find the right path on the first try.
  blocks:
  - type: text
    paras:
    - The app doesn't handle the final step itself. It **throws you out to a browser** without warning.
    - 'Amazon built it this way on purpose. The pattern has a name: **the roach motel**, easy in and hard out. We wanted to go past describing it: measure the friction, predict where people would trip, and show that ==a cleaner flow costs the business nothing that matters==.'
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
  lede: 'India''s DPDP Act, along with newer rules in Germany, France and the UK, is converging on a simple idea: ==ending a subscription should be as easy as starting one==.'
  blocks:
  - type: text
    paras:
    - The literature on dark patterns tends to stay abstract, and most Prime audits we found covered the desktop web. **We found no careful, step-by-step study of the mobile flow in India**, where Prime's bundle (shipping plus content) bites hardest and where most of its users live. We set out to fill that gap.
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
  lede: We walked through cancellation on **five OTT apps** on mobile, to check whether Prime follows an industry norm.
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
  lede: We picked four methods because **each one has blind spots**. ==Layering them made the findings harder to dismiss.==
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
    - We tested with 5 users between 18 and 30. When we asked them upfront how easy they'd rate Prime cancellation, the average was about 6.4 out of 10. **Nobody called it easy.** Most expected the option in Profile or Settings, and **all of them guessed wrong**.
    - 'We also ran a parallel survey with **58 respondents** in the same age range. People phrased it differently but gave the same answer: ==too much hassle, so I kept paying==.'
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
      - '**Cancel sits six taps deep. Sign-up takes one.** The Account screen also looks almost identical to Home, so there''s no signal you''ve changed context. A "Subscriptions" option sits there looking like the right path, and it leads nowhere useful.'
      tag: High severity
    - title: 2. Misleading "Manage or cancel" label
      body:
      - It over-promises. The screen gives a renewal-notice toggle and a cancel link, then **bounces you out to a browser without warning**. You lose your login on the way, and nothing explains what cancelling will do.
      tag: Moderate severity
    - title: 3. Guilt framing
      body:
      - On the way to the exit, the app shows a screen called "benefits you enjoyed." **It uses loss aversion on purpose.** A few participants visibly stalled on this screen.
      tag: High severity
    - title: 4. Cancel hidden inside a collapsed row
      body:
      - The cancel action sits inside a dropdown labelled "Manage membership, cancel and more." **That's the wrong UI pattern for a destructive action.** Users read it as a settings toggle and scroll past.
      tag: High severity
    - title: 5. Unclear outcome
      body:
      - The final confirmation **never says when access ends**, what you lose, or whether you can change your mind. You reach the last screen of a tiring flow and still have to guess what you did.
      tag: Moderate severity
  - type: callout
    body: SHERPA predicted all five failure points before we ran any eye-tracking sessions. ==The heatmaps then confirmed them==, almost gaze for gaze.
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
  title: Four principles for the path
  lede: We left the visual style alone and ==redesigned the path==.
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
    - 'We also added an optional, skippable exit-feedback prompt. It **never blocks the exit**, so it adds no friction, and it tells the business why someone is leaving. To learn why people churn, ==ask them after they''ve left freely==. Dark patterns don''t help.'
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
    - '**All five participants cancelled faster** on the new flow and rated it far more usable. ==None of them missed the dark patterns== we''d pulled out.'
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
    - title: Most friction comes from order
      body:
      - The screens already existed, stacked in a way designed to confuse. **Labels and sequence did most of the damage.**
    - title: SHERPA earned its reputation
      body:
      - We predicted failure modes on paper, then watched them play out frame by frame in eye-tracking. **That was the high point of the project for me.**
    - title: Users wanted honesty
      body:
      - Nobody asked for a shorter flow. ==They asked for one that told them the truth.==
    - title: Triangulation makes the ethics case
      body:
      - One method can't carry a finding like this. **Layering four** made the case hard to wave away.
- id: limitations
  nav: Limitations
  kicker: Limitations
  title: What this didn't cover
  lede: '**Sample size is small (n=5)**, so the data is directional rather than statistical. **We only audited mobile.**'
  blocks:
  - type: text
    paras:
    - In the lab, no real billing was at stake, so we couldn't capture genuine cancellation regret. Mobile eye-tracking is also fussier to calibrate than desktop, and we lost some data to that.
    - For next steps, I'd want to run the same protocol against Hotstar, SonyLIV and JioCinema for a proper cross-OTT benchmark, **A/B test the redesign in a live environment**, and find a way to quantify "dark-pattern intensity" so regulators can act on it.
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
    - Use it on onboarding, paywalls, account deletion and plan downgrades. **Wherever a product makes leaving harder than arriving**, this stack shows why and where before you make any redesign decisions.
    full: true
  - type: callout
    body: Designers choose dark patterns, and ==designers can choose the honest flow instead==.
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
