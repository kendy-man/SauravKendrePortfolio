// Universal search index, built at build time. Starts from design-reference/Header.dc.html -> index(),
// with work items taken from src/data/work.ts and case study keywords from the collection.
import { work, type WorkItem } from './work';
import { person, resume } from './site';

export type SearchType =
  | 'case' | 'focused' | 'consumer' | 'research' | 'metric' | 'experience' | 'section' | 'page';

export interface SearchItem {
  id: string;
  type: SearchType;
  title: string;
  desc: string;
  kw: string;
  href: string;          // where the result goes
  home?: boolean;        // href is a homepage anchor (#id)
  ext?: boolean;         // opens in a new tab
  resume?: boolean;      // triggers the résumé download
}

const typeOf = (w: WorkItem): SearchType => (w.category === 'product' ? 'case' : w.category);

export function buildIndex(caseKeywords: Record<string, string[]> = {}): SearchItem[] {
  const items: SearchItem[] = work.map((w) => ({
    id: `w-${w.id}`,
    type: typeOf(w),
    title: w.title,
    desc: w.desc,
    kw: [w.keywords, ...(w.slug ? caseKeywords[w.slug] ?? [] : []), w.where, w.format].join(' '),
    href: w.external ? (w.url as string) : `/work/${w.slug}`,
    ext: w.external,
  }));

  return [
    ...items,
    { id: 'm-adopt', type: 'metric', title: '+67% feature adoption', desc: 'Outcome from shipped B2B work', kw: 'feature adoption 67 lift growth', href: '#work', home: true },
    { id: 'm-sla', type: 'metric', title: 'SLA adherence 73% → 88%', desc: 'Outcome from shipped B2B work', kw: 'sla adherence service level agreement 73 88', href: '#work', home: true },
    { id: 'm-idle', type: 'metric', title: 'Idle field workforce 21% → 13%', desc: 'Outcome from shipped B2B work', kw: 'idle field workforce utilisation utilization 21 13', href: '#work', home: true },
    { id: 'm-sus', type: 'metric', title: 'SUS 38.5 → 92.0', desc: 'System Usability Scale, Prime Video cancellation study', kw: 'sus system usability scale score 38.5 92', href: '#research', home: true },
    { id: 'ex-ln', type: 'experience', title: 'LogiNext, Lead Product Designer', desc: 'Enterprise SaaS suite, sole designer', kw: 'loginext lead product designer current job work years 6 six career', href: '#experience', home: true },
    { id: 'ex-jio', type: 'experience', title: 'Jio Platforms', desc: 'Tira Beauty and JioStream Studio', kw: 'jio platforms previous job career', href: '#experience', home: true },
    { id: 'ex-idc', type: 'experience', title: 'IDC, IIT Bombay: ePGD Interaction Design', desc: 'Education', kw: 'idc iit bombay iitb education epgd interaction design degree course', href: '#experience', home: true },
    { id: 'ex-hfid', type: 'experience', title: 'HFID certificate, IIT Bombay', desc: 'Human factors in interaction design', kw: 'hfid certificate human factors credential certification', href: 'https://www.cep.iitb.ac.in/course/certificate/verify/cbc5', ext: true },
    { id: 's-exp', type: 'section', title: 'Expertise', desc: 'Where I add the most', kw: 'expertise skills strengths capabilities what i do', href: '#expertise', home: true },
    { id: 's-work', type: 'section', title: 'Product case studies', desc: 'New products, complex systems, large redesigns', kw: 'work projects portfolio case studies product', href: '#work', home: true },
    { id: 's-focused', type: 'section', title: 'Focused UX work', desc: 'Short reads on single decisions', kw: 'focused ux small work decisions', href: '#focused', home: true },
    { id: 's-consumer', type: 'section', title: 'Consumer work', desc: 'B2C products at Jio Platforms', kw: 'consumer b2c', href: '#consumer', home: true },
    { id: 's-research', type: 'section', title: 'Research and practice', desc: 'Studies from IDC, IIT Bombay', kw: 'research practice studies academic', href: '#research', home: true },
    { id: 's-about', type: 'section', title: 'About', desc: 'Who I am and how I work', kw: 'about bio me story kendyman saurav', href: '#about', home: true },
    { id: 's-contact', type: 'section', title: 'Contact', desc: 'Email and LinkedIn', kw: 'contact', href: '#contact', home: true },
    { id: 'p-home', type: 'page', title: 'Home', desc: 'The homepage', kw: 'home start top homepage', href: '/' },
    { id: 'p-work', type: 'page', title: 'All work', desc: 'Every project, filterable, as thumbnails or a list', kw: 'work index all projects explore list grid filter', href: '/work' },
    { id: 'p-about', type: 'page', title: 'About', desc: 'Career, how I work, and life off the clock', kw: 'about bio me story kendyman saurav career experience timeline photography cycling gabriel cat', href: '/about' },
    { id: 'p-cs', type: 'page', title: 'Case study: Invoicing', desc: 'Full case study page', kw: 'invoicing case study page', href: '/work/invoicing-0-to-1' },
    { id: 'p-resume', type: 'page', title: 'Résumé', desc: `Download ${resume.filename}`, kw: 'resume cv pdf download', href: resume.href, resume: true },
  ];
}

export const contact = {
  email: person.email,
  linkedin: person.linkedin,
  linkedinLabel: person.linkedinLabel,
  basedIn: person.basedIn,
};
