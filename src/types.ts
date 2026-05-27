/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string; // Registration Number, e.g., N0264567X
  name: string;
  email: string;
  department: string;
  entryYear: number;
  avatarUrl?: string;
}

export interface Course {
  code: string; // e.g., SCS1101
  title: string;
  department: string;
  credits: number;
}

export interface StudentMark {
  studentId: string;
  courseCode: string;
  mark: number | null; // scale of 0-100 or null if not yet graded
  comment: string;
  lastUpdated: string; // ISO date string
  updatedBy: string; // Lecturer name
}

export interface Registration {
  id: string; // studentId_courseCode
  studentId: string;
  courseCode: string;
  semester: string; // e.g., "Semester 1 - 2026/2027"
}

export interface Announcement {
  id: string;
  title: string;
  category: 'academic' | 'general' | 'admission' | 'sports';
  date: string;
  summary: string;
  content: string;
}
