import { Doc } from './types';

// HSS: Tristate Chronic Care chart review. All patients and facts are synthetic.
export const HSS_DOCS: Doc[] = [
  {
    id: 'hss-pt-1001',
    domain: 'hss',
    patientId: 'TCC-1001',
    title: 'Chart note: R. Alvarez, type 2 diabetes follow-up',
    kind: 'chart-note',
    date: '2026-09-14',
    classification: 'restricted',
    allowedRoles: ['clinician', 'care_coordinator', 'auditor'],
    text: `Patient R. Alvarez (MRN TCC-1001), 58 years old, enrolled in the Tristate chronic care programme for type 2 diabetes since 2022. Seen on 14 September 2026 for a quarterly review.

HbA1c was 8.4% on 10 September 2026, up from 7.6% in June 2026. Fasting glucose at the visit was 162 mg/dL. The patient reports missing metformin doses on roughly three days a week because of stomach upset.

Medication change: metformin 500 mg twice daily switched to metformin extended release 1000 mg once daily with the evening meal. Empagliflozin 10 mg daily continued. No insulin at this time.

Plan: repeat HbA1c in 12 weeks, dietitian referral placed, foot examination normal with intact monofilament sensation. Retinal screening is overdue and was booked for 2 October 2026. Care coordinator to phone the patient two weeks after the medication change.`,
  },
  {
    id: 'hss-pt-1002',
    domain: 'hss',
    patientId: 'TCC-1002',
    title: 'Discharge summary: M. Okafor, heart failure admission',
    kind: 'discharge-summary',
    date: '2026-08-02',
    classification: 'restricted',
    allowedRoles: ['clinician', 'care_coordinator', 'auditor'],
    text: `Patient M. Okafor (MRN TCC-1002), 71 years old, admitted 27 July 2026 with worsening dyspnoea and leg swelling. Known heart failure with reduced ejection fraction, most recent ejection fraction 30%.

Treated with intravenous furosemide and discharged on 2 August 2026. Discharge weight 82.4 kg. Net fluid loss during the stay was about 5 litres.

Discharge medicines: sacubitril/valsartan 49/51 mg twice daily, carvedilol 12.5 mg twice daily, spironolactone 25 mg daily, furosemide 40 mg daily. Ibuprofen and other NSAIDs are to be avoided.

Follow-up: heart failure nurse call within 48 hours, clinic visit within 7 days, daily home weights. The patient should call the clinic if weight rises by more than 1 kg in a day or 2 kg in a week.`,
  },
  {
    id: 'hss-pt-1003',
    domain: 'hss',
    patientId: 'TCC-1003',
    title: 'Chart note: T. Brennan, chronic kidney disease and hypertension',
    kind: 'chart-note',
    date: '2026-10-05',
    classification: 'restricted',
    allowedRoles: ['clinician', 'care_coordinator', 'auditor'],
    text: `Patient T. Brennan (MRN TCC-1003), 66 years old, chronic kidney disease stage 3b with hypertension. Reviewed on 5 October 2026.

eGFR 38 mL/min/1.73m2 (previously 41 in April 2026). Urine albumin-to-creatinine ratio 142 mg/g. Blood pressure at the visit 148/92 mmHg, home average 144/90 mmHg.

Lisinopril increased from 10 mg to 20 mg daily. Potassium and creatinine to be rechecked within 2 weeks of the dose change. The patient was advised to avoid NSAIDs and to limit dietary sodium to under 2 g a day.

Nephrology referral is not required at present; it will be reconsidered if eGFR falls below 30 or falls by more than 5 within a year.`,
  },
  {
    id: 'hss-bh-1004',
    domain: 'hss',
    patientId: 'TCC-1001',
    title: 'Behavioural health note: R. Alvarez, depression screening',
    kind: 'behavioural-health',
    date: '2026-09-20',
    classification: 'restricted',
    allowedRoles: ['clinician'],
    text: `Patient R. Alvarez (MRN TCC-1001). PHQ-9 score 14 on 20 September 2026, indicating moderate depression. The patient describes low motivation and says this contributes to missed medication doses.

Sertraline 50 mg daily started. Weekly counselling sessions offered, the patient accepted. This note is limited to treating clinicians under the behavioural health confidentiality policy.`,
  },
  {
    id: 'hss-pol-01',
    domain: 'hss',
    title: 'Programme protocol: diabetes monitoring and escalation',
    kind: 'policy',
    date: '2026-01-10',
    classification: 'internal',
    allowedRoles: ['clinician', 'care_coordinator', 'billing', 'auditor'],
    text: `HbA1c is measured every 3 months when the last value is above target or therapy has changed, and every 6 months when stable and at target. The programme target for most adults is below 7.5%.

An HbA1c of 9.0% or higher, or a rise of more than 1.0 percentage point between two readings, triggers escalation to the endocrinology nurse within 5 working days.

Annual checks for every diabetes patient: dilated retinal screening, comprehensive foot examination, urine albumin-to-creatinine ratio and lipid panel. Overdue retinal screening must be booked within 30 days.`,
  },
  {
    id: 'hss-pol-02',
    domain: 'hss',
    title: 'Billing guide: chronic care management claims',
    kind: 'policy',
    date: '2026-02-01',
    classification: 'internal',
    allowedRoles: ['billing', 'auditor', 'clinician'],
    text: `Chronic care management time may be billed only when the patient has two or more chronic conditions and has given documented consent. Consent must be recorded before the first billable month.

A billable month requires at least 20 minutes of clinical staff time, logged in the care plan with date, staff member and activity. Time spent on the same day for another billed service cannot be counted twice.

Claims without a current comprehensive care plan, updated within the last 12 months, are held by compliance and returned for correction.`,
  },
];
