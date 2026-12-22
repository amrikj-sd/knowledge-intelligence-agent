import { Doc } from './types';

// ESS organisation archive: project decisions, changes and status over time. Fictional projects.
const base = { domain: 'ess' as const, classification: 'internal' as const, allowedRoles: ['employee', 'archivist', 'auditor'] };

export const ESS_PROJECTS: Doc[] = [
  {
    ...base, id: 'ess-prj-atlas-dec', projectId: 'atlas', kind: 'decision-log', date: '2026-03-18',
    title: 'Atlas project: decision log',
    text: `Atlas is the programme to migrate the archive catalogue to a new cloud platform. Decision D-01 (4 February 2026): the steering group chose the managed cloud database over self-hosting, because of lower operating cost and built-in backup.

Decision D-02 (18 March 2026): go-live moved from 1 June 2026 to 1 September 2026 so that the metadata clean-up of 1.2 million records could finish first. Approved by the programme director.

Decision D-03 (22 April 2026): legacy search will stay read-only for 90 days after go-live rather than 30 days.`,
  },
  {
    ...base, id: 'ess-prj-atlas-chg', projectId: 'atlas', kind: 'change-log', date: '2026-08-05',
    title: 'Atlas project: change requests',
    text: `Change request CR-07 (10 June 2026): add single sign-on for staff users. Accepted, adds 3 weeks, funded from contingency.

Change request CR-09 (2 July 2026): add bulk export of search results to CSV. Rejected for this release and deferred to the next phase.

Change request CR-11 (5 August 2026): increase the migration test sample from 5% to 10% of records. Accepted, no schedule impact.`,
  },
  {
    ...base, id: 'ess-prj-atlas-sts', projectId: 'atlas', kind: 'status-update', date: '2026-10-02',
    title: 'Atlas project: status update, September 2026',
    text: `Atlas went live on 1 September 2026. 1.2 million records were migrated and 99.6% passed validation. 4,800 records are held back for manual correction, due by 30 October 2026.

Open risk: search response time above 3 seconds at peak load. Owner: platform team, target fix in October 2026. Budget used: 94% of the approved total.`,
  },
  {
    ...base, id: 'ess-prj-helios-dec', projectId: 'helios', kind: 'decision-log', date: '2026-05-20',
    title: 'Helios project: decision log',
    text: `Helios is the digitisation programme for the map collections. Decision H-01 (20 May 2026): scanning will use the 600 dpi standard, and the 1200 dpi option is dropped for cost reasons.

Decision H-02 (3 June 2026): the first batch is the Meridian survey maps, boxes 12 to 16.`,
  },
];
