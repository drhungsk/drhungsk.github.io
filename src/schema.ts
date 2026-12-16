import { PERSON, SITE, SAME_AS, siteName } from './consts';
import { abs } from './lib';

// 結構化資料（schema.org Person / WebSite）。空白欄位不輸出，避免給 AI 錯誤或空的資料。
export const personId = `${abs('/about/')}#person`;
export const websiteId = `${abs('/')}#website`;

const clean = (o: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v !== undefined && !(Array.isArray(v) && v.length === 0)));

export const personLd = clean({
  '@type': 'Person',
  '@id': personId,
  name: PERSON.name,
  alternateName: [PERSON.enName, ...PERSON.alternateNames].filter(Boolean),
  honorificSuffix: PERSON.honorific,
  jobTitle: PERSON.jobTitle,
  alumniOf: PERSON.alumniOf.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
  hasOccupation: { '@type': 'Occupation', name: '醫師', occupationalCategory: '麻醉科', skills: PERSON.specialties.join('、') },
  image: PERSON.image ? abs(PERSON.image) : '',
  description: PERSON.bio[0] ?? '',
  worksFor: PERSON.organizations.map((name) => ({ '@type': 'Organization', name })),
  hasCredential: PERSON.credentials.map((name) => ({ '@type': 'EducationalOccupationalCredential', name, credentialCategory: '專科醫師證書' })),
  knowsAbout: PERSON.specialties,
  url: abs('/about/'),
  sameAs: SAME_AS,
  identifier: PERSON.orcid
    ? { '@type': 'PropertyValue', propertyID: 'ORCID', value: PERSON.orcid, url: `https://orcid.org/${PERSON.orcid}` }
    : '',
});

export const websiteLd = clean({
  '@type': 'WebSite',
  '@id': websiteId,
  name: siteName,
  url: abs('/'),
  inLanguage: SITE.lang,
  description: SITE.description,
  author: { '@id': personId },
  publisher: { '@id': personId },
});
