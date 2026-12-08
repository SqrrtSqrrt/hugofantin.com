import { SITE } from './site';

const URL = 'https://hugofantin.com/';

/** schema.org data for the home page: who Hugo is and which profiles are his. */
export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${URL}#website`,
      url: URL,
      name: SITE.name,
      inLanguage: 'en',
      publisher: { '@id': `${URL}#person` },
    },
    {
      '@type': 'Person',
      '@id': `${URL}#person`,
      name: SITE.name,
      url: URL,
      email: `mailto:${SITE.email}`,
      image: `${URL}og.png`,
      jobTitle: 'Master of Cyber Security student',
      description: SITE.description,
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Griffith University',
        url: 'https://www.griffith.edu.au/',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of New Caledonia',
        url: 'https://unc.nc/',
      },
      knowsAbout: [
        'Cyber security',
        'Defensive security',
        'Security operations',
        'Incident response',
        'Threat modelling',
        'Capture the Flag',
      ],
      address: { '@type': 'PostalAddress', addressRegion: 'QLD', addressCountry: 'AU' },
      sameAs: [SITE.linkedin, SITE.github],
    },
  ],
};
