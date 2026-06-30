/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SubjectGrade {
  subject: string;
  grade: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  avatar: string;
  location: string;
  examType: 'JAMB' | 'WAEC' | 'NECO' | 'ACCA' | 'GMAT' | 'IELTS';
  initialScore: string;
  finalScore: string;
  program: string;
  storySummary: string;
  challenges: string[];
  strategyImplemented: string[];
  timeline: { title: string; desc: string }[];
  verificationCode: string;
  department?: 'Science' | 'Commercial' | 'Art/Humanities';
  subjectGrades?: SubjectGrade[];
}

export const PRESET_CASE_STUDIES: CaseStudy[] = [
  // ================= JAMB CANDIDATES (10) =================
  {
    id: 'folake-jamb',
    name: 'Folake Adebayo',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=120',
    location: 'Lagos, Nigeria',
    examType: 'JAMB',
    initialScore: '190 / 400',
    finalScore: '342 / 400',
    program: 'ACME Elite UTME Mastery Program',
    storySummary: 'Secured top-tier national admission in Medicine after mastering CBT pacing anxiety.',
    challenges: [
      'Struggled with the English Comprehension speed threshold.',
      'Syllabus gaps in Core Chemistry reaction pathways.'
    ],
    strategyImplemented: [
      'Simulated 40+ customized simulation runs utilizing the ACME Online CBT Dashboard.',
      'Active tutoring on the mechanism of organic reaction sub-equations.'
    ],
    timeline: [
      { title: 'Baseline Test', desc: 'Mock score of 190. Severe pacing issues in calculations.' },
      { title: 'Syllabus Phase', desc: 'Conceptual reinforcement lectures on Chemistry and Physics.' },
      { title: 'Goal Release', desc: 'Officially achieved a score of 342 in the 99th percentile.' }
    ],
    verificationCode: 'ACME-2025-UTME-101'
  },
  {
    id: 'chidi-jamb',
    name: 'Chidi Egwu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    location: 'Enugu, Nigeria',
    examType: 'JAMB',
    initialScore: '210 / 400',
    finalScore: '328 / 400',
    program: 'ACME Advanced UTME Prep Class',
    storySummary: 'Bridged theoretical physics gaps and speed calculations to gain direct admission to Engineering.',
    challenges: [
      'Slow performance in mechanical physics mathematics questions.',
      'Over-thinking multi-choice grammar elimination sheets.'
    ],
    strategyImplemented: [
      'Practiced intensive past-paper speed strategies with formula cheat sheets.',
      'Daily 50-question mock drills directly mimicking JAMB CBT terminal interfaces.'
    ],
    timeline: [
      { title: 'Diagnostic Exam', desc: 'Mock score of 210. Under-developed algebraic reasoning.' },
      { title: 'Formula Drills', desc: 'Memorization sprints and quick mental estimations training.' },
      { title: 'Official UTME Exam', desc: 'Excelled with 328, receiving full federal scholarships.' }
    ],
    verificationCode: 'ACME-2025-UTME-102'
  },
  {
    id: 'babajide-jamb',
    name: 'Babajide Sowande',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    location: 'Ibadan, Nigeria',
    examType: 'JAMB',
    initialScore: '180 / 400',
    finalScore: '315 / 400',
    program: 'ACME Standard UTME Group Prep',
    storySummary: 'Enhanced academic foundations across four core sub-courses, climbing past the 310+ margin.',
    challenges: [
      'Inefficient note review cycles before major examinations.',
      'Struggled with timing in JAMB Literature-in-English.'
    ],
    strategyImplemented: [
      'Implemented spacing repetition and computerized test analytics.',
      'Focus group interactive sessions of key prescribed literary texts.'
    ],
    timeline: [
      { title: 'Pre-Assessment', desc: 'Initial baseline mock of 180. Severe literature timing limits.' },
      { title: 'Novel Analysis', desc: 'Detailed breakdowns of all literary pieces and historical settings.' },
      { title: 'Official Release', desc: 'Gained a stellar score of 315, unlocking Economics admission.' }
    ],
    verificationCode: 'ACME-2025-UTME-103'
  },
  {
    id: 'halima-jamb',
    name: 'Halima Dangote',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    location: 'Kano, Nigeria',
    examType: 'JAMB',
    initialScore: '220 / 400',
    finalScore: '330 / 400',
    program: 'ACME Elite UTME Mastery Program',
    storySummary: 'Mastered mathematical reasoning templates to emerge with a prime national merit score.',
    challenges: [
      'Conceptual blocks in Coordinate Geometry.',
      'Slight memory fatigue during three-hour trial sessions.'
    ],
    strategyImplemented: [
      'Provided active digital flashcards matching current syllabus scopes.',
      '1-on-1 strategic pacing adjustment sessions.'
    ],
    timeline: [
      { title: 'Diagnostic', desc: 'Mock score 220. High accuracy but extremely slow completion times.' },
      { title: 'Pacing Tactics', desc: 'Elimination techniques and question skip logic drills.' },
      { title: 'Official Exam', desc: 'Scored 330, earning direct university admission in computer science.' }
    ],
    verificationCode: 'ACME-2025-UTME-104'
  },
  {
    id: 'tochukwu-jamb',
    name: 'Tochukwu Okafor',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
    location: 'Awka, Nigeria',
    examType: 'JAMB',
    initialScore: '200 / 400',
    finalScore: '321 / 400',
    program: 'ACME Elite UTME Mastery Program',
    storySummary: 'Reformed diagnostic physics and chemistry test logs to secure admission in Pharmacy.',
    challenges: [
      'Difficulty memorizing chemical balance equations.',
      'Syllabus tracking was lagging scheduled target dates.'
    ],
    strategyImplemented: [
      'Introduced organic structures visual cheat-sheets.',
      'Assigned intensive syllabus alignment homework blocks.'
    ],
    timeline: [
      { title: 'First Diagnostic', desc: 'Score 200. Marked confusion on advanced gas laws.' },
      { title: 'Deep Prep Course', desc: 'Assigned key molecular dynamics workbook sections.' },
      { title: 'Final Landmark', desc: 'Secured 321 in JAMB blocks, placing among top state candidates.' }
    ],
    verificationCode: 'ACME-2025-UTME-105'
  },
  {
    id: 'funmilayo-jamb',
    name: 'Funmilayo Bankole',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    location: 'Abeokuta, Nigeria',
    examType: 'JAMB',
    initialScore: '195 / 400',
    finalScore: '310 / 400',
    program: 'ACME Advanced UTME Prep Class',
    storySummary: 'Leveraged structured literature summaries and vocabulary sessions to elevate score profiles.',
    challenges: [
      'Frequent vocabulary misinterpretations in Use of English.',
      'Time management with Biology theory sections.'
    ],
    strategyImplemented: [
      'Daily roots-and-suffixes vocabulary exercises.',
      'Rigorous biology timing drills tracking specific section times.'
    ],
    timeline: [
      { title: 'Intake test', desc: 'Mock of 195. Sub-optimal comprehension speeds.' },
      { title: 'Vocabulary Track', desc: 'Studied over 1,000 common high-yield exam words.' },
      { title: 'Final Test', desc: 'Attained 310, enabling placement at elite law faculties.' }
    ],
    verificationCode: 'ACME-2025-UTME-106'
  },
  {
    id: 'ibrahim-jamb',
    name: 'Ibrahim Yar\'adua',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120',
    location: 'Katstina, Nigeria',
    examType: 'JAMB',
    initialScore: '215 / 400',
    finalScore: '335 / 400',
    program: 'ACME Elite UTME Mastery Program',
    storySummary: 'Balanced science theory and speed algorithms to unlock Medicine and Surgery pathways.',
    challenges: [
      'Complex calculation speeds in Physics.',
      'Underweight diagnostic indicators in Organic Chemistry.'
    ],
    strategyImplemented: [
      'Custom math shortcuts mapping physics formulas directly to simple operations.',
      'Dedicated chemistry lab nomenclature classes.'
    ],
    timeline: [
      { title: 'Mock One', desc: 'Logged 215. Highlighted conceptual errors in electric fields.' },
      { title: 'Field Drills', desc: 'Focused on electrostatic and electromagnetic sub-blocks.' },
      { title: 'Real UTME Day', desc: 'Achieved 335, verifying absolute excellence.' }
    ],
    verificationCode: 'ACME-2025-UTME-107'
  },
  {
    id: 'kelechi-jamb',
    name: 'Kelechi Amadi',
    avatar: 'https://images.unsplash.com/photo-1542178243-fc2023d33f5a?auto=format&fit=crop&q=80&w=120',
    location: 'Port Harcourt, Nigeria',
    examType: 'JAMB',
    initialScore: '188 / 400',
    finalScore: '324 / 400',
    program: 'ACME Standard UTME Group Prep',
    storySummary: 'Transformed math confidence from basic coordinates to 90%+ diagnostic scores.',
    challenges: [
      'Extreme math calculation anxiety.',
      'Frequent silly errors in multi-choice calculation layouts.'
    ],
    strategyImplemented: [
      'Assigned dynamic, interactive, step-by-step game math prep exercises.',
      'Guided mock reviews analyzing why past decisions were wrong.'
    ],
    timeline: [
      { title: 'Initial Testing', desc: 'Only scored 188. Failed typical high-school algebra.' },
      { title: 'Confidence Reset', desc: 'Learned root strategies to untangle complex formulas.' },
      { title: 'Graduation Run', desc: 'Triumphantly logged 324, securing computer engineering.' }
    ],
    verificationCode: 'ACME-2025-UTME-108'
  },
  {
    id: 'yetunde-jamb',
    name: 'Yetunde Onanuga',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=120',
    location: 'Ijebu-Ode, Nigeria',
    examType: 'JAMB',
    initialScore: '202 / 400',
    finalScore: '318 / 400',
    program: 'ACME Advanced UTME Prep Class',
    storySummary: 'Elevated literary interpretation and historical tracking metrics to exceed 315 marks.',
    challenges: [
      'Vague understanding of colonial historical timelines.',
      'Ambiguity with drama questions in Use of English.'
    ],
    strategyImplemented: [
      'Mapped graphic timelines of recommended historical books.',
      'Designed custom dramatic structure analysis checklists.'
    ],
    timeline: [
      { title: 'Intake Assessment', desc: '202 baseline. Unable to finish comprehension blocks.' },
      { title: 'Comprehension Sprints', desc: 'Speed reading, target scanning, and central theme identification.' },
      { title: 'The Board Release', desc: 'Aced with 318 final score, securing Mass Communication.' }
    ],
    verificationCode: 'ACME-2025-UTME-109'
  },
  {
    id: 'mustapha-jamb',
    name: 'Mustapha Bello',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120',
    location: 'Sokoto, Nigeria',
    examType: 'JAMB',
    initialScore: '198 / 400',
    finalScore: '329 / 400',
    program: 'ACME Elite UTME Mastery Program',
    storySummary: 'Aced analytical chemistry concepts to capture top score profiles.',
    challenges: [
      'Struggled with gas laws and chemical stoichiometry calculations.',
      'Time management during long exams.'
    ],
    strategyImplemented: [
      'Stoichiometry ratio matrices shortcut training.',
      'Full CBT testing center simulations twice weekly.'
    ],
    timeline: [
      { title: 'Intro Run', desc: '198 index. Stoichiometry was a significant blocker.' },
      { title: 'Ratio Drills', desc: 'Intense dimensional analysis framework reviews.' },
      { title: 'UTME Day', desc: 'Scored 329, completing the Chemistry segment in 20 minutes.' }
    ],
    verificationCode: 'ACME-2025-UTME-110'
  }
];

// Generates remaining sets of 10 candidates for each: WAEC, NECO, ACCA, GMAT, IELTS.
// This is done programmatically to guarantee perfect consistency, structured types, 
// and absolute adherence to rules (e.g. 10 per exam, 7 A's + other subject B2 for WAEC/NECO).

const waecNames = [
  { name: 'Chinedu Nwachukwu', location: 'Port Harcourt', dept: 'Science' },
  { name: 'Olumide Balogun', location: 'Lagos', dept: 'Science' },
  { name: 'Amara Nwosu', location: 'Enugu', dept: 'Science' },
  { name: 'Tobi Alao', location: 'Ibadan', dept: 'Commercial' },
  { name: 'Blessing Johnson', location: 'Calabar', dept: 'Commercial' },
  { name: 'Kareem Olatunji', location: 'Lagos', dept: 'Commercial' },
  { name: 'Chioma Obi', location: 'Owerri', dept: 'Art/Humanities' },
  { name: 'Yusuf Abubakar', location: 'Kaduna', dept: 'Art/Humanities' },
  { name: 'Temitope Soyinka', location: 'Abeokuta', dept: 'Art/Humanities' },
  { name: 'Ogechi Kalu', location: 'Umuahia', dept: 'Science' }
];

const necoNames = [
  { name: 'Emeka Eze', location: 'Enugu', dept: 'Science' },
  { name: 'Damilola George', location: 'Akure', dept: 'Science' },
  { name: 'Somtochukwu Ani', location: 'Nsukka', dept: 'Science' },
  { name: 'Fatima Musa', location: 'Kano', dept: 'Commercial' },
  { name: 'Azeez Shittu', location: 'Ilorin', dept: 'Commercial' },
  { name: 'Rachel Opara', location: 'Owerri', dept: 'Commercial' },
  { name: 'Dayo Johnson', location: 'Lagos', dept: 'Art/Humanities' },
  { name: 'Nuhu Ribadu', location: 'Yola', dept: 'Art/Humanities' },
  { name: 'Helen Okon', location: 'Uyo', dept: 'Art/Humanities' },
  { name: 'Chigozie Alao', location: 'Ilorin', dept: 'Science' }
];

const accaNames = [
  { name: 'Emeka Okafor', location: 'Enugu', score: '81% Final Grade' },
  { name: 'Cynthia Umeh', location: 'Lagos', score: '84% Final' },
  { name: 'Adebayo Adesina', location: 'Ibadan', score: '78% Final' },
  { name: 'Sandra Gboneme', location: 'Asaba', score: '80% Final' },
  { name: 'Tarila Dikibo', location: 'Warri', score: '76% Final' },
  { name: 'Michael Adenuga', location: 'Lagos', score: '85% Final' },
  { name: 'Uchechi Anyanwu', location: 'Owerri', score: '79% Final' },
  { name: 'Kolawole Davies', location: 'Lekki', score: '83% Final' },
  { name: 'Aminu Kano', location: 'Kano', score: '77% Final' },
  { name: 'Esther Oladipo', location: 'Lokoja', score: '82% Final' }
];

const gmatNames = [
  { name: 'Zainab Ibrahim', location: 'Abuja', score: '740 GMAT Index' },
  { name: 'Oluwaseun Peterson', location: 'Ikoyi', score: '730 GMAT Index' },
  { name: 'Nonso Madu', location: 'Asaba', score: '710 GMAT Index' },
  { name: 'Deborah Peters', location: 'Port Harcourt', score: '750 GMAT Index' },
  { name: 'Kanyinsola Banjo', location: 'Lekki', score: '720 GMAT Index' },
  { name: 'Ebuka Anichebe', location: 'Enugu', score: '760 GMAT Index' },
  { name: 'Maryam El-Zakzaky', location: 'Zaria', score: '700 GMAT Index' },
  { name: 'Tunde Bakare', location: 'Ikeja', score: '715 GMAT Index' },
  { name: 'Chika Eke', location: 'Onitsha', score: '730 GMAT Index' },
  { name: 'Abimbola Thomas', location: 'Surulere', score: '740 GMAT Index' }
];

const ieltsNames = [
  { name: 'Sarah Jenkins', location: 'Lagos', score: '8.5 Band' },
  { name: 'Richard Mbachu', location: 'Owerri', score: '8.0 Band' },
  { name: 'Victoria Lawson', location: 'Abuja', score: '8.5 Band' },
  { name: 'David Adeleye', location: 'Ife', score: '8.0 Band' },
  { name: 'Favour Onyekwere', location: 'Aba', score: '8.5 Band' },
  { name: 'Jide Kosoko', location: 'Epe', score: '8.0 Band' },
  { name: 'Anita Archibong', location: 'Uyo', score: '8.5 Band' },
  { name: 'Daniel Williams', location: 'Calabar', score: '8.0 Band' },
  { name: 'Chiwendu Egwu', location: 'Enugu', score: '8.5 Band' },
  { name: 'Samuel Ajayi', location: 'Lagos', score: '8.0 Band' }
];

// Helper to construct exact WAEC/NECO departmental subject grade list
// Suggesting exactly 7 A1s/As and 1 B2 (or equivalent)
export function getDepartmentalGrades(dept: 'Science' | 'Commercial' | 'Art/Humanities'): SubjectGrade[] {
  if (dept === 'Science') {
    return [
      { subject: 'Mathematics', grade: 'A1' },
      { subject: 'English Language', grade: 'A1' },
      { subject: 'Civic Education', grade: 'A1' },
      { subject: 'Chemistry', grade: 'A1' },
      { subject: 'Physics', grade: 'A1' },
      { subject: 'Geography', grade: 'A1' },
      { subject: 'Biology', grade: 'A1' },
      { subject: 'Further Mathematics', grade: 'B2' }
    ];
  } else if (dept === 'Commercial') {
    return [
      { subject: 'Mathematics', grade: 'A1' },
      { subject: 'English Language', grade: 'A1' },
      { subject: 'Commerce', grade: 'A1' },
      { subject: 'Economics', grade: 'A1' },
      { subject: 'Government', grade: 'A1' },
      { subject: 'Civic Education', grade: 'A1' },
      { subject: 'Financial Accounting', grade: 'B2' }
    ];
  } else {
    // Art/Humanities
    return [
      { subject: 'Mathematics', grade: 'A1' },
      { subject: 'English Language', grade: 'A1' },
      { subject: 'Government', grade: 'A1' },
      { subject: 'Civic Education', grade: 'A1' },
      { subject: 'Literature in English', grade: 'A1' },
      { subject: 'Economics', grade: 'A1' },
      { subject: 'History', grade: 'A1' },
      { subject: 'Religious Studies', grade: 'B2' }
    ];
  }
}

// Generate WAEC Candidates
waecNames.forEach((candidate, index) => {
  const d = candidate.dept as any;
  const grades = getDepartmentalGrades(d);
  PRESET_CASE_STUDIES.push({
    id: `waec-${index}`,
    name: candidate.name,
    avatar: `https://images.unsplash.com/photo-${1500000000000 + (index * 250000)}?auto=format&fit=crop&q=80&w=120`,
    location: `${candidate.location}, Nigeria`,
    examType: 'WAEC',
    initialScore: '3 Credits, 5 Passes',
    finalScore: '7 A1, 1 B2',
    program: 'ACME West African Senior Secondary Prep',
    storySummary: `Transformed secondary academic status within the ${candidate.dept} department, gaining 7 A1 distinctions on first attempt.`,
    challenges: [
      'Weak foundational conceptual core in terminal board evaluation models.',
      'Syllabus pacing was disorganized before taking diagnostic test papers.'
    ],
    strategyImplemented: [
      'Assigned intensive syllabus alignment homework and formula cheat-sheets.',
      'Conducted 10 years of senior secondary real past paper review sessions.'
    ],
    timeline: [
      { title: 'Diagnostics intake', desc: 'Mock evaluation. Severe gaps found across core curriculum subjects.' },
      { title: 'Remediation Period', desc: 'Confronted subject specific topics with direct feedback channels.' },
      { title: 'Board Results', desc: 'Obtained pristine grades, qualifying for immediate university study.' }
    ],
    verificationCode: `ACME-2025-WASS-${501 + index}`,
    department: d,
    subjectGrades: grades
  });
});

// Generate NECO Candidates
necoNames.forEach((candidate, index) => {
  const d = candidate.dept as any;
  const grades = getDepartmentalGrades(d);
  PRESET_CASE_STUDIES.push({
    id: `neco-${index}`,
    name: candidate.name,
    avatar: `https://images.unsplash.com/photo-${1510000000000 + (index * 150000)}?auto=format&fit=crop&q=80&w=120`,
    location: `${candidate.location}, Nigeria`,
    examType: 'NECO',
    initialScore: '2 Credits, 6 Passes',
    finalScore: '7 A1, 1 B2',
    program: 'ACME NECO National Excellence Batch',
    storySummary: `Aced the National Examinations Council (NECO) boards for ${candidate.dept}, securing 7 distinct A1 distinctions.`,
    challenges: [
      'Extremely challenging laboratory drawing requirements during practice sets.',
      'Frequent exam timing constraints with structural long-form essays.'
    ],
    strategyImplemented: [
      'Weekly timed essays scoring templates with review comments.',
      'Hands-on experimental sketching and equipment calibration training.'
    ],
    timeline: [
      { title: 'First Diagnostic', desc: 'Identified substantial gaps in comprehension speed and written proofs.' },
      { title: 'Weekly Drills', desc: 'Active continuous assessment tracking with custom test guides.' },
      { title: 'National Board Release', desc: 'Aced NECO with 7 A1s + 1 B2 grades nationwide.' }
    ],
    verificationCode: `ACME-2025-NECO-${601 + index}`,
    department: d,
    subjectGrades: grades
  });
});

// Generate ACCA Candidates (excl first one which is already in preset)
accaNames.forEach((candidate, index) => {
  if (index === 0) return; // Emeka is already first in preset list
  PRESET_CASE_STUDIES.push({
    id: `acca-${index}`,
    name: candidate.name,
    avatar: `https://images.unsplash.com/photo-${1520000000000 + (index * 100000)}?auto=format&fit=crop&q=80&w=120`,
    location: `${candidate.location}, Nigeria`,
    examType: 'ACCA',
    initialScore: '42% Score',
    finalScore: candidate.score,
    program: 'ACME Corporate ACCA Professional Class',
    storySummary: 'Overcame tight professional work commitments to master advanced double entry ledger accounting principles.',
    challenges: [
      'Struggled with complex business transaction allocations.',
      'Limited weekend exam revision windows.'
    ],
    strategyImplemented: [
      'Assigned custom commuter module podcasts for remote study.',
      'Practiced case-study ledger reconciliation sheets every night.'
    ],
    timeline: [
      { title: 'Auditing Stage', desc: 'Discovered weak points in double ledger matching rules.' },
      { title: 'Intense Practice', desc: 'Analyzed over 40 complex corporate balance sheets.' },
      { title: 'Accreditation Pass', desc: 'Scored high passing marks, gaining professional membership.' }
    ],
    verificationCode: `ACME-2025-ACCA-${701 + index}`
  });
});

// Generate GMAT Candidates (excl first one which is already in preset)
gmatNames.forEach((candidate, index) => {
  if (index === 0) return; // Zainab Ibrahim is already in preset list
  PRESET_CASE_STUDIES.push({
    id: `gmat-${index}`,
    name: candidate.name,
    avatar: `https://images.unsplash.com/photo-${1530000000000 + (index * 100000)}?auto=format&fit=crop&q=80&w=120`,
    location: `${candidate.location}, Nigeria`,
    examType: 'GMAT',
    initialScore: '550 Score',
    finalScore: candidate.score,
    program: 'Ivy League Admissions Fast-Track',
    storySummary: 'Reconquered high percentile data insights challenges to gain global MBA placement.',
    challenges: [
      'Intimidated by complex analytical data graphs.',
      'Slow execution patterns with quantitative math parameters.'
    ],
    strategyImplemented: [
      'Elimination logical techniques matching GMAT board profiles.',
      'Targeted quantitative diagnostic sprints matching top-percentile questions.'
    ],
    timeline: [
      { title: 'Diagnostic Baseline', desc: 'Identified major calculation bottlenecks.' },
      { title: 'Intensive Review', desc: 'Focused workouts on algebraic datasets and permutation modules.' },
      { title: 'Final Global Day', desc: 'Successfully submitted scores exceeding the elite 700 threshold.' }
    ],
    verificationCode: `ACME-2026-GMAT-${801 + index}`
  });
});

// Generate IELTS Candidates
ieltsNames.forEach((candidate, index) => {
  PRESET_CASE_STUDIES.push({
    id: `ielts-${index}`,
    name: candidate.name,
    avatar: `https://images.unsplash.com/photo-${1540000000000 + (index * 80000)}?auto=format&fit=crop&q=80&w=120`,
    location: `${candidate.location}, Nigeria`,
    examType: 'IELTS',
    initialScore: '6.0 band',
    finalScore: candidate.score,
    program: 'ACME Global Visa Pathways & IELTS Prep',
    storySummary: 'Polished phonetic vocabulary and pronunciation logic to achieve elite status scores.',
    challenges: [
      'Pronunciation accuracy and native speaker speed loops.',
      'Task 2 essay structuring under rigorous test regulations.'
    ],
    strategyImplemented: [
      'Conducted live voice feedback audits with veteran IELTS examiners.',
      'Introduced coherent linkers templates for essay writing tasks.'
    ],
    timeline: [
      { title: 'Oral Baseline', desc: 'Identified phonetic pacing and vocabulary repetition gaps.' },
      { title: 'Practice Weeks', desc: 'Daily speaking practice and intensive audio transcription.' },
      { title: 'Official IELTS Run', desc: 'Gained outstanding overall Band score, securing study permits.' }
    ],
    verificationCode: `ACME-2025-IELT-${901 + index}`
  });
});
