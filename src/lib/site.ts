import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const SITE = {
  name: 'Hugo Fantin',
  tagline: 'Master of Cyber Security student · Griffith University',
  subline: 'Graduate role in defensive security (SOC, incident response) · Brisbane / Gold Coast · from July 2028',
  description:
    'Hugo Fantin, Master of Cyber Security student at Griffith University, looking for a graduate role in defensive security in Brisbane or the Gold Coast from July 2028.',
  email: 'contact@hugofantin.com',
  linkedin: 'https://www.linkedin.com/in/hugo-fantin-5a11ba374',
  github: 'https://github.com/SqrrtSqrrt',
};

/** True when public/resume.pdf exists at build time. */
export const hasResume = existsSync(join(process.cwd(), 'public', 'resume.pdf'));
