import { Doc, Metric } from './types';

// More HSS record types for the same synthetic patients: labs, vitals, medication list. These make trend questions possible.
const base = { domain: 'hss' as const, classification: 'restricted' as const, allowedRoles: ['clinician', 'care_coordinator', 'auditor'] };

const BASE: Doc[] = [
  {
    ...base, id: 'hss-lab-1001-q1', patientId: 'TCC-1001', kind: 'lab-report', date: '2026-03-12',
    title: 'Lab report: R. Alvarez, March 2026',
    text: `Collected 12 March 2026 for R. Alvarez (MRN TCC-1001). HbA1c 7.2%. Fasting glucose 138 mg/dL. eGFR 74. LDL cholesterol 112 mg/dL.`,
  },
  {
    ...base, id: 'hss-lab-1001-q2', patientId: 'TCC-1001', kind: 'lab-report', date: '2026-06-11',
    title: 'Lab report: R. Alvarez, June 2026',
    text: `Collected 11 June 2026 for R. Alvarez (MRN TCC-1001). HbA1c 7.6%. Fasting glucose 149 mg/dL. eGFR 72. LDL cholesterol 108 mg/dL.`,
  },
  {
    ...base, id: 'hss-lab-1001-q3', patientId: 'TCC-1001', kind: 'lab-report', date: '2026-09-10',
    title: 'Lab report: R. Alvarez, September 2026',
    text: `Collected 10 September 2026 for R. Alvarez (MRN TCC-1001). HbA1c 8.4%. Fasting glucose 162 mg/dL. eGFR 71. LDL cholesterol 119 mg/dL.`,
  },
  {
    ...base, id: 'hss-vit-1001', patientId: 'TCC-1001', kind: 'vitals-record', date: '2026-09-14',
    title: 'Vitals log: R. Alvarez, 2026',
    text: `Vitals for R. Alvarez (MRN TCC-1001). 12 March 2026: blood pressure 128/80 mmHg, weight 91.0 kg, heart rate 76.

11 June 2026: blood pressure 132/84 mmHg, weight 92.3 kg, heart rate 78.

14 September 2026: blood pressure 138/86 mmHg, weight 94.1 kg, heart rate 80.`,
  },
  {
    ...base, id: 'hss-med-1001', patientId: 'TCC-1001', kind: 'medication-record', date: '2026-09-20',
    title: 'Medication record: R. Alvarez',
    text: `Active medicines for R. Alvarez (MRN TCC-1001) as of 20 September 2026: metformin extended release 1000 mg once daily with the evening meal (since 14 September 2026), empagliflozin 10 mg once daily, sertraline 50 mg once daily (since 20 September 2026).

Discontinued: metformin 500 mg twice daily, stopped 14 September 2026 because of gastrointestinal intolerance and missed doses. No known drug allergies.`,
  },
  {
    ...base, id: 'hss-vit-1002', patientId: 'TCC-1002', kind: 'vitals-record', date: '2026-10-01',
    title: 'Home weight log: M. Okafor',
    text: `Daily home weights for M. Okafor (MRN TCC-1002) after discharge. 3 August 2026: 82.4 kg. 10 August 2026: 82.1 kg. 17 August 2026: 82.9 kg. 1 October 2026: 83.0 kg.

The 17 August reading was 0.8 kg above the previous week and was reviewed by the heart failure nurse, who advised no change.`,
  },
  {
    ...base, id: 'hss-lab-1003', patientId: 'TCC-1003', kind: 'lab-report', date: '2026-10-05',
    title: 'Lab report: T. Brennan, kidney function',
    text: `T. Brennan (MRN TCC-1003). eGFR trend: 45 in October 2025, 41 in April 2026, 38 in October 2026. Creatinine 1.9 mg/dL on 5 October 2026. Potassium 4.7 mmol/L.`,
  },
];

const m = (name: string, value: number, unit: string, date?: string): Metric => ({ name, value, unit, date });
const lab = (hba1c: number, glu: number, egfr: number, ldl: number): Metric[] => [m('HbA1c', hba1c, '%'), m('Fasting glucose', glu, 'mg/dL'), m('eGFR', egfr, 'mL/min'), m('LDL', ldl, 'mg/dL')];

// Additional records: earlier history for existing patients, plus two more patients.
const MORE: Doc[] = [
  {
    ...base, id: 'hss-lab-1001-q4', patientId: 'TCC-1001', kind: 'lab-report', date: '2025-12-09',
    title: 'Lab report: R. Alvarez, December 2025',
    text: `Collected 9 December 2025 for R. Alvarez (MRN TCC-1001). HbA1c 7.0%. Fasting glucose 131 mg/dL. eGFR 75. LDL cholesterol 118 mg/dL.`,
  },
  {
    ...base, id: 'hss-vit-1001-2025', patientId: 'TCC-1001', kind: 'vitals-record', date: '2025-12-09',
    title: 'Vitals log: R. Alvarez, late 2025',
    text: `Vitals for R. Alvarez (MRN TCC-1001). 9 December 2025: blood pressure 126/78 mmHg, weight 90.2 kg, heart rate 74.`,
  },
  {
    ...base, id: 'hss-pt-1001-jun', patientId: 'TCC-1001', kind: 'chart-note', date: '2026-06-11',
    title: 'Chart note: R. Alvarez, June 2026 review',
    text: `R. Alvarez (MRN TCC-1001) reviewed on 11 June 2026. HbA1c 7.6%, slightly above the previous value. The patient reports reduced exercise since spring and some weight gain.

Lifestyle counselling given. Metformin 500 mg twice daily and empagliflozin 10 mg daily continued without change. Recheck in 3 months.`,
  },
  {
    ...base, id: 'hss-lab-1002-a', patientId: 'TCC-1002', kind: 'lab-report', date: '2026-08-01',
    title: 'Lab report: M. Okafor, admission labs',
    text: `Collected 1 August 2026 for M. Okafor (MRN TCC-1002) during admission. BNP 1450 pg/mL. Creatinine 1.4 mg/dL. Potassium 4.4 mmol/L.`,
  },
  {
    ...base, id: 'hss-lab-1002-b', patientId: 'TCC-1002', kind: 'lab-report', date: '2026-08-20',
    title: 'Lab report: M. Okafor, post-discharge labs',
    text: `Collected 20 August 2026 for M. Okafor (MRN TCC-1002). BNP 620 pg/mL. Creatinine 1.3 mg/dL. Potassium 4.6 mmol/L.`,
  },
  {
    ...base, id: 'hss-pt-1002-clinic', patientId: 'TCC-1002', kind: 'chart-note', date: '2026-08-09',
    title: 'Clinic note: M. Okafor, 7-day post-discharge visit',
    text: `M. Okafor (MRN TCC-1002) seen on 9 August 2026. Breathing improved, no leg swelling. Blood pressure 118/72 mmHg. Weight 82.1 kg, stable against the discharge weight.

Medicines tolerated. Spironolactone continued with potassium check planned. Next review in 6 weeks.`,
  },
  {
    ...base, id: 'hss-lab-1003-2025', patientId: 'TCC-1003', kind: 'lab-report', date: '2025-10-07',
    title: 'Lab report: T. Brennan, October 2025',
    text: `Collected 7 October 2025 for T. Brennan (MRN TCC-1003). eGFR 45 mL/min. Creatinine 1.6 mg/dL. Potassium 4.5 mmol/L.`,
  },
  {
    ...base, id: 'hss-vit-1003', patientId: 'TCC-1003', kind: 'vitals-record', date: '2026-10-05',
    title: 'Blood pressure log: T. Brennan',
    text: `Blood pressure readings for T. Brennan (MRN TCC-1003). 7 October 2025: 142/88 mmHg. 14 April 2026: 146/90 mmHg. 5 October 2026: 148/92 mmHg. Home average over the two weeks before the October visit was 144/90 mmHg.`,
  },
  {
    ...base, id: 'hss-pt-1004', patientId: 'TCC-1004', kind: 'chart-note', date: '2026-09-22',
    title: 'Chart note: S. Mehta, COPD review',
    text: `S. Mehta (MRN TCC-1004), 69 years old, COPD, former smoker. Reviewed on 22 September 2026. Two exacerbations in the last 12 months, the most recent in July 2026 treated with oral steroids.

FEV1 58% of predicted. Resting oxygen saturation 94%. Tiotropium inhaler daily and salbutamol as needed. Inhaler technique checked and corrected. Pulmonary rehabilitation referral placed. Influenza vaccine given today.`,
  },
  {
    ...base, id: 'hss-lab-1004', patientId: 'TCC-1004', kind: 'lab-report', date: '2026-03-18',
    title: 'Lung function and oxygen record: S. Mehta',
    text: `S. Mehta (MRN TCC-1004). 18 March 2026: FEV1 62% of predicted, oxygen saturation 95%. 22 September 2026: FEV1 58% of predicted, oxygen saturation 94%.`,
  },
  {
    ...base, id: 'hss-pt-1005', patientId: 'TCC-1005', kind: 'chart-note', date: '2026-10-19',
    title: 'Chart note: L. Nguyen, hypertension follow-up',
    text: `L. Nguyen (MRN TCC-1005), 54 years old, hypertension. Reviewed on 19 October 2026. Blood pressure 152/94 mmHg at the visit, 136/84 mmHg on the home average.

Amlodipine 5 mg daily increased to 10 mg daily. The patient reports mild ankle swelling in the evenings. Reassess in 4 weeks with home readings.`,
  },
  {
    ...base, id: 'hss-vit-1005', patientId: 'TCC-1005', kind: 'vitals-record', date: '2026-10-19',
    title: 'Blood pressure log: L. Nguyen',
    text: `Blood pressure readings for L. Nguyen (MRN TCC-1005). 20 April 2026: 150/92 mmHg. 20 July 2026: 148/90 mmHg. 19 October 2026: 152/94 mmHg. Weight 78.5 kg in October 2026.`,
  },
];

const METRICS: Record<string, Metric[]> = {
  'hss-lab-1001-q4': lab(7.0, 131, 75, 118),
  'hss-lab-1001-q1': lab(7.2, 138, 74, 112),
  'hss-lab-1001-q2': lab(7.6, 149, 72, 108),
  'hss-lab-1001-q3': lab(8.4, 162, 71, 119),
  'hss-vit-1001-2025': [m('Systolic BP', 126, 'mmHg'), m('Diastolic BP', 78, 'mmHg'), m('Weight', 90.2, 'kg')],
  'hss-vit-1001': [
    m('Systolic BP', 128, 'mmHg', '2026-03-12'), m('Diastolic BP', 80, 'mmHg', '2026-03-12'), m('Weight', 91.0, 'kg', '2026-03-12'),
    m('Systolic BP', 132, 'mmHg', '2026-06-11'), m('Diastolic BP', 84, 'mmHg', '2026-06-11'), m('Weight', 92.3, 'kg', '2026-06-11'),
    m('Systolic BP', 138, 'mmHg', '2026-09-14'), m('Diastolic BP', 86, 'mmHg', '2026-09-14'), m('Weight', 94.1, 'kg', '2026-09-14'),
  ],
  'hss-vit-1002': [m('Weight', 82.4, 'kg', '2026-08-03'), m('Weight', 82.1, 'kg', '2026-08-10'), m('Weight', 82.9, 'kg', '2026-08-17'), m('Weight', 83.0, 'kg', '2026-10-01')],
  'hss-lab-1002-a': [m('BNP', 1450, 'pg/mL'), m('Creatinine', 1.4, 'mg/dL'), m('Potassium', 4.4, 'mmol/L')],
  'hss-lab-1002-b': [m('BNP', 620, 'pg/mL'), m('Creatinine', 1.3, 'mg/dL'), m('Potassium', 4.6, 'mmol/L')],
  'hss-lab-1003-2025': [m('eGFR', 45, 'mL/min'), m('Creatinine', 1.6, 'mg/dL'), m('Potassium', 4.5, 'mmol/L')],
  'hss-lab-1003': [m('eGFR', 41, 'mL/min', '2026-04-14'), m('eGFR', 38, 'mL/min'), m('Creatinine', 1.9, 'mg/dL'), m('Potassium', 4.7, 'mmol/L')],
  'hss-vit-1003': [
    m('Systolic BP', 142, 'mmHg', '2025-10-07'), m('Diastolic BP', 88, 'mmHg', '2025-10-07'),
    m('Systolic BP', 146, 'mmHg', '2026-04-14'), m('Diastolic BP', 90, 'mmHg', '2026-04-14'),
    m('Systolic BP', 148, 'mmHg', '2026-10-05'), m('Diastolic BP', 92, 'mmHg', '2026-10-05'),
  ],
  'hss-lab-1004': [m('FEV1', 62, '% predicted', '2026-03-18'), m('Oxygen saturation', 95, '%', '2026-03-18'), m('FEV1', 58, '% predicted', '2026-09-22'), m('Oxygen saturation', 94, '%', '2026-09-22')],
  'hss-vit-1005': [
    m('Systolic BP', 150, 'mmHg', '2026-04-20'), m('Diastolic BP', 92, 'mmHg', '2026-04-20'),
    m('Systolic BP', 148, 'mmHg', '2026-07-20'), m('Diastolic BP', 90, 'mmHg', '2026-07-20'),
    m('Systolic BP', 152, 'mmHg', '2026-10-19'), m('Diastolic BP', 94, 'mmHg', '2026-10-19'), m('Weight', 78.5, 'kg', '2026-10-19'),
  ],
};

export const HSS_RECORDS: Doc[] = [...BASE, ...MORE].map((d) => ({ ...d, metrics: METRICS[d.id] }));
