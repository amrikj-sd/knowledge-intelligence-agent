import { Doc } from './types';

// ESS: World Archives. A fictional archive and fictional holdings.
export const ESS_DOCS: Doc[] = [
  {
    id: 'ess-pub-01',
    domain: 'ess',
    title: 'Visitor guide: reading room rules and opening hours',
    kind: 'guide',
    date: '2026-03-01',
    classification: 'public',
    allowedRoles: ['public', 'researcher', 'archivist', 'auditor'],
    text: `The World Archives reading room is open Tuesday to Saturday, 9:30 to 17:00, and closed on public holidays. Entry is free. Visitors under 16 must be accompanied by an adult.

Only pencils, laptops and phones on silent are allowed at reading tables. Pens, food and drink are not permitted. Original documents are handled with clean dry hands or cotton gloves as directed by staff, and book cradles must be used for bound volumes.

Photography without flash is allowed for personal research for free. Commercial reproduction requires written permission and a fee set by the reproduction services office.`,
  },
  {
    id: 'ess-pub-02',
    domain: 'ess',
    title: 'Access and closure policy',
    kind: 'policy',
    date: '2026-01-15',
    classification: 'public',
    allowedRoles: ['public', 'researcher', 'archivist', 'auditor'],
    text: `Records containing personal information about a living person, or about a person who died less than 25 years ago, are closed for 50 years from the date of the latest document in the file. Closed records may be requested for review by an archivist.

Donor-restricted collections follow the closure date stated in the donor agreement, which overrides the standard 50-year rule. Donor agreements themselves are internal to archive staff.

Registered researchers may order up to 10 items per visit and may request pre-ordering 48 hours in advance. Members of the public may order up to 5 items per visit from open collections only.`,
  },
  {
    id: 'ess-pub-03',
    domain: 'ess',
    title: 'Collection guide: Port Calder harbour ledgers, 1790 to 1815',
    kind: 'collection-guide',
    date: '2025-11-20',
    classification: 'public',
    allowedRoles: ['public', 'researcher', 'archivist', 'auditor'],
    text: `The Port Calder harbour ledgers are 42 bound volumes recording ships entering and leaving the port between 1790 and 1815. Each entry gives the vessel name, master, cargo, tonnage and port of origin.

The ledgers are fully digitised and searchable online. The most frequent cargoes are salt, timber and grain. Volume 17, covering 1801, is the only volume in which customs duty is recorded line by line.

Volumes 30 and 31 were water damaged in 1923 and some pages are fragile. These are available as digital images only.`,
  },
  {
    id: 'ess-res-01',
    domain: 'ess',
    title: 'Finding aid: Meridian Expedition papers, 1887 to 1892',
    kind: 'finding-aid',
    date: '2026-04-12',
    classification: 'internal',
    allowedRoles: ['researcher', 'archivist', 'auditor'],
    text: `The Meridian Expedition papers hold 18 boxes of field journals, correspondence and survey maps from a scientific expedition led by Ingrid Halvorsen between 1887 and 1892. The collection was accessioned in 1954.

Boxes 1 to 6 contain Halvorsen's field journals. Boxes 7 to 11 contain correspondence with the sponsoring society. Boxes 12 to 16 contain hand-coloured survey maps, and boxes 17 and 18 contain specimen lists.

Researchers must pre-order boxes 12 to 16 because the maps are stored flat in the cold store. Pencil tracing of the maps is not permitted. Box 9 includes letters naming living descendants and is closed pending review.`,
  },
  {
    id: 'ess-arc-01',
    domain: 'ess',
    title: 'Donor agreement: Hallworth bequest',
    kind: 'donor-agreement',
    date: '2019-06-30',
    classification: 'restricted',
    allowedRoles: ['archivist'],
    text: `Agreement between the World Archives and the executors of the Hallworth estate. The Hallworth family letters and diaries, 1902 to 1948, are donated to the archive.

The collection is sealed until 1 January 2061. During the closure period no part of the collection may be consulted, described in public catalogues, or digitised. Only the archive director may authorise an exception, and only for conservation.

The donor values the collection at 120,000 for insurance purposes. The executors are to be notified before any loan.`,
  },
  {
    id: 'ess-arc-02',
    domain: 'ess',
    title: 'Conservation condition report: Port Calder ledgers',
    kind: 'condition-report',
    date: '2026-05-08',
    classification: 'restricted',
    allowedRoles: ['archivist', 'auditor'],
    text: `Condition survey of the Port Calder harbour ledgers completed in May 2026. 31 of 42 volumes are in good condition, 8 are fair, and 3 are poor.

Volumes 30 and 31 show tide-line staining and mould residue from the 1923 flood. Treatment is estimated at 14,500 and is scheduled for the next financial year. Volume 22 has a detached spine and needs rebinding.

Storage humidity should be held between 45% and 55%. Two humidity excursions above 60% were logged in the east store in March.`,
  },
];
