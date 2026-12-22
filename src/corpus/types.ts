export type Domain = 'hss' | 'ess';
export type Classification = 'public' | 'internal' | 'restricted';

export interface Doc {
  id: string;
  domain: Domain;
  title: string;
  kind: string;
  /** HSS: the patient this record belongs to. Only that patient's care team may read it. */
  patientId?: string;
  /** ESS: the project this record belongs to. Only project members (and archivists/auditors) may read it. */
  projectId?: string;
  date: string;
  classification: Classification;
  /** Roles allowed to read this document. Enforced before retrieval, so the model never sees anything else. */
  allowedRoles: string[];
  /** Paragraphs separated by a blank line; each paragraph becomes one citable chunk. */
  /** Structured values (labs, vitals) so history can be charted without asking the model. */
  metrics?: Metric[];
  text: string;
}

export interface Metric {
  name: string;
  value: number;
  unit: string;
  /** Defaults to the document date. */
  date?: string;
}

export interface Chunk {
  id: string; // `${docId}#${n}`
  docId: string;
  domain: Domain;
  title: string;
  classification: Classification;
  allowedRoles: string[];
  patientId?: string;
  projectId?: string;
  date: string;
  text: string;
}
