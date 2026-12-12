import { SITE, SOCIAL_LINKS } from '@/consts'

export const PERSON_ID = `${SITE.href}/#person`
export const WEBSITE_ID = `${SITE.href}/#website`

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.author,
  alternateName: ['Thiti Phuttaamart'],
  url: `${SITE.href}/`,
  jobTitle: 'Full-Stack Developer and NLP Researcher',
  description: SITE.description,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Japan Advanced Institute of Science and Technology',
    alternateName: 'JAIST',
    url: 'https://www.jaist.ac.jp/english/',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Chiang Mai University',
    url: 'https://www.cmu.ac.th/en/',
  },
  knowsAbout: [
    'Natural Language Processing',
    'Large Language Models',
    'Low-Resource Languages',
    'Tai Tham Script',
    'Northern Thai (Kam Mueang)',
    'Knowledge Graphs',
    'Full-Stack Web Development',
  ],
  sameAs: SOCIAL_LINKS.map((link) => link.href).filter((href) =>
    href.startsWith('http'),
  ),
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.href}/`,
  name: SITE.title,
  description: SITE.description,
  inLanguage: SITE.locale,
  author: { '@id': PERSON_ID },
}

export function buildCanonical(
  pathname: string,
  site: URL | undefined,
): string {
  const base = site ?? new URL(SITE.href)
  const normalized =
    pathname === '/' || pathname.endsWith('/') || pathname.includes('.')
      ? pathname
      : `${pathname}/`
  return new URL(normalized, base).href
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
