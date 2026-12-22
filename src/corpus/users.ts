import { Domain } from './types';

export interface User {
  id: string;
  name: string;
  role: string;
  domains: Domain[];
  /** HSS care team assignment: patients this user treats. */
  patients?: string[];
  /** ESS project membership. */
  projects?: string[];
}

/** Demo directory. In production this comes from your IdP (OIDC claims), never from the request body. */
export const USERS: User[] = [
  { id: 'dr.shah', name: 'Dr. Shah', role: 'clinician', domains: ['hss'], patients: ['TCC-1001', 'TCC-1002', 'TCC-1005'] },
  { id: 'dr.patel', name: 'Dr. Patel', role: 'clinician', domains: ['hss'], patients: ['TCC-1003', 'TCC-1004'] },
  { id: 'nurse.lee', name: 'Lee (care coordinator)', role: 'care_coordinator', domains: ['hss'], patients: ['TCC-1001', 'TCC-1002', 'TCC-1005'] },
  { id: 'bill.ng', name: 'Ng (billing)', role: 'billing', domains: ['hss'] },
  { id: 'aud.rao', name: 'Rao (compliance auditor)', role: 'auditor', domains: ['hss', 'ess'] },
  { id: 'arch.mora', name: 'Mora (archivist)', role: 'archivist', domains: ['ess'] },
  { id: 'res.kim', name: 'Kim (registered researcher)', role: 'researcher', domains: ['ess'] },
  { id: 'emp.sam', name: 'Sam (employee, Atlas project)', role: 'employee', domains: ['ess'], projects: ['atlas'] },
  { id: 'emp.jo', name: 'Jo (employee, Helios project)', role: 'employee', domains: ['ess'], projects: ['helios'] },
  { id: 'guest', name: 'Guest (public)', role: 'public', domains: ['ess'] },
];

export const PATIENTS = [
  { id: 'TCC-1001', name: 'R. Alvarez', condition: 'Type 2 diabetes' },
  { id: 'TCC-1002', name: 'M. Okafor', condition: 'Heart failure' },
  { id: 'TCC-1003', name: 'T. Brennan', condition: 'CKD stage 3b, hypertension' },
  { id: 'TCC-1004', name: 'S. Mehta', condition: 'COPD' },
  { id: 'TCC-1005', name: 'L. Nguyen', condition: 'Hypertension' },
];

export const PROJECTS = [
  { id: 'atlas', name: 'Atlas', description: 'Catalogue migration to cloud' },
  { id: 'helios', name: 'Helios', description: 'Map collection digitisation' },
];
