// Person and contact details. Source: CONTENT.person in site/index.html (live site),
// with the agreed "6 years" figure from HANDOFF.md section 8.
export const person = {
  name: 'Saurav Kendre',
  role: 'Lead Product Designer',
  years: '6 years',
  location: 'Mumbai',
  basedIn: 'Mumbai, India (IST, UTC+5:30)',
  email: 'sauravsunilkendre@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sauravkendre',
  linkedinLabel: 'linkedin.com/in/sauravkendre',
  youtube: 'https://www.youtube.com/@sauravkendre02',
  instagram: 'https://www.instagram.com/saurav.kendre/',
} as const;

export const resume = {
  href: '/saurav_kendre_resume.pdf',
  filename: 'SauravKendre_UX_Resume.pdf',
} as const;

export const site = {
  url: 'https://kendyux.online',
  domain: 'kendyux.online',
  title: 'Saurav Kendre, Lead Product Designer',
  description:
    'Saurav Kendre is a B2B SaaS product designer with B2B and B2C experience. He makes complex software feel as easy as a good consumer app.',
  og: '/og.png',
} as const;
