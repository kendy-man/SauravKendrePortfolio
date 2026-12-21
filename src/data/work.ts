// Every work item, in curated order. Source: design-reference/Work.dc.html -> items().
// Internal items link to /work/<slug>; prototypes link out (external: true).
// JioEvents, Pret a Manger and Pret Loyalty are live case studies that the design's list
// did not include, so they are added to the category they fit.

export type Category = 'product' | 'focused' | 'consumer' | 'research';
export type Context = 'b2b' | 'b2c' | 'academic';
export type Format =
  | 'Case study' | 'Short read' | 'Study' | 'Overview' | 'Design exercise' | 'Concept' | 'Prototype';

export interface WorkItem {
  id: string;
  slug?: string;            // internal page at /work/<slug>
  url?: string;             // external prototype
  external?: boolean;
  category: Category;
  title: string;
  context: Context;
  where: string;
  format: Format;
  topics: string[];
  desc: string;
  outcome?: string;
  shot: string;             // label for the image slot until a cover exists
  cover?: string;           // image under site/img, shown on Work cards and list rows
  keywords: string;         // for universal search
}

export const categories: Record<Category, { label: string; group: string }> = {
  product: { label: 'Product', group: 'Product case studies' },
  focused: { label: 'Focused UX', group: 'Focused UX work' },
  consumer: { label: 'Consumer', group: 'Consumer work' },
  research: { label: 'Research & exploration', group: 'Research & exploration' },
};

export const work: WorkItem[] = [
  { id: 'ai', slug: 'ai-insights', category: 'product', title: 'AI Insights', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['AI', 'Workflows'], desc: 'Designing how AI-generated insights surface inside the daily workflow, at the moment a team needs to act.', shot: 'Screenshot: AI Insights panel', keywords: 'ai artificial intelligence insights workflow featured machine learning llm' },
  { id: 'inv', slug: 'invoicing-0-to-1', cover: 'img/invoicing/create-final.webp', category: 'product', title: 'Invoicing, scoped to ship', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Finance and tax', 'Workflows'], desc: 'Five document types with their own tax rules in one product, and the call on what to leave out so billing could ship first.', shot: 'Screenshot: invoice builder', keywords: 'invoice invoicing billing finance gst tax taxation credit note debit note e-way eway bill e-invoice einvoice irn zero to one 0 to 1 scope mvp simulator' },
  { id: 'ct', slug: 'control-tower', category: 'product', title: 'Control Tower dashboard', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Dashboards'], desc: 'A screen teams keep open all day. It leads with exceptions, so people see problems before they go looking.', shot: 'Screenshot: Control Tower', keywords: 'control tower dashboard real-time realtime monitoring exceptions operations data' },
  { id: 'help', slug: 'help-centre-redesign', cover: 'img/site/572tCwafeoN5IuT43RXvSTWJI6M.webp', category: 'product', title: 'Help Centre redesign', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Information architecture'], desc: 'Helping people find answers on their own before they raise a ticket.', shot: 'Screenshot: Help Centre', keywords: 'help centre center support self-serve documentation knowledge base tickets faq' },
  { id: 'jioe', slug: 'jioevents-revamp', cover: 'img/site/jioevents/7.webp', category: 'product', title: 'JioEvents Revamp', context: 'b2b', where: 'Jio Platforms', format: 'Case study', topics: ['Workflows', 'Information architecture'], desc: 'A redesign of Jio\'s virtual events platform, end to end, so organisers, speakers and attendees enjoy using it.', outcome: 'Organiser retention 21% → 49%', shot: 'Screenshot: JioEvents', keywords: 'jioevents jio events virtual events webinar jiomeet organiser attendee speaker retention csat platform' },
  { id: 'nexus', slug: 'nexus-design-system', cover: 'img/nexus/liveops.webp', category: 'product', title: 'Nexus design system', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Design systems'], desc: 'One design system behind every Dispatcher WebApp screen, rebuilt from production: copied exactly, changed only on record.', outcome: '314 components, 20 templates', shot: 'Screenshot: Nexus templates', keywords: 'nexus design system dispatcher webapp dwa tokens semantic components atoms molecules organisms templates audit conflict register ant design antd storybook figma library readme governance decision record contrast typography table' },
  { id: 'nexus-ai', slug: 'nexus-ai-workflow', cover: 'img/nexus/saptiers.webp', category: 'product', title: 'Nexus as an AI workflow', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['AI', 'Design systems'], desc: 'How I taught AI to build with the design system. AI reads and builds, and I decide on record.', outcome: '51 conflicts flagged before any build', shot: 'Screenshot: Service Area Profile', keywords: 'ai agent llm claude workflow design system nexus closed world extraction prompt storybook figma plugin api production css crawl decision record agent contract readme tokens prd pilot slots proposals' },
  { id: 'prd', slug: 'prd-to-design-plugin', cover: 'img/nexus/listview.webp', category: 'product', title: 'PRD-to-design plugin', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['AI', 'Design systems', 'Workflows'], desc: 'A Claude plugin that turns a PRD into DWA screens for PMs with no Figma seats, starting with what not to design.', outcome: '49% of stories needed no design', shot: 'Screenshot: design board', keywords: 'prd plugin claude ai agent triage wireframe design prototype component review product managers pm figma seats google drive crawl qa screens library guardrails nexus logs feedback' },
  { id: 'cost', slug: 'intuitive-cost-updating', cover: 'img/site/wyi6eRE5RnePIT1fdVmmO26FLoE.png', category: 'focused', title: 'Intuitive Cost Updating', context: 'b2b', where: 'LogiNext', format: 'Short read', topics: ['Workflows'], desc: 'A routine cost change took too many steps and invited mistakes.', outcome: 'Estimate revisions 42 → 11 min', shot: 'Screenshot: cost update flow', keywords: 'cost update updating pricing workflow errors estimate rate chart' },
  { id: 'toolbar', slug: 'table-toolbar', cover: 'img/table-toolbar/01-hero-orders-table.webp', category: 'focused', title: 'One toolbar for every table', context: 'b2b', where: 'LogiNext', format: 'Short read', topics: ['Workflows', 'Interaction design', 'Usability'], desc: 'As a new joiner, I got lost in row menus during UAT. I replaced them with one toolbar above the table, tested it with other new joiners, and it now runs on every list view.', outcome: 'Shipped to every table', shot: 'Screenshot: table toolbar', keywords: 'table toolbar row actions bulk batch actions selection checkbox list view data table row menu kebab uat usability testing new joiners discoverability opt in switch component loginext' },
  { id: 'ship', url: 'https://hook-mix-63968580.figma.site', external: true, category: 'focused', title: 'Estimated shipping cost', context: 'b2b', where: '', format: 'Prototype', topics: ['Interaction design'], desc: 'Showing what a shipment will cost before the user commits to it.', shot: 'Screenshot: shipping estimate', keywords: 'shipping cost estimate estimated price transparency prototype' },
  { id: 'bar', url: 'https://halt-media-22495103.figma.site', external: true, category: 'focused', title: 'Barcode template', context: 'b2b', where: '', format: 'Prototype', topics: ['Workflows', 'Interaction design'], desc: 'Setting up barcode label templates.', shot: 'Screenshot: barcode template', keywords: 'barcode label template configuration print prototype' },
  { id: 'col', url: 'https://sleet-melon-43527172.figma.site', external: true, category: 'focused', title: 'Colour picker widget', context: 'b2b', where: '', format: 'Prototype', topics: ['Design systems', 'Interaction design'], desc: 'A design system component for choosing colour.', shot: 'Screenshot: colour picker', keywords: 'color colour picker widget design system component prototype' },
  { id: 'tira', slug: 'tira-beauty', category: 'consumer', title: 'Tira Beauty', context: 'b2c', where: 'Jio Platforms', format: 'Overview', topics: ['Commerce'], desc: 'Beauty commerce app at Jio Platforms.', shot: 'Screenshot: Tira Beauty app', keywords: 'tira beauty ecommerce e-commerce shopping jio app cosmetics' },
  { id: 'jio', slug: 'jiostream-studio', cover: 'img/site/ZDGP3CH6GHPrzFDKwNPDC4YBmY.webp', category: 'consumer', title: 'JioStream Studio', context: 'b2c', where: 'Jio Platforms', format: 'Overview', topics: [], desc: 'A no-code console for shoppable video, rebuilt so admins can see a playlist before they ship it.', shot: 'Screenshot: JioStream Studio', keywords: 'jiostream jio stream studio streaming video playlist' },
  { id: 'pret', slug: 'pret-a-manger', cover: 'img/site/4iQ7aefMaKUpzY1Gked5kway30.webp', category: 'consumer', title: 'Pret a Manger', context: 'b2c', where: 'Jio Platforms', format: 'Overview', topics: ['Commerce'], desc: 'Bringing Pret\'s loyalty app to India, where a menu and a payment screen are not enough reason to open an app.', shot: 'Screenshot: Pret app', keywords: 'pret a manger food ordering coffee mobile app customisation upi india' },
  { id: 'prime', slug: 'amazon-prime-cancellation', cover: 'img/site/prime-eyetracking-1.webp', category: 'research', title: 'Cancelling Prime Video, measured', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Usability'], desc: 'Task analysis, SHERPA error prediction and Tobii eye-tracking on a cancellation flow, then a redesign tested against it.', outcome: 'SUS 38.5 → 92.0', shot: 'Photo: eye-tracking session', keywords: 'prime video amazon cancellation cancel usability hfid sus eye tracking eye-tracking eyetracking tobii sherpa task analysis' },
  { id: 'sabzi', slug: 'sabzi-study', category: 'research', title: 'Buying sabzi: the vendor vs the app', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Field research', 'Commerce'], desc: 'Why people still buy vegetables from the local vendor when quick commerce is ten minutes away.', shot: 'Photo: vendor interview', keywords: 'sabzi vegetables vendor quick commerce qcommerce contextual inquiry interviews observation' },
  { id: 'garage', slug: 'garage-fieldwork', category: 'research', title: 'Inside two-wheeler repair garages', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Field research'], desc: 'Field visits mapping how mechanics diagnose, quote and track work.', shot: 'Photo: garage field visit', keywords: 'garage two-wheeler bike repair mechanics fieldwork qualitative deo607 ethnography' },
  { id: 'dark', slug: 'dark-patterns', category: 'research', title: 'Dark patterns in cancellation flows', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Usability'], desc: 'A qualitative look at how Indian OTT and SaaS products make cancelling harder than signing up.', shot: 'Image: flow audit', keywords: 'dark patterns deceptive design ott saas subscription cancellation qualitative' },
  { id: 'loyalty', slug: 'pret-loyalty', cover: 'img/site/4qo0f0Uc16tOpx4CVpET4OmhRBs.webp', category: 'research', title: 'Pret Loyalty Research', context: 'b2c', where: 'Jio Platforms', format: 'Study', topics: ['Commerce'], desc: 'Competitor and secondary research to shape a loyalty programme that fits how people in India pay and order.', shot: 'Image: loyalty research', keywords: 'pret loyalty rewards points programme competitor analysis secondary research mood board' },
  { id: 'maxiq', slug: 'maxiq-revenue-workspace', cover: 'img/site/loremiq/pipeline.webp', category: 'research', title: 'MaxIQ Revenue Workspace', context: 'b2b', where: 'Independent', format: 'Design exercise', topics: ['Dashboards'], desc: 'Rep pipeline, deal preview and team forecast, with the reasoning behind each decision.', shot: 'Screenshot: pipeline view', keywords: 'maxiq loremiq sales crm revenue pipeline forecast dashboard exercise exploration assignment take-home' },
  { id: 'claims', slug: 'claims-console', category: 'research', title: 'Claims adjudication console', context: 'b2b', where: 'Independent', format: 'Design exercise', topics: ['AI', 'Workflows', 'Information architecture'], desc: 'An AI-native console for health insurance claims, built on a spreadsheet grammar, with a full IA and state inventory.', shot: 'Screenshot: adjudication console', keywords: 'claims insurance health adjudication ai console exercise exploration' },
  { id: 'cadence', slug: 'cadence', category: 'research', title: 'Cadence', context: 'b2c', where: 'Independent', format: 'Concept', topics: ['Interaction design'], desc: 'A running app concept that replaces fragile streaks with momentum.', shot: 'Screenshot: Cadence prototype', keywords: 'cadence running fitness habit streak app concept exploration' },
];

/**
 * Order of "Next case study" links: homepage order first, then the rest of the
 * Work list in curated order, looping back to the start. Only internal pages.
 */
const homepageOrder = [
  'ai-insights', 'invoicing-0-to-1', 'table-toolbar',
  'intuitive-cost-updating',
  'tira-beauty', 'jiostream-studio',
  'amazon-prime-cancellation', 'sabzi-study', 'garage-fieldwork',
];
export const caseOrder: string[] = [
  ...homepageOrder,
  ...work.filter((w) => w.slug && !homepageOrder.includes(w.slug)).map((w) => w.slug as string),
];

export function nextSlug(slug: string, available: string[]): string | undefined {
  const order = caseOrder.filter((s) => available.includes(s));
  const i = order.indexOf(slug);
  if (i < 0 || order.length < 2) return undefined;
  return order[(i + 1) % order.length];
}

export const workHref = (w: WorkItem) => (w.external ? (w.url as string) : `/work/${w.slug}`);
