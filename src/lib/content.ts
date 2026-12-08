import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Cert = CollectionEntry<'certifications'>;
export type Status = Cert['data']['status'];

const LABELS: Record<Status, string> = {
  earned: 'Earned',
  'in-progress': 'In progress',
  planned: 'Planned',
};
const ORDER: Status[] = ['earned', 'in-progress', 'planned'];

export function statusLabel(status: Status): string {
  return LABELS[status];
}

/** Published projects (drafts removed), sorted by `order`. */
export async function getPublishedProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => !p.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Certifications grouped by status, in display order, empty groups left out. */
export async function getCertificationGroups(): Promise<
  { status: Status; label: string; items: Cert[] }[]
> {
  const all = await getCollection('certifications');
  return ORDER.map((status) => ({
    status,
    label: LABELS[status],
    items: all
      .filter((c) => c.data.status === status)
      .sort((a, b) => a.data.name.localeCompare(b.data.name)),
  })).filter((g) => g.items.length > 0);
}

/** '2027-03' -> 'Mar 2027'. */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-AU', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
