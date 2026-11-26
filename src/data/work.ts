// Every work item, in curated order. Source: design-reference/Work.dc.html -> items().
// Internal items link to /work/<slug>; prototypes link out (external: true).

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
  { id: 'inv', slug: 'invoicing-0-to-1', category: 'product', title: 'Invoicing, scoped to ship', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Finance and tax', 'Workflows'], desc: 'Five document types with their own tax rules in one product, and the call on what to leave out so billing could ship first.', shot: 'Screenshot: invoice builder', keywords: 'invoice invoicing billing finance gst tax taxation credit note debit note e-way eway bill e-invoice einvoice irn zero to one 0 to 1 scope mvp simulator' },
  { id: 'ct', slug: 'control-tower', category: 'product', title: 'Control Tower dashboard', context: 'b2b', where: 'LogiNext', format: 'Case study', topics: ['Dashboards'], desc: 'A screen teams keep open all day, built around exceptions so problems surface before anyone goes looking.', shot: 'Screenshot: Control Tower', keywords: 'control tower dashboard real-time realtime monitoring exceptions operations data' },
  { id: 'help', slug: 'help-centre-redesign', category: 'product', title: 'Help Centre redesign', context: 'b2b', where: '', format: 'Case study', topics: ['Information architecture'], desc: 'Helping people find answers on their own before they raise a ticket.', shot: 'Screenshot: Help Centre', keywords: 'help centre center support self-serve documentation knowledge base tickets faq' },
  { id: 'cost', slug: 'intuitive-cost-updating', category: 'focused', title: 'Intuitive Cost Updating', context: 'b2b', where: '', format: 'Short read', topics: ['Workflows'], desc: 'A routine cost change took too many steps and invited mistakes.', shot: 'Screenshot: cost update flow', keywords: 'cost update updating pricing workflow errors estimate rate chart' },
  { id: 'ship', url: 'https://hook-mix-63968580.figma.site', external: true, category: 'focused', title: 'Estimated shipping cost', context: 'b2b', where: '', format: 'Prototype', topics: ['Interaction design'], desc: 'Showing what a shipment will cost before the user commits to it.', shot: 'Screenshot: shipping estimate', keywords: 'shipping cost estimate estimated price transparency prototype' },
  { id: 'bar', url: 'https://halt-media-22495103.figma.site', external: true, category: 'focused', title: 'Barcode template', context: 'b2b', where: '', format: 'Prototype', topics: ['Workflows', 'Interaction design'], desc: 'Setting up barcode label templates.', shot: 'Screenshot: barcode template', keywords: 'barcode label template configuration print prototype' },
  { id: 'col', url: 'https://sleet-melon-43527172.figma.site', external: true, category: 'focused', title: 'Colour picker widget', context: 'b2b', where: '', format: 'Prototype', topics: ['Design systems', 'Interaction design'], desc: 'A design system component for choosing colour.', shot: 'Screenshot: colour picker', keywords: 'color colour picker widget design system component prototype' },
  { id: 'tira', slug: 'tira-beauty', category: 'consumer', title: 'Tira Beauty', context: 'b2c', where: 'Jio Platforms', format: 'Overview', topics: ['Commerce'], desc: 'Beauty commerce app at Jio Platforms.', shot: 'Screenshot: Tira Beauty app', keywords: 'tira beauty ecommerce e-commerce shopping jio app cosmetics' },
  { id: 'jio', slug: 'jiostream-studio', category: 'consumer', title: 'JioStream Studio', context: 'b2c', where: 'Jio Platforms', format: 'Overview', topics: [], desc: 'Consumer product at Jio Platforms.', shot: 'Screenshot: JioStream Studio', keywords: 'jiostream jio stream studio streaming video playlist' },
  { id: 'prime', slug: 'amazon-prime-cancellation', category: 'research', title: 'Cancelling Prime Video, measured', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Usability'], desc: 'Task analysis, SHERPA error prediction and Tobii eye-tracking on a cancellation flow, then a redesign tested against it.', outcome: 'SUS 38.5 → 92.0', shot: 'Photo: eye-tracking session', keywords: 'prime video amazon cancellation cancel usability hfid sus eye tracking eye-tracking eyetracking tobii sherpa task analysis' },
  { id: 'sabzi', slug: 'sabzi-study', category: 'research', title: 'Buying sabzi: the vendor vs the app', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Field research', 'Commerce'], desc: 'Why people still buy vegetables from the local vendor when quick commerce is ten minutes away.', shot: 'Photo: vendor interview', keywords: 'sabzi vegetables vendor quick commerce qcommerce contextual inquiry interviews observation' },
  { id: 'garage', slug: 'garage-fieldwork', category: 'research', title: 'Inside two-wheeler repair garages', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Field research'], desc: 'Field visits mapping how mechanics diagnose, quote and track work.', shot: 'Photo: garage field visit', keywords: 'garage two-wheeler bike repair mechanics fieldwork qualitative deo607 ethnography' },
  { id: 'dark', slug: 'dark-patterns', category: 'research', title: 'Dark patterns in cancellation flows', context: 'academic', where: 'IDC, IIT Bombay', format: 'Study', topics: ['Usability'], desc: 'A qualitative look at how Indian OTT and SaaS products make cancelling harder than signing up.', shot: 'Image: flow audit', keywords: 'dark patterns deceptive design ott saas subscription cancellation qualitative' },
  { id: 'maxiq', slug: 'maxiq-revenue-workspace', category: 'research', title: 'MaxIQ Revenue Workspace', context: 'b2b', where: 'Independent', format: 'Design exercise', topics: ['Dashboards'], desc: 'Rep pipeline, deal preview and team forecast, with the reasoning behind each decision.', shot: 'Screenshot: pipeline view', keywords: 'maxiq loremiq sales crm revenue pipeline forecast dashboard exercise exploration assignment take-home' },
  { id: 'claims', slug: 'claims-console', category: 'research', title: 'Claims adjudication console', context: 'b2b', where: 'Independent', format: 'Design exercise', topics: ['AI', 'Workflows', 'Information architecture'], desc: 'An AI-native console for health insurance claims, built on a spreadsheet grammar, with a full IA and state inventory.', shot: 'Screenshot: adjudication console', keywords: 'claims insurance health adjudication ai console exercise exploration' },
  { id: 'cadence', slug: 'cadence', category: 'research', title: 'Cadence', context: 'b2c', where: 'Independent', format: 'Concept', topics: ['Interaction design'], desc: 'A running app concept that replaces fragile streaks with momentum.', shot: 'Screenshot: Cadence prototype', keywords: 'cadence running fitness habit streak app concept exploration' },
];

/**
 * Order of "Next case study" links: homepage order first, then the rest of the
 * Work list in curated order, looping back to the start. Only internal pages.
 */
const homepageOrder = [
  'ai-insights', 'invoicing-0-to-1', 'control-tower',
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
