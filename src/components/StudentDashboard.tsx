/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Student, Course, StudentMark, Registration } from '../types';
import { getNustGrade, calculateAcademicProgression, getFacultyByDepartment, FACULTY_DEPARTMENTS } from '../data/mockData';
import { 
  Award, BookOpen, AlertCircle, FileText, CheckCircle2, RefreshCw, 
  MapPin, Printer, ShieldCheck, Mail, User, Bookmark, Calendar,
  HelpCircle, ChevronRight, GraduationCap, Info, Edit3
} from 'lucide-react';

interface StudentDashboardProps {
  student: Student;
  courses: Course[];
  registrations: Registration[];
  marks: StudentMark[];
  onRefresh: () => void;
  onAddRegistration: (studentId: string, courseCode: string) => void;
  onDeleteRegistration: (registrationId: string) => void;
  onUpdateStudent: (studentId: string, department: string) => void;
  onBulkRegister?: (studentId: string, courseCodes: string[], semester?: string) => void;
}

export default function StudentDashboard({ 
  student, 
  courses, 
  registrations, 
  marks, 
  onRefresh,
  onAddRegistration,
  onDeleteRegistration,
  onUpdateStudent,
  onBulkRegister
}: StudentDashboardProps) {
  const [activeTab, setActiveTab ] = useState<'dashboard' | 'registration' | 'results' | 'transcript' | 'profile'>('dashboard');
  const [showTranscriptModal, setShowTranscriptModal] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<string>(getFacultyByDepartment(student.department));
  const [selectedDept, setSelectedDept] = useState<string>(student.department);
  const [tempFaculty, setTempFaculty] = useState<string>(getFacultyByDepartment(student.department));
  const [tempDept, setTempDept] = useState<string>(student.department);
  const [regFilterSearch, setRegFilterSearch] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  // Sync state when student prop changes
  React.useEffect(() => {
    setSelectedFaculty(getFacultyByDepartment(student.department));
    setSelectedDept(student.department);
    setTempFaculty(getFacultyByDepartment(student.department));
    setTempDept(student.department);
  }, [student]);

  // Find courses registered to this student
  const myRegistrations = registrations.filter(r => r.studentId === student.id);
  
  // Create unified data structure with dynamic correction patch for cross-department entries
  const myGrades = myRegistrations.map(reg => {
    let course = courses.find(c => c.code === reg.courseCode);
    
    // Safety fallback: if student is assigned to Software/Electronics but old registrations are still SCS1***
    if (!course && reg.courseCode.startsWith('SCS')) {
      if (student.department === 'Department of Software Engineering') {
        const correspondingCode = reg.courseCode.replace('SCS', 'SEN');
        course = courses.find(c => c.code === correspondingCode);
      } else if (student.department === 'Department of Electronic Engineering') {
        const correspondingCode = reg.courseCode.replace('SCS', 'TEE');
        course = courses.find(c => c.code === correspondingCode);
      }
    }
    
    // Additional general course naming patch
    let displayTitle = course ? course.title : 'Research Module Elective';
    if (!course) {
      if (reg.courseCode.startsWith('STE')) {
        displayTitle = 'Professional Ethics and Technical Philosophy';
      } else if (reg.courseCode.startsWith('SMA')) {
        displayTitle = 'Mathematical Analytical Foundations & Calculus';
      }
    }

    const markRecord = marks.find(m => m.studentId === student.id && m.courseCode === reg.courseCode);
    return {
      courseCode: reg.courseCode,
      courseTitle: displayTitle,
      credits: course ? course.credits : 12,
      mark: markRecord ? markRecord.mark : null,
      comment: markRecord ? markRecord.comment : '',
      lastUpdated: markRecord ? markRecord.lastUpdated : null,
      updatedBy: markRecord ? markRecord.updatedBy : 'Registry Office'
    };
  });

  // Calculate metrics
  const gradedCourses = myGrades.filter(g => g.mark !== null);
  const totalCredits = myGrades.reduce((sum, g) => sum + g.credits, 0);
  
  const earnedCredits = myGrades
    .filter(g => g.mark !== null && g.mark >= 50)
    .reduce((sum, g) => sum + g.credits, 0);

  const averageMark = gradedCourses.length > 0 
    ? Math.round(gradedCourses.reduce((sum, g) => sum + (g.mark || 0), 0) / gradedCourses.length)
    : null;

  // Compute NUST Academic Board Progression Standing
  const registeredCourseCodes = myRegistrations.map(r => r.courseCode);
  const academicProgression = calculateAcademicProgression(student.id, marks, registeredCourseCodes);

  const getCumulativeDivision = (avg: number | null) => {
    if (avg === null) return 'No Graded Courses';
    if (avg >= 75) return 'First Division (1)';
    if (avg >= 65) return 'Upper Second (2.1)';
    if (avg >= 55) return 'Lower Second (2.2)';
    if (avg >= 50) return 'Pass (3)';
    return 'Fail / Unsatisfactory';
  };

  const getDivisionColor = (avg: number | null) => {
    if (avg === null) return 'text-amber-600 bg-amber-50';
    if (avg >= 75) return 'text-emerald-700 bg-emerald-50';
    if (avg >= 65) return 'text-blue-700 bg-blue-50';
    if (avg >= 55) return 'text-indigo-700 bg-indigo-50';
    if (avg >= 50) return 'text-[#001f3f] bg-amber-50';
    return 'text-red-700 bg-red-50';
  };

  const handlePrint = () => {
    window.print();
  };

  const [activePart, setActivePart] = useState<string>('Part 1:1');
  const [selectedSemester, setSelectedSemester] = useState<string>('Semester 1 - 2025/2026');

  // Helper parser for courses to extract Part and Semester
  const getCoursePartAndSemester = (code: string) => {
    const digits = code.replace(/[^0-9]/g, '');
    if (digits.length >= 2) {
      return {
        part: digits[0],      // e.g. '1', '2', '4'
        semester: digits[1],  // e.g. '1', '2'
      };
    }
    return { part: '1', semester: '1' };
  };

  const getActiveYearAndSemesterDigits = (partStr: string) => {
    // E.g. "Part 1:1" -> { year: "1", sem: "1" }
    // E.g. "Part 2:1" -> { year: "2", sem: "1" }
    const year = partStr.includes('Part 1') ? '1' : partStr.includes('Part 2') ? '2' : '4';
    const sem = partStr.includes(':1') ? '1' : '2';
    return { year, sem };
  };

  const { year: activeYearDigit, sem: activeSemDigit } = getActiveYearAndSemesterDigits(activePart);

  // Filter available modules based on the student's program and active part/semester
  const deptAllCourses = courses.filter(course => course.department === student.department);

  const currentDeptCourses = deptAllCourses.filter(course => {
    const { part, semester } = getCoursePartAndSemester(course.code);
    return part === activeYearDigit && semester === activeSemDigit;
  });

  const currentDeptCourseCodes = currentDeptCourses.map(c => c.code);

  const registeredOfCurrentSemester = currentDeptCourses.filter(c => 
    myRegistrations.some(r => r.courseCode === c.code)
  );
  const isFullyRegisteredForSemester = registeredOfCurrentSemester.length === currentDeptCourses.length && currentDeptCourses.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="student-portal-desk">
      
      {/* HEADER STATEMENT BUTTONS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-black text-[#001f3f] font-sans uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#FFC72C] rounded-full inline-block"></span>
            NUST Student Desktop Portal
          </h2>
          <p className="text-xs text-slate-500 font-medium">Official Registry, Examinations & Student Self-Service Hub</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={onRefresh}
            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold py-1.5 px-3 rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-900" />
            <span>Refetch Grades</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('transcript')}
            className="bg-blue-900 hover:bg-blue-950 text-white font-bold py-1.5 px-3 rounded-lg text-xs flex items-center gap-1.5 transition shadow-sm cursor-pointer border border-[#FFC72C]/30"
          >
            <FileText className="w-3.5 h-3.5 text-[#FFC72C]" />
            <span>Official Academic Slip</span>
          </button>
        </div>
      </div>

      {/* PORTAL GRID SHELL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT SIDEBAR: STUDENT META + NAV TABS + LEDGERS */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* 1. PORTAL ID BADGE */}
          <div className="bg-[#001f3f] text-white rounded-2xl shadow-md border-b-4 border-[#FFC72C] p-5 flex flex-col items-center text-center relative overflow-hidden">
            {/* Seal background logo shadow */}
            <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-32 h-32 opacity-[0.03] pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 22 10 H 98 V 70 C 98 92 84 107 60 114 C 36 107 22 92 22 70 Z" fill="#FFC72C" />
              </svg>
            </div>

            {/* Photo Avatar */}
            <div className="relative mb-3 z-10">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border-2 border-[#FFC72C]/80 shadow-md">
                <User className="w-9 h-9 text-[#FFC72C]" />
              </div>
              <span className="absolute bottom-0 right-0 bg-emerald-500 w-3.5 h-3.5 rounded-full border border-[#001f3f]" title="Active">
                <span className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75"></span>
              </span>
            </div>

            <div className="relative z-10 w-full">
              <h3 className="text-xs font-black text-slate-300 tracking-wider font-mono bg-white/5 py-1 px-2 rounded-md inline-block border border-white/10">{student.id}</h3>
              <h4 className="font-extrabold text-base text-white leading-snug mt-2.5 tracking-tight">{student.name}</h4>
              <p className="text-[10px] text-slate-300 font-medium uppercase tracking-wider mt-1.5 max-w-full truncate" title={student.department}>
                {student.department.replace('Department of ', '')}
              </p>
              <div className="mt-3.5 inline-flex items-center gap-1 bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
                <span>Normal Discharge</span>
              </div>
            </div>
          </div>

          {/* 2. OFFICIAL SIDEBAR NAV LIST */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2.5 block mb-2 font-mono">
              Portal Services Menu
            </span>
            {[
              { id: 'dashboard', label: 'Portal Desktop', icon: GraduationCap, sub: 'Senate Decisions & Checklists' },
              { id: 'results', label: 'My Course Results', icon: Award, sub: 'Scoresheets & Comments' },
              { id: 'registration', label: 'Registration Desk', icon: Bookmark, sub: 'Bulk Module Load Enrollments' },
              { id: 'transcript', label: 'Verified Results Slip', icon: ShieldCheck, sub: 'Official Interim Academic Slips' },
              { id: 'profile', label: 'Change Program Major', icon: Edit3, sub: 'Shift Active Faculty/Dept' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition cursor-pointer ${
                    isActive 
                      ? 'bg-blue-900 text-white font-extrabold shadow-sm relative overflow-hidden' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                  }`}
                  id={`portal-sidebar-tab-${tab.id}`}
                >
                  <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-[#FFC72C]' : 'text-slate-400'}`} />
                  <div>
                    <p className={`text-xs font-extrabold leading-none ${isActive ? 'text-white' : 'text-slate-800'}`}>
                      {tab.label}
                    </p>
                    <p className={`text-[9px] font-medium mt-1 leading-none ${isActive ? 'text-gray-300/90' : 'text-slate-400'}`}>{tab.sub}</p>
                  </div>
                  {isActive && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#FFC72C]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* 3. VERIFIED FINANCIALS CLEARANCE LEDGER (Zimbabwe Portal signature vibe) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
              Fees Clearance Statement
            </span>
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-center space-y-1">
              <span className="text-[9px] font-extrabold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-2.5 py-0.5 rounded-md inline-block border border-emerald-200">
                Exam Admittance Cleared
              </span>
              <p className="text-2xl font-black text-slate-900 pt-2 leading-none">$0.00</p>
              <p className="text-[9px] text-slate-500 font-bold">Outstanding Semester Balance</p>
            </div>
            
            <div className="space-y-1.5 text-[10px] font-sans border-t border-slate-100 pt-3">
              <div className="flex justify-between text-slate-500">
                <span>Tuition Currency:</span>
                <span className="font-bold text-slate-700">USD Equivalent / ZiG</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Semester Invoice:</span>
                <span className="font-bold text-slate-700">$1,275.00</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Total Amount Paid:</span>
                <span className="font-bold text-slate-800">$1,275.00</span>
              </div>
            </div>
          </div>

          {/* 4. ICT HELP & SUPPORT DESK BANNER */}
          <div className="bg-[#FFC72C]/10 border border-[#FFC72C]/40 rounded-2xl p-4 text-xs">
            <h5 className="font-extrabold text-[#001f3f] uppercase flex items-center gap-1">
              <HelpCircle className="w-4 h-4 text-blue-900" />
              Portal ICT Service Desk
            </h5>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              Facing module registration or exam grading sync errors? Reach out to the NUST Registrar Office.
            </p>
            <p className="text-[11px] text-[#001f3f] font-mono font-bold mt-2">
              ☎ +263 292 282842 ext. 104
            </p>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
              ✉ support.portal@nust.ac.zw
            </p>
          </div>

        </div>

        {/* RIGHT WORKSPACE DISPLAY SHEETS (9 cols) */}
        <div className="lg:col-span-9 space-y-6">

          {/* PORTAL WORKING STAGE CONTAINER HEAD */}
          <div className="bg-gradient-to-r from-blue-950 to-blue-900 text-white rounded-2xl shadow-sm p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden border-b-4 border-[#FFC72C]">
            <div className="relative z-10 space-y-1">
              <p className="text-[9px] uppercase tracking-widest font-bold text-[#FFC72C] leading-none">
                National University of Science & Technology
              </p>
              <h3 className="text-base font-black tracking-tight uppercase leading-none font-sans">
                {activeTab === 'dashboard' && 'Welcome to Student Desktop Dashboard'}
                {activeTab === 'results' && 'My Active Academic Grades Record'}
                {activeTab === 'registration' && 'Undergraduate Module Enrollment Desk'}
                {activeTab === 'transcript' && 'Interim Results Notification Slip'}
                {activeTab === 'profile' && 'Major Programme Switch Board'}
              </h3>
              <p className="text-[11px] text-slate-200 mt-1.5 italic font-light">
                {activeTab === 'dashboard' && 'Welcome back! Review your active senate decisions, progress status codes and cleared credits.'}
                {activeTab === 'results' && 'Secure digital lookup for module marks, validation updates and feedback comments.'}
                {activeTab === 'registration' && 'Semester course catalogs. Submit your courses using bulk express registers.'}
                {activeTab === 'transcript' && 'Print and sign verification of your exam board results.'}
                {activeTab === 'profile' && 'Administrative registrar tool of shifting your assigned major domains.'}
              </p>
            </div>
            
            <div className="flex font-mono text-[10px] bg-white/10 px-2.5 py-1 rounded border border-white/15 gap-4 relative z-10 self-stretch sm:self-auto justify-between text-slate-200 shrink-0">
              <span className="font-bold">Session: Active</span>
              <span className="text-[#FFC72C] font-extrabold uppercase">{activePart}</span>
              <span className="text-slate-300">Year: {student.entryYear}/2026</span>
            </div>
            <div className="absolute right-0 bottom-0 opacity-[0.03] w-24 h-24 translate-x-3 translate-y-3 pointer-events-none">
              <Award className="w-full h-full text-white" />
            </div>
          </div>

      {/* TAB CONTENT: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* CORE STATS WIDGETS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Registered Credits</span>
                <p className="text-2xl font-black text-slate-900 mt-1">{totalCredits} Credits</p>
                <p className="text-[10px] text-slate-500 mt-1">Recommended load per semester</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-full text-blue-900">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Passed & Cleared</span>
                <p className="text-2xl font-black text-emerald-600 mt-1">{earnedCredits} Credits</p>
                <p className="text-[10px] text-slate-500 mt-1">Modules with marks ≥ 50%</p>
              </div>
              <div className="bg-emerald-50 p-3 rounded-full text-emerald-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Outstanding Results</span>
                <p className="text-2xl font-black text-amber-600 mt-1">
                  {myGrades.filter(g => g.mark === null).length} Module(s)
                </p>
                <p className="text-[10px] text-slate-500 mt-1">Awaiting marks validation</p>
              </div>
              <div className="bg-amber-50 p-3 rounded-full text-amber-600">
                <AlertCircle className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* NUST ACADEMIC BOARD PROGRESSION STANDING DIRECTIVES */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#001f3f] text-[#FFC72C] px-6 py-4 flex items-center justify-between border-b-2 border-[#FFC72C]">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <h4 className="font-extrabold text-[#FFC72C] text-sm uppercase tracking-wider font-mono">
                  NUST Senate Academic Standing & Board Decisions
                </h4>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-[#FFC72C]/80 font-bold uppercase hidden sm:inline">
                REGS: ORDINANCE 30 MODULE-SCHEME
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
              
              {/* Directive Board Statement */}
              <div className="lg:col-span-5 p-6 bg-slate-50/50 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-400 block">
                    Current Standing
                  </span>
                  
                  <div className="space-y-1">
                    <span className={`inline-flex items-center text-xs font-extrabold px-3 py-1 rounded-full uppercase ${academicProgression.badgeBg} shadow-sm`}>
                      {academicProgression.badgeText}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#001f3f] pt-1">
                      {academicProgression.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-serif bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs">
                    {academicProgression.explanation}
                  </p>
                </div>

                {/* Micro counters */}
                <div className="grid grid-cols-4 gap-2 text-center pt-4 border-t border-slate-200/50 mt-4 font-mono">
                  <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                    <span className="block text-xs font-black text-emerald-700">{academicProgression.passedCount}</span>
                    <span className="text-[9px] text-emerald-600 font-sans block mt-0.5">Passed</span>
                  </div>
                  <div className="bg-[#FFC72C]/10 p-2 rounded-lg border border-[#FFC72C]/20 text-[#001f3f]">
                    <span className="block text-xs font-black">{academicProgression.carryCount}</span>
                    <span className="text-[9px] font-sans block mt-0.5 text-slate-600">Carries</span>
                  </div>
                  <div className="bg-red-50 p-2 rounded-lg border border-red-100">
                    <span className="block text-xs font-black text-red-700">{academicProgression.failedCount}</span>
                    <span className="text-[9px] text-red-600 font-sans block mt-0.5">Failed</span>
                  </div>
                  <div className="bg-amber-50 p-2 rounded-lg border border-amber-100">
                    <span className="block text-xs font-black text-amber-700">{academicProgression.pendingCount}</span>
                    <span className="text-[9px] text-amber-600 font-sans block mt-0.5">Pending</span>
                  </div>
                </div>
              </div>

              {/* Senate Rule Breakdown Timeline */}
              <div className="lg:col-span-7 p-6 space-y-4">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-400 block mb-2">
                  University Regulation Checklist (12 Core Modules / Yr)
                </span>

                <div className="space-y-3">
                  {/* Rule 1 */}
                  <div className={`p-3 rounded-xl border transition-all ${
                    academicProgression.code === 'PROCEED' || academicProgression.code === 'PROCEED_WITH_CARRIES' 
                      ? 'bg-emerald-50/70 border-emerald-200 shadow-xs ring-1 ring-emerald-100' 
                      : 'bg-white border-slate-200 opacity-60'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 text-[10px] font-mono font-bold ${
                        academicProgression.code === 'PROCEED' || academicProgression.code === 'PROCEED_WITH_CARRIES'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        1
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-[11px] font-extrabold text-slate-900 uppercase">
                            Proceed to Next Level
                          </h5>
                          <span className="text-[9px] uppercase font-bold text-slate-400">Pass Group Standard</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          Must pass **9 of 12** total annual courses (allowing up to **3 carried** courses forward).
                        </p>
                        {(academicProgression.code === 'PROCEED' || academicProgression.code === 'PROCEED_WITH_CARRIES') && (
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-emerald-700 px-1.5 py-0.5 rounded bg-emerald-100/60 mt-1.5 uppercase">
                            ✓ ACTIVE DECISION: PROCEEDING APPROVED
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Rule 2 */}
                  <div className={`p-3 rounded-xl border transition-all ${
                    academicProgression.code === 'REPEAT_YEAR' 
                      ? 'bg-orange-50 border-orange-200 shadow-xs ring-1 ring-orange-100' 
                      : 'bg-white border-slate-100 opacity-60'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 text-[10px] font-mono font-bold ${
                        academicProgression.code === 'REPEAT_YEAR'
                          ? 'bg-orange-600 text-white animate-pulse'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        2
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-[11px] font-extrabold text-slate-900 uppercase">
                            Repeat Current Academic Year
                          </h5>
                          <span className="text-[9px] uppercase font-bold text-slate-400">Rule limit exceeded</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          If student fails more than 3 courses (carries **4 or 5** courses), they must **repeat the study year**.
                        </p>
                        {academicProgression.code === 'REPEAT_YEAR' && (
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-orange-700 px-1.5 py-0.5 bg-orange-100 mt-1.5 uppercase">
                            ⚠️ ACTIVE DECISION: CURRENT LEVEL REPEAT REQUIRED
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Rule 3 */}
                  <div className={`p-3 rounded-xl border transition-all ${
                    academicProgression.code === 'CHANGE_PROGRAM' 
                      ? 'bg-red-50 border-red-200 shadow-xs ring-1 ring-red-100' 
                      : 'bg-white border-slate-100 opacity-60'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 text-[10px] font-mono font-bold ${
                        academicProgression.code === 'CHANGE_PROGRAM'
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        3
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-[11px] font-extrabold text-slate-900 uppercase">
                            Change Programme of Study
                          </h5>
                          <span className="text-[9px] uppercase font-bold text-slate-400">Low credits redirection</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          If student passes **fewer than 6** courses (carrying/failing 7 to 9), they have to **change programme**.
                        </p>
                        {academicProgression.code === 'CHANGE_PROGRAM' && (
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-red-700 px-2 py-0.5 bg-red-100 mt-1.5 uppercase">
                            ⚠️ ACTIVE DECISION: PROGRAMME REDIRECTION DIRECTIVE
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Rule 4 */}
                  <div className={`p-3 rounded-xl border transition-all ${
                    academicProgression.code === 'SUSPENDED_2_YEARS' 
                      ? 'bg-stone-100 border-stone-300 shadow-xs' 
                      : 'bg-white border-slate-100 opacity-60'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 text-[10px] font-mono font-bold ${
                        academicProgression.code === 'SUSPENDED_2_YEARS'
                          ? 'bg-stone-800 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        4
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-[11px] font-extrabold text-slate-900 uppercase">
                            2-Year Mandatory Withdrawal
                          </h5>
                          <span className="text-[9px] uppercase font-bold text-slate-400">Extended Suspension</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          Failing to pass at least **3 courses** (Passed 0, 1, or 2) leads to a **2-year withdrawal** before re-enrollment is permitted.
                        </p>
                        {academicProgression.code === 'SUSPENDED_2_YEARS' && (
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-stone-100 px-2 py-0.5 bg-stone-900 mt-1.5 uppercase">
                            ⬤ ACTIVE DECISION: MANDATORY 2-YEAR WITHDRAWAL
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: RESULTS OUTLINES */}
      {activeTab === 'results' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* RESULTS GRID TABLE */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 uppercase">Registered Module Record register</h4>
                <p className="text-[11px] text-slate-500">Official scorecard breakdown and corresponding supervisor evaluations.</p>
              </div>
              <span className="text-[10px] font-bold bg-[#FFC72C]/20 border border-[#FFC72C] text-[#001f3f] px-2.5 py-1 rounded">
                Semester Grades Loaded: {Math.round((gradedCourses.length / myGrades.length) * 100) || 0}%
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold uppercase text-slate-500 border-b border-slate-200 tracking-wider">
                    <th className="px-6 py-3.5">Code</th>
                    <th className="px-6 py-3.5">Module Title</th>
                    <th className="px-6 py-3.5 text-center">Credits</th>
                    <th className="px-6 py-3.5 text-center">Mark (%)</th>
                    <th className="px-6 py-3.5 text-center">Grade/Division</th>
                    <th className="px-6 py-3.5">Lecturer Comments Feedback</th>
                    <th className="px-6 py-3.5">Last Validated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {myGrades.length > 0 ? (
                    myGrades.map((g) => {
                      const gradeInfo = getNustGrade(g.mark);
                      return (
                        <tr key={g.courseCode} className="hover:bg-slate-55 transition-colors">
                          <td className="px-6 py-4 font-mono font-bold text-blue-900">{g.courseCode}</td>
                          <td className="px-6 py-4 font-medium text-slate-800">{g.courseTitle}</td>
                          <td className="px-6 py-4 text-center text-slate-500 font-mono font-semibold">{g.credits}</td>
                          <td className="px-6 py-4 text-center font-bold font-mono">
                            {g.mark !== null ? (
                              <span className={`text-[13px] ${g.mark >= 50 ? 'text-slate-800' : 'text-red-600'}`}>
                                {g.mark}%
                              </span>
                            ) : (
                              <span className="text-amber-500 italic text-[11px] font-normal bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Pending</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-block py-1 px-2.5 rounded-md font-bold text-[10px] border ${gradeInfo.color} ${gradeInfo.bg}`}>
                              Grade: {gradeInfo.grade} • {gradeInfo.division}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600 max-w-[240px] leading-relaxed">
                            {g.mark !== null ? (
                              g.comment || <span className="text-gray-400 italic">No feedback comments logged.</span>
                            ) : (
                              <span className="text-slate-300 italic font-light">Verification pending</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-[10px] text-gray-400 font-sans">
                            {g.lastUpdated ? (
                              new Date(g.lastUpdated).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })
                            ) : (
                              '--'
                            )}
                            <span className="block text-[9px] text-slate-400 mt-0.5">{g.updatedBy}</span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-slate-400">
                        No modules registered in your student profile. Toggle 'Registration Desk' to register.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 text-[11px] text-slate-500 flex flex-col sm:flex-row justify-between gap-1">
              <p>Important: Contact the Examinations Office on +263 292 282842 to lodge mark discrepancies within 7 days.</p>
              <p className="font-semibold text-slate-700">Official Registrar Stamp Validation Pending</p>
            </div>
          </div>

          {/* GRADING MATRIX BOARD */}
          <div className="bg-[#001f3f]/5 rounded-xl p-5 border border-slate-200">
            <h4 className="font-extrabold text-[#001f3f] text-xs uppercase mb-3 tracking-wider flex items-center gap-1.5 font-sans">
              <Award className="w-4 h-4 text-[#FFC72C]" />
              NUST Academic Grading Matrix Reference
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-lg">
                <span className="block text-xs font-bold text-emerald-800">Grade 1</span>
                <span className="text-[10px] text-emerald-600 font-mono">75% - 100%</span>
                <span className="block text-[9px] text-slate-500 mt-0.5">First Division</span>
              </div>
              <div className="bg-blue-50 border border-blue-100 p-2.5 rounded-lg">
                <span className="block text-xs font-bold text-blue-800">Grade 2.1</span>
                <span className="text-[10px] text-blue-600 font-mono">65% - 74%</span>
                <span className="block text-[9px] text-slate-500 mt-0.5">Upper Second</span>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg">
                <span className="block text-xs font-bold text-indigo-800">Grade 2.2</span>
                <span className="text-[10px] text-indigo-600 font-mono">55% - 64%</span>
                <span className="block text-[9px] text-[#001f3f] mt-0.5">Lower Second</span>
              </div>
              <div className="bg-amber-50 border border-amber-100 p-2.5 rounded-lg">
                <span className="block text-xs font-bold text-amber-800">Grade 3</span>
                <span className="text-[10px] text-amber-600 font-mono">50% - 54%</span>
                <span className="block text-[9px] text-slate-500 mt-0.5">Pass Division</span>
              </div>
              <div className="bg-red-50 border border-red-100 p-2.5 rounded-lg col-span-2 sm:col-span-1">
                <span className="block text-xs font-bold text-red-800">Grade F</span>
                <span className="text-[10px] text-red-600 font-mono">0% - 49%</span>
                <span className="block text-[9px] text-slate-500 mt-0.5">Fail</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: SEMESTER REGISTRATION DESK */}
      {activeTab === 'registration' && (
        <div className="space-y-6 animate-fade-in">

          {/* BULK REGISTRATION HERO CARD */}
          <div className="bg-[#FFC72C]/10 border-2 border-dashed border-[#FFC72C] rounded-2xl p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-sm">
            <div className="space-y-2">
              <span className="inline-block text-[9px] font-mono font-black text-blue-950 bg-[#FFC72C] px-2.5 py-1 rounded uppercase tracking-widest">
                Portals Express Tool
              </span>
              <h4 className="text-lg font-extrabold text-[#001f3f] uppercase">
                Register All Semester Modules Simultaneously
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                The registrar's desk allows you to deploy your entire semester key module roster to your profile automatically with a single action. Select your target semester to deploy exactly your program's core modules.
              </p>
              
              <div className="flex flex-wrap gap-4 items-center pt-2">
                <div className="space-y-1">
                  <label className="text-[9px] font-black tracking-wider uppercase text-slate-500 block">Active Student Academic Part</label>
                  <select
                    value={activePart}
                    onChange={(e) => {
                      const newPart = e.target.value;
                      setActivePart(newPart);
                      if (newPart.includes(':1')) {
                        setSelectedSemester('Semester 1 - 2025/2026');
                      } else {
                        setSelectedSemester('Semester 2 - 2025/2026');
                      }
                    }}
                    className="text-xs font-bold border rounded-lg p-2.5 bg-white text-[#001f3f] border-slate-300 focus:ring-1 focus:ring-[#FFC72C] focus:outline-none cursor-pointer"
                  >
                    <option value="Part 1:1">Part 1:1 (First Year, Sem 1)</option>
                    <option value="Part 1:2">Part 1:2 (First Year, Sem 2)</option>
                    <option value="Part 2:1">Part 2:1 (Second Year, Sem 1)</option>
                    <option value="Part 2:2">Part 2:2 (Second Year, Sem 2)</option>
                    <option value="Part 4:1">Part 4:1 (Fourth Year, Sem 1)</option>
                    <option value="Part 4:2">Part 4:2 (Fourth Year, Sem 2)</option>
                  </select>
                </div>

                <div className="font-sans text-xs pt-4 text-slate-600 font-semibold space-y-1">
                  <p>Program: <span className="text-blue-900 font-bold">{student.department}</span></p>
                  <p>Semester Roster Load: <span className="text-emerald-700 font-extrabold font-mono">{currentDeptCourses.length} {currentDeptCourses.length === 1 ? 'Core Module' : 'Core Modules'}</span></p>
                </div>
              </div>
            </div>

            {isFullyRegisteredForSemester ? (
              <div className="bg-emerald-500 text-white font-extrabold py-3 px-5 rounded-xl text-xs shadow-md flex items-center gap-2 border border-emerald-400">
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>{activePart} Enrollment Complete</span>
              </div>
            ) : (
              <button
                onClick={() => {
                  if (onBulkRegister) {
                    onBulkRegister(student.id, currentDeptCourseCodes, selectedSemester);
                    setRegSuccess(`Successfully registered all ${currentDeptCourseCodes.length} undergraduate core modules for ${student.department} (${activePart}) into your academic portfolio in 1 bulk transaction!`);
                    setTimeout(() => setRegSuccess(''), 6000);
                  } else {
                    setRegError('Bulk registration handler not configured. Please contact the administrator.');
                  }
                }}
                className="bg-blue-900 hover:bg-blue-950 text-[#FFC72C] font-black py-3 px-5 rounded-xl text-xs shadow-md transition-all duration-150 flex items-center gap-2 border border-[#FFC72C] cursor-pointer whitespace-nowrap self-stretch lg:self-auto justify-center"
              >
                <RefreshCw className="w-4 h-4 text-[#FFC72C]" />
                <span>Bulk Register {activePart} ({currentDeptCourses.length} {currentDeptCourses.length === 1 ? 'Module' : 'Modules'})</span>
              </button>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#001f3f] to-[#002d62] px-6 py-4 border-b border-amber-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-[#FFC72C] rounded text-blue-950">
                    <Bookmark className="w-4 h-4" />
                  </span>
                  <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">
                    Semester Course Catalog & Dropping Control
                  </h4>
                </div>
                <p className="text-[11px] text-slate-200 mt-1">
                  View module status. Single module registration is disabled; enrollment must be done in bulk using the Portals Express Tool above.
                </p>
              </div>
              <span className="text-[10px] bg-[#FFC72C] text-blue-950 font-bold px-2 py-1 rounded uppercase tracking-wider">
                {getFacultyByDepartment(student.department)}
              </span>
            </div>

            <div className="p-6">
              {/* Feedback messages */}
              {regError && (
                <div className="bg-red-50 text-red-800 text-xs p-3 rounded-lg border border-red-200 mb-4 flex items-center gap-2 font-medium">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                  <span>{regError}</span>
                </div>
              )}
              {regSuccess && (
                <div className="bg-emerald-50 text-emerald-800 text-xs p-3 rounded-lg border border-emerald-200 mb-4 flex items-center gap-2 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-ping"></span>
                  <span>{regSuccess}</span>
                </div>
              )}

              {/* Filtering Controls */}
              <div className="mb-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                <div>
                  <h5 className="font-extrabold text-xs text-slate-700 uppercase tracking-wider">
                    Department Course Catalog
                  </h5>
                  <p className="text-[10px] text-slate-400">
                    Browse courses. Single module enrollment is disabled as per NUST bulk registration policy.
                  </p>
                </div>
                
                <div className="relative max-w-xs">
                  <input
                    type="text"
                    placeholder="Search model code/title..."
                    value={regFilterSearch}
                    onChange={(e) => setRegFilterSearch(e.target.value)}
                    className="w-full pl-3 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Courses list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(() => {
                  const studentFaculty = getFacultyByDepartment(student.department);
                  
                  const availableCourses = courses.filter(course => {
                    const matchesDept = course.department === student.department;
                    const { part, semester } = getCoursePartAndSemester(course.code);
                    const matchesPartYear = part === activeYearDigit;
                    const matchesPartSem = semester === activeSemDigit;
                    
                    const matchesSearch = course.code.toLowerCase().includes(regFilterSearch.toLowerCase()) || 
                                         course.title.toLowerCase().includes(regFilterSearch.toLowerCase());
                    return matchesDept && matchesPartYear && matchesPartSem && matchesSearch;
                  });

                  if (availableCourses.length === 0) {
                    return (
                      <div className="col-span-2 text-center py-8 border border-dashed border-slate-300 rounded-xl bg-slate-50">
                        <p className="text-xs text-slate-500 font-bold">No modules corresponding to your search criteria in this segment.</p>
                        <p className="text-[10px] text-slate-400 mt-1">Check different program or alter filter input keywords.</p>
                      </div>
                    );
                  }

                  return availableCourses.map(course => {
                    const isRegistered = myRegistrations.some(r => r.courseCode === course.code);
                    const activeReg = myRegistrations.find(r => r.courseCode === course.code);
                    const associatedMark = marks.find(m => m.studentId === student.id && m.courseCode === course.code);
                    const isGraded = associatedMark && associatedMark.mark !== null;

                    return (
                      <div 
                        key={course.code} 
                        className={`p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between gap-3 bg-white ${
                          isRegistered 
                            ? 'border-emerald-300 bg-emerald-50/20 hover:border-emerald-400' 
                            : 'border-slate-200 hover:border-slate-300 shadow-sm'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <span className="font-mono text-[10px] font-extrabold text-[#001f3f] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                {course.code}
                              </span>
                              <span className="ml-1.5 text-[10px] text-slate-500 font-medium">({course.credits} Credits)</span>
                            </div>

                            {isRegistered ? (
                              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                                ✓ REGISTERED
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">
                                AVAILABLE
                              </span>
                            )}
                          </div>

                          <h6 className="font-extrabold text-xs text-slate-800 mt-2">{course.title}</h6>
                          <p className="text-[9px] font-bold text-slate-400 mt-0.5 uppercase tracking-wide">
                            {course.department}
                          </p>
                        </div>

                        <div className="flex justify-between items-center border-t pt-2 border-slate-100 mt-1">
                          <span className="text-[9px] text-slate-400 font-mono">
                            {isRegistered ? 'Status: Active Module' : 'Status: Ready to Enroll'}
                          </span>

                          {isRegistered ? (
                            isGraded ? (
                              <span className="text-[9px] font-extrabold text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                                🔒 Grade Logged (Locked)
                              </span>
                            ) : (
                              <button
                                disabled
                                title="Dropping individual courses is disabled. In compliance with the NUST Academic Board Bulk Registration Policy, students are not permitted to drop single modules from their approved semester load."
                                className="bg-slate-100 text-slate-400 border border-slate-200 font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow-sm transition uppercase tracking-wide cursor-not-allowed"
                              >
                                Drop Disabled
                              </button>
                            )
                          ) : (
                            <button
                              disabled
                              title="Registration must be completed in bulk (all 6 semester modules at once) as per NUST Regulations."
                              className="bg-slate-100 text-slate-400 border border-slate-200 font-extrabold text-[10px] py-1.5 px-3 rounded-lg shadow-sm transition uppercase tracking-wide cursor-not-allowed"
                            >
                              Bulk Reg Only
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: OFFICIAL SLIP TRANSCRIPT */}
      {activeTab === 'transcript' && (
        <div className="space-y-6 animate-fade-in text-slate-800">
          
          {/* Transcript Control Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#001f3f] font-black bg-slate-100 border px-2 py-0.5 rounded">
                Registered Transcript Sheet View
              </span>
              <p className="text-xs text-slate-500 mt-1">This notification represents a fully validated PDF print-ready results slip simulation.</p>
            </div>
            
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 px-5 rounded-lg text-xs flex items-center gap-1.5 transition shadow cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Send results to Local Printer</span>
            </button>
          </div>

          {/* PRINT-READY SHEETS CONTENT */}
          <div id="print-sheet" className="p-6 sm:p-10 bg-white text-black font-serif relative border border-slate-300 rounded-2xl shadow-md">
            
            {/* Registrar stamps */}
            <div className="absolute right-10 top-16 border-4 border-emerald-700/30 text-emerald-700/30 font-black p-3 rounded-xl uppercase tracking-widest text-sm text-center rotate-12 select-none pointer-events-none hidden sm:block">
              <span>NUST Zimbabwe</span>
              <span className="block text-xs font-mono font-medium tracking-tight mt-0.5">OFFICIAL SLIP</span>
              <span className="block text-[9px] bg-emerald-100 p-0.5 rounded text-emerald-800 font-mono font-bold mt-1">BOARD VERIFIED</span>
            </div>

            {/* NUST Letterhead Header info */}
            <div className="text-center pb-6 border-b-2 border-slate-900/60 flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest font-black font-sans text-blue-900 border-2 border-blue-950 px-3 py-0.5 mb-2 rounded font-bold">
                National University of Science & Technology
              </span>
              <h3 className="text-2xl font-black tracking-tight font-sans uppercase">
                Academic Results Notification Slip
              </h3>
              <p className="text-[12px] text-slate-500 font-serif mt-1 italic font-bold">
                Faculty Registrations & Academic Records Directorate • Bulawayo, Zimbabwe
              </p>
              <div className="h-[1px] w-full bg-slate-300 mx-auto mt-4"></div>
            </div>

            {/* Student details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 text-[13px] font-sans border border-slate-200 p-4 rounded-xl bg-slate-50/50">
              <div className="space-y-1">
                <p><strong className="text-slate-600 uppercase">Student Name:</strong> {student.name}</p>
                <p><strong className="text-slate-600 uppercase">Registration No:</strong> <span className="font-mono font-bold">{student.id}</span></p>
                <p><strong className="text-slate-600 uppercase">Faculty Program:</strong> {student.department}</p>
              </div>
              <div className="space-y-1 sm:text-right">
                <p><strong className="text-slate-600 uppercase">Academic Year:</strong> 2026/2027</p>
                <p><strong className="text-slate-600 uppercase">Document Date:</strong> {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p><strong className="text-slate-600 uppercase">Portal Status:</strong> <span className="text-emerald-700 font-bold">NORMAL DISCHARGE</span></p>
              </div>
            </div>

            {/* Table roster */}
            <div className="my-6">
              <table className="w-full text-left border-collapse border border-slate-350 text-[12px] font-sans">
                <thead>
                  <tr className="bg-slate-100 uppercase font-bold text-slate-700 border-b border-slate-300">
                    <th className="p-3 border">Module Code</th>
                    <th className="p-3 border">Module Description</th>
                    <th className="p-3 border text-center">Load (Credits)</th>
                    <th className="p-3 border text-center">Score Grade (%)</th>
                    <th className="p-3 border text-center">Assigned Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300">
                  {myGrades.map((g) => {
                    const gradeInfo = getNustGrade(g.mark);
                    return (
                      <tr key={g.courseCode}>
                        <td className="p-3 font-mono font-bold border text-blue-900">{g.courseCode}</td>
                        <td className="p-3 border">{g.courseTitle}</td>
                        <td className="p-3 border text-center font-semibold text-slate-600">{g.credits}</td>
                        <td className="p-3 border text-center font-bold font-mono">{g.mark !== null ? `${g.mark}%` : 'PENDING'}</td>
                        <td className="p-3 border text-center font-bold">
                          <span className={gradeInfo.color}>
                            {gradeInfo.grade}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Verdict */}
            <div className="border border-slate-900 my-6 p-4 rounded-xl bg-[#001f3f]/5 relative">
              <span className="absolute -top-2.5 left-4 bg-white px-2 text-[9px] font-black tracking-widest uppercase text-slate-900 border border-slate-900 rounded font-sans">
                Official Senate Board exam verdicts
              </span>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-sans mt-1">
                <div>
                  <h5 className="font-extrabold text-slate-900 text-xs uppercase flex items-center gap-1">
                    <span>Standing Directive:</span>
                    <span className="underline decoration-double decoration-indigo-600">{academicProgression.title}</span>
                  </h5>
                  <p className="text-[11px] text-slate-700 mt-1 font-serif leading-relaxed">
                    {academicProgression.explanation}
                  </p>
                </div>
                <div className="text-right whitespace-nowrap min-w-[120px] font-mono text-[11px]">
                  <span className="text-[9px] block text-slate-500 font-sans font-bold uppercase">REGULATION CHECK</span>
                  <span className="text-[11px] block font-bold mt-0.5">Passed Count: {academicProgression.passedCount}</span>
                  <span className="text-[11px] block font-bold text-red-600">Carry Count: {academicProgression.carryCount}</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="border border-slate-300 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-baseline sm:items-center gap-4 text-xs font-sans bg-slate-50/30">
              <div className="space-y-1">
                <p><strong>Total Loaded Credits:</strong> {totalCredits} Units</p>
                <p><strong>Total Cleared Hours:</strong> {earnedCredits} Units</p>
              </div>
              <div className="sm:text-right space-y-1">
                <p><strong>Cumulative Average Score:</strong> {averageMark !== null ? `${averageMark}%` : 'Pending'}</p>
                <p><strong>Final Graduation Division Estimation:</strong> <span className="underline font-bold text-blue-900">{getCidDivision(averageMark)}</span></p>
              </div>
            </div>

            {/* Co-signed signatures */}
            <div className="grid grid-cols-2 gap-8 mt-12 pt-8 text-center text-xs font-sans border-t border-dashed border-slate-300">
              <div className="flex flex-col items-center">
                <div className="w-32 h-10 border-b border-slate-400 mb-1 flex items-end justify-center">
                  <span className="font-serif italic text-blue-800 text-sm">F. Musekiwa</span>
                </div>
                <p className="font-extrabold text-[#001f3f] uppercase text-[10px]">Deputy Academic Registrar</p>
                <p className="text-[9px] text-gray-400 animate-pulse">NUST Examinations Directorate</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-32 h-10 border-b border-slate-400 mb-1 flex items-end justify-center select-none">
                  <span className="font-mono text-[9px] text-[#001f3f]/50">MD5 SHA: FE912C095X</span>
                </div>
                <p className="font-extrabold text-[#001f3f] uppercase text-[10px]">Registry Digital Authority</p>
                <p className="text-[9px] text-gray-400">Security Code: N-ZT-2026/01</p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 text-[11px] text-slate-500 font-sans leading-relaxed text-center border-t border-slate-100 pt-4">
              <p>Disclaimer: This notification is an interim proof of validation. Final academic certificates are exclusively handed during the NUST Graduation Ceremony.</p>
              <p className="font-black mt-1 font-mono text-[#001f3f]/60 uppercase tracking-widest text-[#001f3f]">Think in Other Terms</p>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: CHANGE PROGRAM RESUME SELECTOR */}
      {activeTab === 'profile' && (
        <div className="space-y-6 animate-fade-in text-slate-800">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-gradient-to-r from-[#001f3f] to-[#002d62] px-6 py-4 border-b border-[#FFC72C] text-white">
              <h4 className="font-extrabold text-sm uppercase">NUST Registry Academic Programme Program Switcher</h4>
              <p className="text-[11px] text-slate-200 mt-1">Configure your assigned NUST faculty, department divisions and automatic module assignments.</p>
            </div>

            <div className="p-6 space-y-6">
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-sans">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Active Enrollment Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-700">
                  <p>Faculty Domain: <span className="text-[#002d62] font-bold">{getFacultyByDepartment(student.department)}</span></p>
                  <p>Department Major: <span className="text-[#002d62] font-bold">{student.department}</span></p>
                </div>
              </div>

              <div className="space-y-4 max-w-xl">
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase block">Switch Faculty Domain</label>
                  <select
                    value={tempFaculty}
                    onChange={(e) => {
                      const newFac = e.target.value;
                      setTempFaculty(newFac);
                      const deps = FACULTY_DEPARTMENTS[newFac] || [];
                      setTempDept(deps[0] || '');
                    }}
                    className="w-full text-xs p-2.5 border rounded-lg focus:ring-1 focus:ring-amber-500 bg-white"
                  >
                    {Object.keys(FACULTY_DEPARTMENTS).map(fac => (
                      <option key={fac} value={fac}>{fac}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-slate-700 uppercase block">Switch Department Major</label>
                  <select
                    value={tempDept}
                    onChange={(e) => setTempDept(e.target.value)}
                    className="w-full text-xs p-2.5 border rounded-lg focus:ring-1 focus:ring-amber-500 bg-white"
                  >
                    {(FACULTY_DEPARTMENTS[tempFaculty] || []).map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                {regSuccess && (
                  <div className="bg-emerald-50 text-emerald-800 text-xs p-3 rounded-lg border border-emerald-200 font-medium">
                    {regSuccess}
                  </div>
                )}

                <div className="pt-2 flex gap-3">
                  <button
                    onClick={() => {
                      onUpdateStudent(student.id, tempDept);
                      setRegSuccess('Academic assignment successfully updated in NUST Registry database. Active course filters changed.');
                      setTimeout(() => setRegSuccess(''), 4000);
                    }}
                    className="bg-[#001f3f] hover:bg-blue-950 text-[#FFC72C] font-black py-2 px-5 rounded-lg text-xs transition shadow-sm cursor-pointer"
                  >
                    Apply New Assignments
                  </button>
                  <button
                    onClick={() => {
                      setTempFaculty(getFacultyByDepartment(student.department));
                      setTempDept(student.department);
                      setRegSuccess('Adjustments reverted.');
                      setTimeout(() => setRegSuccess(''), 2500);
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold py-2 px-4 rounded-lg text-xs transition cursor-pointer"
                  >
                    Reset Dropdowns
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

        </div> {/* End Right Workspace Column */}
      </div> {/* End Portal Grid Shell */}

    </div>
  );

  function getCidDivision(avg: number | null) {
    return getCumulativeDivision(avg);
  }
}
