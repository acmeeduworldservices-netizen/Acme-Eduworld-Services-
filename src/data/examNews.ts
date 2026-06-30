export interface NewsItem {
  id: string;
  source: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: 'Registration' | 'Results' | 'Policy' | 'General';
  views: number;
  isUpcoming: boolean;
}

export const EXAM_BODIES = [
  'WAEC',
  'NECO',
  'CAMBRIDGE',
  'UTME',
  'GMAT',
  'GRE',
  'ICAN',
  'ACCA',
  'CITN',
  'ACT',
  'SAT'
];

export const MOCK_NEWS_DATA: NewsItem[] = [
  {
    id: "news-001",
    source: "WAEC",
    title: "WAEC Announces 2026 May/June Examination Timetable",
    excerpt: "The West African Examinations Council has officially released the timetable for the 2026 school marking scheme. Candidates are advised to download the official PDF from the portal.",
    date: "2026-06-15",
    readTime: "3 min read",
    category: "General",
    views: 1250,
    isUpcoming: true
  },
  {
    id: "news-002",
    source: "UTME",
    title: "JAMB Extends UTME Registration Deadline by Two Weeks",
    excerpt: "Due to technical glitches experienced in various CBT centers nationwide, the Joint Admissions and Matriculation Board has extended the registration deadline for the 2026 UTME.",
    date: "2026-06-14",
    readTime: "2 min read",
    category: "Registration",
    views: 3400,
    isUpcoming: true
  },
  {
    id: "news-003",
    source: "CAMBRIDGE",
    title: "Cambridge Assessment International Education Updates A-Level Syllabuses",
    excerpt: "Key changes have been introduced to the A-Level Sciences and Humanities syllabuses for the upcoming 2027 examination series. Teachers and students are encouraged to review the updated subject content.",
    date: "2026-06-12",
    readTime: "4 min read",
    category: "Policy",
    views: 890,
    isUpcoming: false
  },
  {
    id: "news-004",
    source: "SAT",
    title: "Digital SAT: New Practice Tests Available on Bluebook App",
    excerpt: "The College Board has released four new full-length adaptive practice tests for the Digital SAT suite to help students prepare for the August 2026 testing window.",
    date: "2026-06-10",
    readTime: "3 min read",
    category: "General",
    views: 2100,
    isUpcoming: true
  },
  {
    id: "news-005",
    source: "NECO",
    title: "Release of 2026 Internal Examination Results",
    excerpt: "The National Examinations Council has announced that the 2026 SSCE Internal results will be released early next month following the successful completion of the marking exercise.",
    date: "2026-06-08",
    readTime: "2 min read",
    category: "Results",
    views: 5600,
    isUpcoming: false
  },
  {
    id: "news-006",
    source: "GMAT",
    title: "GMAT Focus Edition: Clarification on Score Percentiles",
    excerpt: "The Graduate Management Admission Council (GMAC) provides a detailed breakdown of the new score percentiles and concordance tables for the GMAT Focus Edition.",
    date: "2026-06-05",
    readTime: "5 min read",
    category: "Policy",
    views: 1100,
    isUpcoming: false
  },
  {
    id: "news-007",
    source: "ICAN",
    title: "November 2026 Diet Professional Examinations Registration Opens",
    excerpt: "The Institute of Chartered Accountants of Nigeria (ICAN) has commenced registration for its November 2026 diet professional examinations across all centers.",
    date: "2026-06-01",
    readTime: "2 min read",
    category: "Registration",
    views: 2900,
    isUpcoming: true
  },
  {
    id: "news-008",
    source: "ACCA",
    title: "Important Updates to Strategic Professional Level Exams",
    excerpt: "ACCA has announced updates to the syllabus and examination format for the Strategic Professional level papers, enhancing the focus on digital skills and employability.",
    date: "2026-05-28",
    readTime: "4 min read",
    category: "Policy",
    views: 1540,
    isUpcoming: false
  },
  {
    id: "news-009",
    source: "GRE",
    title: "Shorter GRE General Test Now the Standard",
    excerpt: "Educational Testing Service (ETS) affirms the shorter GRE General Test as the permanent standard, reducing testing time by half without compromising validity or reliability.",
    date: "2026-05-25",
    readTime: "3 min read",
    category: "Policy",
    views: 3100,
    isUpcoming: false
  },
  {
    id: "news-010",
    source: "CITN",
    title: "Tax Professional Examinations: October 2026 Requirements",
    excerpt: "The Chartered Institute of Taxation of Nigeria (CITN) updates study materials and prerequisites for the upcoming October 2026 professional examination diets.",
    date: "2026-05-20",
    readTime: "3 min read",
    category: "General",
    views: 750,
    isUpcoming: true
  },
  {
    id: "news-011",
    source: "ACT",
    title: "New Flexible Testing Options for ACT Candidates",
    excerpt: "ACT Inc. introduces new flexible scheduling options for test takers, including remote proctoring beta tests in select international regions for 2026.",
    date: "2026-05-18",
    readTime: "4 min read",
    category: "Registration",
    views: 1340,
    isUpcoming: false
  }
];
