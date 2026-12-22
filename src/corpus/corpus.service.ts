import { Injectable } from '@nestjs/common';
import { Chunk, Doc, Domain } from './types';
import { HSS_DOCS } from './hss';
import { ESS_DOCS } from './ess';
import { HSS_RECORDS } from './hss-records';
import { ESS_PROJECTS } from './ess-projects';
import { USERS, User } from './users';

export const DOMAINS: Record<Domain, { label: string; scope: string; sampleQuestions: string[] }> = {
  hss: {
    label: 'HSS: Tristate Chronic Care chart review',
    scope: 'patient charts, discharge summaries, programme protocols and billing guidance of the Tristate chronic care programme',
    sampleQuestions: [
      'Show the HbA1c trend for R. Alvarez over the last 12 months',
      'How has the weight of M. Okafor changed since discharge?',
      'Why was R. Alvarez switched to extended release metformin?',
      'What are the discharge medicines for M. Okafor?',
      'When does a high HbA1c trigger escalation?',
      'What does a billable chronic care month require?',
    ],
  },
  ess: {
    label: 'ESS: World Archives',
    scope: 'public guides, access policies, collection guides and finding aids of the World Archives',
    sampleQuestions: [
      'What decisions were made on the Atlas project?',
      'What changed in the Atlas schedule?',
      'What are the reading room opening hours?',
      'How long are records with personal information closed?',
      'Which Port Calder volumes are fragile?',
      'How do I pre-order Meridian expedition maps?',
    ],
  },
};

@Injectable()
export class CorpusService {
  readonly docs: Doc[] = [...HSS_DOCS, ...HSS_RECORDS, ...ESS_DOCS, ...ESS_PROJECTS];
  readonly chunks: Chunk[] = this.docs.flatMap((d) =>
    d.text.split(/\n\s*\n/).map((t, i) => ({
      id: `${d.id}#${i + 1}`,
      docId: d.id,
      domain: d.domain,
      title: d.title,
      classification: d.classification,
      allowedRoles: d.allowedRoles,
      patientId: d.patientId,
      projectId: d.projectId,
      date: d.date,
      text: t.trim(),
    })),
  );

  user(id?: string): User {
    return USERS.find((u) => u.id === id) ?? USERS.find((u) => u.id === 'guest')!;
  }

  users() {
    return USERS;
  }

  /** Three gates: domain, role, and (for patient charts / project records) assignment. */
  canRead(user: User, doc: { allowedRoles: string[]; domain: Domain; patientId?: string; projectId?: string }) {
    if (!user.domains.includes(doc.domain) || !doc.allowedRoles.includes(user.role)) return false;
    const broad = ['auditor', 'archivist'].includes(user.role);
    if (doc.patientId && !broad && !user.patients?.includes(doc.patientId)) return false;
    if (doc.projectId && !broad && !user.projects?.includes(doc.projectId)) return false;
    return true;
  }

  doc(id: string) {
    return this.docs.find((d) => d.id === id);
  }

  chunk(id: string) {
    return this.chunks.find((c) => c.id === id);
  }
}
