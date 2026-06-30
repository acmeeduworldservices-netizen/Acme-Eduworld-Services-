/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BusinessDivision {
  id: string;
  name: string;
  iconName: string; // Lucide icon lookup
  tagline: string;
  description: string;
  services: string[];
  colorTheme: string; // CSS color classes for background/border/text
  expandedDesc: string; // Deep corporate mandate
  targetAudience: string;
  category: 'Educational' | 'Professional' | 'Research' | 'Consultancy';
}

export interface FlagshipProgram {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  targetAudience: string;
  curriculumMajorPillars: string[];
  keyBenefits: string[];
  impactMetric: {
    value: string;
    label: string;
  };
  iconName: string;
  groupSize?: string;
  careerGoal?: string;
  difficulty?: string;
  timeCommitment?: string;
}

export interface ExecutiveLeader {
  id: string;
  title: string; // MD/CEO, Academic Director, etc.
  name: string;
  responsibilities: string[];
  mandate: string;
  department: string;
  avatar?: string;
  credentials?: string;
}

export interface RoadmapNode {
  yearRange: string;
  title: string;
  phase: string;
  focus: string;
  description: string;
  milestones: string[];
}

export interface TaglineStatement {
  text: string;
  subtext: string;
}

export interface AcademicInquiry {
  id: string;
  clientType: 'student' | 'educator' | 'institution' | 'corporation';
  clientName: string;
  email: string;
  phone: string;
  preferredDivisionId: string;
  programChoiceId?: string;
  message: string;
  dateSubmitted: string;
  isCustomProposal?: boolean;
}
