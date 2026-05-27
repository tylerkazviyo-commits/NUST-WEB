/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Course, Student, StudentMark, Registration } from '../types';
import { getNustGrade, calculateAcademicProgression, getFacultyByDepartment, FACULTY_DEPARTMENTS } from '../data/mockData';
import { 
  Plus, Users, Trash2, CheckCircle, HelpCircle, Save, TrendingUp, Search, 
  BookOpen, Star, Sparkles, Filter, Edit3, MessageSquare, PlusCircle, AlertTriangle 
} from 'lucide-react';

const LECTURER_PROFILES: { [id: string]: { name: string; dept: string; faculty: string } } = {
  'L001': { name: 'Dr. S. Moyo', dept: 'Department of Computer Science', faculty: 'Faculty of Applied Science' },
  'L002': { name: 'Prof. T. Nyathi', dept: 'Department of Architecture', faculty: 'Faculty of Environmental Science' },
  'L003': { name: 'Mrs. L. Dube', dept: 'Department of Applied Chemistry', faculty: 'Faculty of Applied Science' },
  'L004': { name: 'Prof. J. Phiri', dept: 'Department of Software Engineering', faculty: 'Faculty of Engineering' },
};

interface LecturerDashboardProps {
  courses: Course[];
  students: Student[];
  registrations: Registration[];
  marks: StudentMark[];
  onUpdateMark: (studentId: string, courseCode: string, mark: number | null, comment: string) => void;
  onAddRegistration: (studentId: string, courseCode: string) => void;
  onDeleteRegistration: (registrationId: string) => void;
  activeLecturerId?: string;
}

export default function LecturerDashboard({
  courses,
  students,
  registrations,
  marks,
  onUpdateMark,
  onAddRegistration,
  onDeleteRegistration,
  activeLecturerId
}: LecturerDashboardProps) {
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>(courses[0]?.code || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeBoardTab, setActiveBoardTab] = useState<'grading' | 'registry'>('grading');
  const [selectedLedgerSemester, setSelectedLedgerSemester] = useState<string>('Semester 1 - 2025/2026');
  const [deptSearchTerm, setDeptSearchTerm] = useState('');
  
  const [lecturerFaculty, setLecturerFaculty] = useState<string>('Faculty of Applied Science');
  const [lecturerDept, setLecturerDept] = useState<string>('Department of Computer Science');

  React.useEffect(() => {
    const prof = LECTURER_PROFILES[activeLecturerId || 'L001'] || LECTURER_PROFILES['L001'];
    setLecturerFaculty(prof.faculty);
    setLecturerDept(prof.dept);

    // Auto point to first course belonging to the new department
    const deptCourses = courses.filter(c => c.department === prof.dept);
    if (deptCourses.length > 0) {
      setSelectedCourseCode(deptCourses[0].code);
    } else {
      setSelectedCourseCode('');
    }
    setEditingStudentId(null);
  }, [activeLecturerId, courses]);

  const handleFacultyChange = (newFaculty: string) => {
    setLecturerFaculty(newFaculty);
    const depts = FACULTY_DEPARTMENTS[newFaculty] || [];
    const dept = depts[0] || '';
    setLecturerDept(dept);
    
    // Auto point to first course belonging to the new department
    const deptCourses = courses.filter(c => c.department === dept);
    if (deptCourses.length > 0) {
      setSelectedCourseCode(deptCourses[0].code);
    } else {
      setSelectedCourseCode('');
    }
    setEditingStudentId(null);
  };

  const handleDeptChange = (newDept: string) => {
    setLecturerDept(newDept);
    // Auto point to first course belonging to the new department
    const deptCourses = courses.filter(c => c.department === newDept);
    if (deptCourses.length > 0) {
      setSelectedCourseCode(deptCourses[0].code);
    } else {
      setSelectedCourseCode('');
    }
    setEditingStudentId(null);
  };
  
  // Registration Form state
  const [selectedRegStudentId, setSelectedRegStudentId] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  // Inline drafting mark states (holds temp marks to prevent immediate saving of partial keystrokes)
  const [draftMarks, setDraftMarks] = useState<{ [studentId: string]: string }>({});
  const [draftComments, setDraftComments] = useState<{ [studentId: string]: string }>({});
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  // Success notify
  const [saveNotification, setSaveNotification] = useState<string | null>(null);

  // Get current active course
  const activeCourse = courses.find(c => c.code === selectedCourseCode);

  // Get students registered in active course
  const activeRegistrations = registrations.filter(r => r.courseCode === selectedCourseCode);
  const registeredStudents = activeRegistrations.map(reg => {
    const student = students.find(s => s.id === reg.studentId);
    const gradeRecord = marks.find(m => m.studentId === reg.studentId && m.courseCode === selectedCourseCode);
    return {
      registrationId: reg.id,
      studentId: reg.studentId,
      name: student ? student.name : 'Unknown Student',
      email: student ? student.email : '',
      department: student ? student.department : '',
      mark: gradeRecord ? gradeRecord.mark : null,
      comment: gradeRecord ? gradeRecord.comment : '',
      lastUpdated: gradeRecord ? gradeRecord.lastUpdated : null,
      updatedBy: gradeRecord ? gradeRecord.updatedBy : ''
    };
  });

  // Filter roster by search
  const filteredRoster = registeredStudents.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistics calculation
  const marksList = registeredStudents.map(s => s.mark).filter((m): m is number => m !== null);
  const totalRegistered = registeredStudents.length;
  const gradedCount = marksList.length;
  const ungradedCount = totalRegistered - gradedCount;

  const highestMark = marksList.length > 0 ? Math.max(...marksList) : 0;
  const lowestMark = marksList.length > 0 ? Math.min(...marksList) : 0;
  const classAverage = marksList.length > 0 
    ? Math.round(marksList.reduce((sum, m) => sum + m, 0) / marksList.length)
    : 0;

  const passCount = marksList.filter(m => m >= 50).length;
  const passRate = gradedCount > 0 ? Math.round((passCount / gradedCount) * 100) : 0;

  // Grade distributions
  const d1 = marksList.filter(m => m >= 75).length;
  const d21 = marksList.filter(m => m >= 65 && m < 75).length;
  const d22 = marksList.filter(m => m >= 55 && m < 65).length;
  const d3 = marksList.filter(m => m >= 50 && m < 55).length;
  const dFail = marksList.filter(m => m < 50).length;

  // Handles adding registration
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');

    if (!selectedRegStudentId) {
      setRegError('Please choose a student to register.');
      return;
    }

    // Check if already registered
    const exists = registrations.some(r => r.studentId === selectedRegStudentId && r.courseCode === selectedCourseCode);
    if (exists) {
      setRegError('Student is already registered for this module.');
      return;
    }

    onAddRegistration(selectedRegStudentId, selectedCourseCode);
    
    // Find name
    const stName = students.find(s => s.id === selectedRegStudentId)?.name || 'Student';
    setRegSuccess(`Successfully registered ${stName} to ${selectedCourseCode}.`);
    setSelectedRegStudentId('');
    
    // Smooth timeout clear
    setTimeout(() => setRegSuccess(''), 4000);
  };

  // Handles starting to edit a student row
  const startEdit = (studentId: string, currentMark: number | null, currentComment: string) => {
    setEditingStudentId(studentId);
    setDraftMarks({ ...draftMarks, [studentId]: currentMark !== null ? String(currentMark) : '' });
    setDraftComments({ ...draftComments, [studentId]: currentComment });
  };

  // Handles saving draft changes
  const saveMarkChanges = (studentId: string) => {
    const rawMarkStr = draftMarks[studentId] || '';
    const comment = draftComments[studentId] || '';

    let mark: number | null = null;
    if (rawMarkStr.trim() !== '') {
      const parsed = parseInt(rawMarkStr, 10);
      if (isNaN(parsed) || parsed < 0 || parsed > 100) {
        alert('Validation Range Error: Student marks must be a positive integer between 0 and 100.');
        return;
      }
      mark = parsed;
    }

    onUpdateMark(studentId, selectedCourseCode, mark, comment);
    setEditingStudentId(null);
    
    setSaveNotification(`Successfully validated results for student registration ${studentId}.`);
    setTimeout(() => setSaveNotification(null), 3500);
  };

  // Quick auto-populate helper
  const autoAssignComments = (studentId: string, draftMarkVal: string) => {
    const markVal = parseInt(draftMarkVal, 10);
    if (isNaN(markVal)) return;

    let testComment = '';
    if (markVal >= 75) testComment = 'Outstanding performance. Consistently high quality submissions across all assignments.';
    else if (markVal >= 65) testComment = 'Very strong comprehension and application of principles. Well structured solutions.';
    else if (markVal >= 55) testComment = 'Satisfactory performance. Retains good core concepts but could improve coding structures.';
    else if (markVal >= 50) testComment = 'Pass score attained. Candidate requires consistent practical experience in subsequent semesters.';
    else testComment = 'Fail. Did not meet minimum performance requirements in continuous assessments and modular exam.';

    setDraftComments(prev => ({ ...prev, [studentId]: testComment }));
  };

  // List students NOT registered in the current active course
  const unregisteredStudents = students.filter(s => 
    s.department === lecturerDept && !registrations.some(r => r.studentId === s.id && r.courseCode === selectedCourseCode)
  );

  // =========================================================================
  // CONSOLIDATED DEPARTMENT REGISTRY & PERFORMANCE LEDGER CALCULATION
  // =========================================================================
  // Get all students belonging to the lecturer's selected department
  const deptStudents = students.filter(s => s.department === lecturerDept);

  // Divide the selected department's 12 courses into 6 for Semester 1, 6 for Semester 2
  const deptSemesterCoursesAll = courses.filter(c => c.department === lecturerDept);
  const activeSemesterModules = selectedLedgerSemester.includes('Semester 1')
    ? deptSemesterCoursesAll.slice(0, 6)
    : deptSemesterCoursesAll.slice(6, 12);
  const activeModuleCodes = activeSemesterModules.map(m => m.code);

  const ledgerRows = deptStudents.map(student => {
    // Check registrations for this active semester's 6 modules specifically
    const registeredModules = registrations.filter(r => 
      r.studentId === student.id && 
      activeModuleCodes.includes(r.courseCode)
    );
    const registeredCodes = registeredModules.map(r => r.courseCode);
    const registeredCount = registeredCodes.length;

    // Remaining (unregistered) modules out of the 6 semester requirements
    const unregisteredModules = activeSemesterModules.filter(m => !registeredCodes.includes(m.code));

    // Compile dynamic grades mapped for the 6 core semester courses
    const studentGrades = activeSemesterModules.map(course => {
      const isRegistered = registeredCodes.includes(course.code);
      const mRecord = marks.find(m => m.studentId === student.id && m.courseCode === course.code);
      return {
        courseCode: course.code,
        courseTitle: course.title,
        isRegistered,
        mark: mRecord ? mRecord.mark : null,
        comment: mRecord ? mRecord.comment : ''
      };
    });

    // Compute student's average score across their registered semester modules
    const gradedValues = studentGrades
      .filter(g => g.isRegistered && g.mark !== null)
      .map(g => g.mark as number);
    const semesterAvg = gradedValues.length > 0
      ? Math.round(gradedValues.reduce((sum, val) => sum + val, 0) / gradedValues.length)
      : null;

    // Progression standing check based on dynamic board specifications
    const progCheck = calculateAcademicProgression(student.id, marks, registeredCodes);

    return {
      student,
      registeredCount,
      registeredCodes,
      unregisteredModules,
      studentGrades,
      semesterAvg,
      progCheck
    };
  });

  // Calculate high-level department overview metrics for selected semester
  const totalDeptStudentsCount = deptStudents.length;
  const fullyRegisteredCount = ledgerRows.filter(r => r.registeredCount === 6).length;
  const partiallyRegisteredCount = ledgerRows.filter(r => r.registeredCount > 0 && r.registeredCount < 6).length;
  const notRegisteredCount = ledgerRows.filter(r => r.registeredCount === 0).length;

  const allDeptAverages = ledgerRows
    .map(r => r.semesterAvg)
    .filter((v): v is number => v !== null);
  const deptAverageMark = allDeptAverages.length > 0
    ? Math.round(allDeptAverages.reduce((sum, v) => sum + v, 0) / allDeptAverages.length)
    : 0;

  // Filter the rows based on the search input
  const filteredLedgerRows = ledgerRows.filter(row => 
    row.student.name.toLowerCase().includes(deptSearchTerm.toLowerCase()) || 
    row.student.id.toLowerCase().includes(deptSearchTerm.toLowerCase())
  );

  // Handles quick auto-register of all 6 modules on behalf of student
  const handleAutoRegisterAll = (studentId: string, codesToRegister: string[]) => {
    if (codesToRegister.length === 0) return;
    codesToRegister.forEach(code => {
      onAddRegistration(studentId, code);
    });
    setSaveNotification(`Successfully enrolled student ${studentId} into all ${codesToRegister.length} semester core modules!`);
    setTimeout(() => setSaveNotification(null), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-5 border-slate-200 mb-8 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#001f3f] font-sans uppercase">
            Lecturer Grading Board
          </h2>
          <p className="text-xs text-slate-500">
            Select courses, submit coursework logs, and coordinate student records.
          </p>
        </div>

        {/* Course Select Dropdown */}
        <div className="flex items-center gap-2 bg-slate-100 p-2 rounded-xl border border-slate-200 w-full md:w-auto">
          <span className="text-xs font-bold text-slate-500 uppercase px-2">Active Class:</span>
          <select
            value={selectedCourseCode}
            onChange={(e) => {
              setSelectedCourseCode(e.target.value);
              setEditingStudentId(null);
            }}
            className="bg-white px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-[#001f3f] focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {courses.filter(c => c.department === lecturerDept).length === 0 ? (
              <option value="">No Modules Assigned</option>
            ) : (
              courses.filter(c => c.department === lecturerDept).map(course => (
                <option key={course.code} value={course.code}>
                  {course.code} - {course.title}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* LECTURER ACADEMIC ASSIGNMENT PROFILE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 mb-6 grid grid-cols-1 md:grid-cols-12 items-center justify-between gap-4 font-sans">
        <div className="md:col-span-6 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
            Lecturer Profile & Department Assignment
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-xs font-bold text-slate-700">
              Assigned Faculty: <span className="text-blue-950 font-extrabold text-xs">{lecturerFaculty}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-bold text-slate-700">
              Department Desk: <span className="text-[#002d62] font-black text-xs">{lecturerDept}</span>
            </span>
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-end text-slate-800">
          <div className="bg-blue-50/70 border border-blue-100 rounded-xl px-3.5 py-2.5 flex items-center gap-2 max-w-md w-full sm:w-auto">
            <div className="w-2 h-2 rounded-full bg-[#001f3f] animate-pulse shrink-0" />
            <span className="text-[11px] font-bold text-slate-600 leading-normal">
              Staff Authorization Lock (<span className="text-blue-900 font-extrabold font-mono">{activeLecturerId || 'L001'}</span>): Your access is restricted to matriculated students within <span className="text-blue-950 font-black">{lecturerDept}</span>.
            </span>
          </div>
        </div>
      </div>

      {/* PORTAL NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 mb-6 gap-2">
        <button
          onClick={() => setActiveBoardTab('grading')}
          className={`pb-3 px-4 font-extrabold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeBoardTab === 'grading'
              ? 'border-blue-900 text-blue-900'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          1. Class-Level Module Grading
        </button>
        <button
          onClick={() => setActiveBoardTab('registry')}
          className={`pb-3 px-4 font-extrabold text-xs uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeBoardTab === 'registry'
              ? 'border-[#FFC72C] text-blue-950 font-black'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <span>2. Department Consolidated Registry & Performance Map</span>
          <span className="text-[9px] bg-[#FFC72C] text-blue-950 rounded px-1.5 py-0.5 font-bold uppercase">
            Active Semester
          </span>
        </button>
      </div>

      {/* REACTION NOTIFICATION CHIP */}
      {saveNotification && (
        <div className="bg-emerald-500 text-white font-bold p-3 rounded-lg text-xs flex items-center gap-2 mb-6 shadow-sm animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-100" />
          <span>{saveNotification}</span>
        </div>
      )}

      {activeBoardTab === 'grading' ? (
        <>
          {/* CORE STATS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        
        {/* Stat 1 */}
        <div className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm text-center">
          <Users className="w-5 h-5 text-blue-900 mx-auto mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Class Register</span>
          <p className="text-xl font-black text-slate-900 mt-1">{totalRegistered}</p>
          <span className="text-[9px] text-slate-500">Registered Students</span>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm text-center">
          <BookOpen className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">Graded/Pending</span>
          <p className="text-xl font-black text-slate-900 mt-1">{gradedCount} / {ungradedCount}</p>
          <span className="text-[9px] text-[#001f3f] font-mono font-medium">Remaining: {ungradedCount}</span>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm text-center">
          <TrendingUp className="w-5 h-5 text-[#FFC72C] mx-auto mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Class Average</span>
          <p className="text-xl font-black text-[#001f3f] mt-1">{classAverage}%</p>
          <span className="text-[9px] text-slate-500">Mean Score</span>
        </div>

        {/* Stat 4 */}
        <div className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm text-center">
          <Star className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Highest Mark</span>
          <p className="text-xl font-black text-emerald-600 mt-1">{highestMark}%</p>
          <span className="text-[9px] text-slate-500">Low Rec: {lowestMark}%</span>
        </div>

        {/* Stat 5 */}
        <div className="bg-white p-4 rounded-xl border border-slate-150 shadow-sm text-center col-span-2 md:col-span-1">
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-800 font-bold flex items-center justify-center text-xs mx-auto mb-0.5">
            {passRate}%
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Pass Percentage</span>
          <p className="text-xs font-extrabold text-[#001f3f] mt-0.5">Cleared rate</p>
          <span className="text-[9px] text-slate-500">{passCount} Passed out of {gradedCount}</span>
        </div>

      </div>

      {/* DOUBLE-PANEL ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ROSTER MANAGEMENT PANEL */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            
            {/* Header / Table Filters */}
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div>
                <h3 className="font-extrabold text-sm text-[#001f3f] uppercase flex items-center gap-1.5">
                  🧑‍🎓 Roster Class Registry: {selectedCourseCode}
                </h3>
                <p className="text-[11px] text-slate-500 leading-none mt-1">
                  Manage grades and structured comments for enrolled students.
                </p>
              </div>

              {/* Internal Roster Search */}
              <div className="relative w-full sm:w-48 bg-white rounded-lg border border-slate-200 p-1 flex items-center gap-1">
                <Search className="w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  className="w-full text-xs focus:outline-none bg-transparent"
                  placeholder="Search student details..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* ROSTER TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto">
                <thead>
                  <tr className="bg-slate-100 text-[10px] font-bold uppercase text-slate-500 border-b border-slate-200 tracking-wider">
                    <th className="px-4 py-3">Student Details</th>
                    <th className="px-4 py-3 text-center w-24">Mark %</th>
                    <th className="px-4 py-3 text-center">Division</th>
                    <th className="px-4 py-3">Rosters Feedback & Comments</th>
                    <th className="px-4 py-3 text-center">Control Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 text-xs">
                  {filteredRoster.length > 0 ? (
                    filteredRoster.map((s) => {
                      const isEditing = editingStudentId === s.studentId;
                      const hasMarkInDB = s.mark !== null;
                      const displayMark = isEditing ? (draftMarks[s.studentId] || '') : (hasMarkInDB ? `${s.mark}%` : '--');
                      
                      const computedPreviewMark = isEditing ? parseInt(draftMarks[s.studentId] || '0', 10) : s.mark;
                      const previewGradeInfo = getNustGrade(isNaN(computedPreviewMark as number) ? null : computedPreviewMark);

                      return (
                        <tr key={s.studentId} className={`hover:bg-slate-50/50 transition ${isEditing ? 'bg-amber-50/30' : ''}`}>
                          
                          {/* Student basic row details */}
                          <td className="px-4 py-3">
                            <h5 className="font-bold text-slate-800">{s.name}</h5>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                              <span className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded text-blue-900 block w-fit">
                                {s.studentId}
                              </span>
                              <span className="text-[9px] text-slate-400 block max-w-[150px] truncate">{s.email}</span>
                            </div>
                            {/* Calculated academic progression standing in lecturer roster */}
                            {(() => {
                              const sRegs = registrations.filter(r => r.studentId === s.studentId);
                              const sCourseCodes = sRegs.map(r => r.courseCode);
                              const sProg = calculateAcademicProgression(s.studentId, marks, sCourseCodes);
                              return (
                                <div className="mt-2 flex items-center gap-1.5">
                                  <span className={`inline-block text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase border ${sProg.badgeBg}`}>
                                    {sProg.badgeText}
                                  </span>
                                  <span className="text-[9px] text-slate-500 font-mono">
                                    (P: {sProg.passedCount} C: {sProg.carryCount})
                                  </span>
                                </div>
                              );
                            })()}
                          </td>

                          {/* Marks Input field or static value */}
                          <td className="px-4 py-3 text-center">
                            {isEditing ? (
                              <div className="flex flex-col items-center">
                                <input
                                  type="text"
                                  className="w-16 text-center border font-bold text-sm bg-white p-1 rounded focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                  placeholder="0-100"
                                  value={draftMarks[s.studentId] || ''}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setDraftMarks({ ...draftMarks, [s.studentId]: val });
                                    autoAssignComments(s.studentId, val);
                                  }}
                                />
                                <span className="text-[8px] text-slate-400 mt-0.5">Scale: 0-100</span>
                              </div>
                            ) : (
                              <span className={`font-mono text-sm font-bold ${hasMarkInDB ? 'text-indigo-900' : 'text-amber-500 italic'}`}>
                                {displayMark}
                              </span>
                            )}
                          </td>

                          {/* Live Grade Preview */}
                          <td className="px-4 py-3 text-center">
                            <span className={`inline-block border py-0.5 px-2 rounded font-bold text-[9px] ${previewGradeInfo.color} ${previewGradeInfo.bg}`}>
                              {previewGradeInfo.grade} • {previewGradeInfo.division}
                            </span>
                          </td>

                          {/* Comments textbox */}
                          <td className="px-4 py-3 min-w-[200px]">
                            {isEditing ? (
                              <div className="space-y-1">
                                <textarea
                                  className="w-full text-xs border p-1 rounded-md bg-white text-slate-700 min-h-[60px] focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                                  placeholder="Provide student constructive comments..."
                                  value={draftComments[s.studentId] || ''}
                                  onChange={(e) => setDraftComments({ ...draftComments, [s.studentId]: e.target.value })}
                                />
                                <div className="flex justify-between">
                                  <button
                                    onClick={() => autoAssignComments(s.studentId, draftMarks[s.studentId] || '')}
                                    className="text-[10px] text-blue-800 hover:text-blue-900 underline font-semibold flex items-center gap-0.5"
                                    title="Auto-fill comment based on score"
                                  >
                                    <Sparkles className="w-2.5 h-2.5" />
                                    <span>AI Auto-Comment Fill</span>
                                  </button>
                                  <span className="text-[9px] text-slate-400">{(draftComments[s.studentId] || '').length}/150 char</span>
                                </div>
                              </div>
                            ) : (
                              <p className="text-[11px] text-slate-600 italic leading-relaxed line-clamp-2" title={s.comment}>
                                {s.comment || <span className="text-gray-300">No comments submitted yet.</span>}
                              </p>
                            )}
                          </td>

                          {/* Action Controllers */}
                          <td className="px-4 py-3 text-center">
                            {isEditing ? (
                              <div className="flex flex-col sm:flex-row gap-1 justify-center">
                                <button
                                  onClick={() => saveMarkChanges(s.studentId)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-1 rounded flex items-center gap-1 px-2 text-[10px] transition"
                                  title="Validate results & commit changes"
                                >
                                  <Save className="w-3.5 h-3.5" />
                                  <span>Save</span>
                                </button>
                                <button
                                  onClick={() => setEditingStudentId(null)}
                                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-1 rounded text-[10px] transition"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="flex flex-col sm:flex-row gap-1 justify-center items-center">
                                <button
                                  onClick={() => startEdit(s.studentId, s.mark, s.comment)}
                                  className="bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-[#001f3f] p-1.5 rounded transition flex items-center gap-1 text-[10px] font-bold"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-blue-900" />
                                  <span>Assign Marks</span>
                                </button>

                                <button
                                  onClick={() => {
                                    if (confirm(`Remove student ${s.name} (${s.studentId}) from ${selectedCourseCode} course roster completely?`)) {
                                      onDeleteRegistration(s.registrationId);
                                    }
                                  }}
                                  className="text-red-400 hover:text-red-700 hover:bg-red-50 p-1 rounded transition"
                                  title="Un-register student from active class"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </td>

                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-slate-400 italic">
                        No registered students found on current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 p-3 text-[10px] text-slate-500 text-right border-t">
              Logged to database in active secure local storage.
            </div>

          </div>

          {/* MARKS SPREAD CHART VIEW */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-extrabold text-[#001f3f] text-xs uppercase mb-4 tracking-wider flex items-center gap-1">
              📈 Live Grade Count Distribution: {selectedCourseCode}
            </h4>
            
            {marksList.length > 0 ? (
              <div className="space-y-3">
                
                {/* D1 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><strong className="text-emerald-700">First Division (Grade 1)</strong> (75%+)</span>
                    <span className="font-bold">{d1} Students ({Math.round((d1/gradedCount)*100)}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(d1/gradedCount)*100}%` }} />
                  </div>
                </div>

                {/* D21 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><strong className="text-blue-700">Upper Second (Grade 2.1)</strong> (65%-74%)</span>
                    <span className="font-bold">{d21} Students ({Math.round((d21/gradedCount)*100)}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(d21/gradedCount)*100}%` }} />
                  </div>
                </div>

                {/* D22 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><strong className="text-violet-700">Lower Second (Grade 2.2)</strong> (55%-64%)</span>
                    <span className="font-bold">{d22} Students ({Math.round((d22/gradedCount)*100)}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: `${(d22/gradedCount)*100}%` }} />
                  </div>
                </div>

                {/* D3 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><strong className="text-amber-700">Pass (Grade 3)</strong> (50%-54%)</span>
                    <span className="font-bold">{d3} Students ({Math.round((d3/gradedCount)*100)}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(d3/gradedCount)*100}%` }} />
                  </div>
                </div>

                {/* D_Fail */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><strong className="text-red-700">Fail (Grade F)</strong> (&lt;50%)</span>
                    <span className="font-bold">{dFail} Students ({Math.round((dFail/gradedCount)*100)}%)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 rounded-full" style={{ width: `${(dFail/gradedCount)*100}%` }} />
                  </div>
                </div>

              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-4 text-center">
                Count statistics require evaluated module scores. Currently empty.
              </p>
            )}

          </div>

        </div>

        {/* ADMIN REGISTRATION WORKSPACE */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Register Student Widget */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative">
            <h4 className="font-extrabold text-[#001f3f] text-xs uppercase mb-2 tracking-wider flex items-center gap-1">
              <PlusCircle className="w-4 h-4 text-[#FFC72C]" />
              Course Enrolment Hub
            </h4>
            <p className="text-xs text-slate-500 leading-normal mb-4">
              Search the main roster database and enroll students into <strong className="text-blue-900">{selectedCourseCode}</strong> dynamically.
            </p>

            <form onSubmit={handleRegister} className="space-y-4">
              
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                  Choose Available Student
                </label>
                
                {unregisteredStudents.length > 0 ? (
                  <select
                    value={selectedRegStudentId}
                    onChange={(e) => setSelectedRegStudentId(e.target.value)}
                    className="w-full bg-white border border-slate-200 p-2 text-xs rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-medium"
                  >
                    <option value="">-- Choose unregistered student --</option>
                    {unregisteredStudents.map(student => (
                      <option key={student.id} value={student.id}>
                        {student.name} ({student.id})
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg border border-amber-200 italic font-medium">
                    All known students from NUST database are registered to this class list!
                  </p>
                )}
              </div>

              {regError && (
                <p className="text-[11px] text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200 font-medium">
                  {regError}
                </p>
              )}

              {regSuccess && (
                <p className="text-[11px] text-emerald-600 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 font-medium whitespace-pre-wrap">
                  {regSuccess}
                </p>
              )}

              <button
                type="submit"
                disabled={unregisteredStudents.length === 0}
                className={`w-full font-bold py-2 px-4 rounded-lg text-xs transition flex items-center justify-center gap-1.5 shadow ${
                  unregisteredStudents.length === 0 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-blue-900 hover:bg-blue-950 text-[#FFC72C]'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Confirm Class Enrollment</span>
              </button>

            </form>

            <div className="h-[1px] bg-slate-100 my-4" />
            <div className="space-y-1.5 text-[10px] text-slate-400">
              <p>• Adding registration creates a secure record in local database.</p>
              <p>• Students can immediately reload and see results slip updates.</p>
            </div>
          </div>

          {/* Quick Grading Guideline card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-100 p-5 rounded-xl border border-slate-700">
            <h5 className="font-extrabold text-[#FFC72C] text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Lecturer Guidelines
            </h5>
            <ul className="space-y-3 text-[11px] leading-relaxed text-slate-300">
              <li>
                <strong className="text-white block">1. Mark Limits Validation:</strong>
                All student scores must sit directly on the integer scale of <strong>0</strong> to <strong>100</strong>. No fractions can be keyed.
              </li>
              <li>
                <strong className="text-white block">2. Constructive Remarks:</strong>
                Be clear when failure is recorded (marks &lt; 50%). Comment must justify why the student failed or recommend supplementary re-entry.
              </li>
              <li>
                <strong className="text-white block">3. Grade Sync:</strong>
                Saving automatically calculates grade divisions and updates student slips without manual calculations.
              </li>
            </ul>
          </div>

        </div>

      </div>
        </>
      ) : (
        <div className="space-y-6 animate-fade-in" id="department-consensus-board">
          
          {/* TOP OVERVIEW CARD */}
          <div className="bg-gradient-to-r from-blue-900 via-[#002d62] to-[#001f3f] text-white rounded-2xl p-6 border-b-4 border-[#FFC72C] shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <span className="text-[10px] bg-[#FFC72C] text-blue-950 font-black px-2.5 py-1 rounded uppercase tracking-wider font-mono">
                Consolidated Performance Desk
              </span>
              <h3 className="text-xl font-extrabold uppercase tracking-wide">
                Department Performance & Registration Board
              </h3>
              <p className="text-xs text-slate-200 max-w-2xl leading-relaxed font-sans">
                Audits all matriculated students within the <span className="text-[#FFC72C] font-bold">{lecturerDept}</span> program.
                Review dynamic semester modules registration status, coursework aggregates, and calculated faculty boards standings instantly.
              </p>
            </div>

            {/* Semester Target Select */}
            <div className="bg-white/10 p-4 border border-white/10 rounded-xl space-y-1.5 self-stretch md:self-auto">
              <label className="text-[9px] font-mono tracking-widest text-amber-300 uppercase block font-black">
                Active Assessment Semester
              </label>
              <select
                value={selectedLedgerSemester}
                onChange={(e) => setSelectedLedgerSemester(e.target.value)}
                className="text-xs bg-slate-900 border border-slate-700 text-white rounded-lg p-2 font-bold focus:ring-1 focus:ring-amber-400 w-full cursor-pointer"
              >
                <option value="Semester 1 - 2025/2026">Semester 1 (Part I, II, III, IV)</option>
                <option value="Semester 2 - 2025/2026">Semester 2 (Part I, II, III, IV)</option>
              </select>
            </div>
          </div>

          {/* DYNAMIC REGISTRY SUMMARY STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
              <span className="text-[9px] font-extrabold text-slate-400 tracking-wider block font-sans">Total Program Cohort</span>
              <p className="text-xl font-black text-slate-800 mt-1 font-mono">{totalDeptStudentsCount}</p>
              <span className="text-[9px] text-slate-500">Matriculated Students</span>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-center">
              <span className="text-[9px] font-extrabold text-emerald-700 tracking-wider block font-sans font-sans">Fully Registered</span>
              <p className="text-xl font-black text-emerald-800 mt-1 font-mono">{fullyRegisteredCount}</p>
              <span className="text-[9px] text-emerald-600 font-semibold">6/6 Modules Completed</span>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-center">
              <span className="text-[9px] font-extrabold text-amber-700 tracking-wider block font-sans font-sans">Partially Registered</span>
              <p className="text-xl font-black text-amber-800 mt-1 font-mono">{partiallyRegisteredCount}</p>
              <span className="text-[9px] text-amber-600 font-semibold font-sans">1-5 Modules Registered</span>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-center">
              <span className="text-[9px] font-extrabold text-red-700 tracking-wider block font-sans">Unregistered Cohort</span>
              <p className="text-xl font-black text-red-800 mt-1 font-mono">{notRegisteredCount}</p>
              <span className="text-[9px] text-red-500 font-semibold font-sans">0 Modules Selected</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-center col-span-2 lg:col-span-1">
              <span className="text-[9px] font-extrabold text-blue-700 tracking-wider block font-sans">Program Mean Grade</span>
              <p className="text-xl font-black text-blue-900 mt-1 font-mono">{deptAverageMark}%</p>
              <span className="text-[9px] text-blue-500 font-semibold font-sans font-sans">Cohort Mean Average</span>
            </div>
          </div>

          {/* MAIN MATRIX CARD */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-bold text-sm text-[#001f3f] uppercase tracking-wide">
                  {selectedLedgerSemester.split(' - ')[0]} Performance Matrix
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 font-sans">
                  Showing all registered and unregistered students. Use the search below to filter the student list.
                </p>
              </div>

              {/* SEARCH FILTER */}
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by name, ID..."
                  value={deptSearchTerm}
                  onChange={(e) => setDeptSearchTerm(e.target.value)}
                  className="w-full bg-white pl-9 pr-4 py-2 border border-slate-200 text-xs rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                />
              </div>
            </div>

            {filteredLedgerRows.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <Users className="w-10 h-10 text-slate-300 mx-auto animate-pulse" />
                <p className="text-sm font-semibold text-slate-500">No students found matching current filters in this department.</p>
                <p className="text-[11px] text-slate-400 font-sans font-sans">Ensure the active faculty and department contains registered students in the system.</p>
              </div>
            ) : (
              <div className="overflow-x-auto font-sans">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100/50 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                      <th className="py-3 px-6">Student ID & Name</th>
                      <th className="py-3 px-6">Registration Compliance</th>
                      <th className="py-3 px-6">Consolidated Module Grades</th>
                      <th className="py-3 px-2 text-center font-sans font-extrabold">Semester Avg</th>
                      <th className="py-3 px-6">Academic Board Standing</th>
                      <th className="py-3 px-6 text-right">Administrative Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-750">
                    {filteredLedgerRows.map(({ student, registeredCount, unregisteredModules, studentGrades, semesterAvg, progCheck }) => {
                      return (
                        <tr key={student.id} className="hover:bg-slate-50/50 transition duration-100">
                          
                          {/* Student Details */}
                          <td className="py-4 px-6">
                            <div>
                              <p className="font-extrabold text-[#001f3f] text-sm">{student.name}</p>
                              <code className="text-[11px] text-blue-900 font-bold font-mono bg-slate-50 px-1 py-0.5 rounded border border-slate-105">{student.id}</code>
                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">{student.email}</p>
                            </div>
                          </td>

                          {/* Registration compliance progress bar */}
                          <td className="py-4 px-6 min-w-[200px]">
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center text-[10px] font-extrabold">
                                <span className={`px-1.5 py-0.5 rounded uppercase text-[9px] ${
                                  registeredCount === 6 
                                    ? 'bg-emerald-100 text-emerald-800' 
                                    : registeredCount > 0 
                                      ? 'bg-amber-100 text-amber-805' 
                                      : 'bg-red-100 text-red-800'
                                }`}>
                                  {registeredCount === 6 
                                    ? 'Fully Registered' 
                                    : registeredCount > 0 
                                      ? 'Partially Registered' 
                                      : 'Not Registered'
                                  } ({registeredCount}/6)
                                </span>
                              </div>
                              
                              {/* Compliancy Progress Slider */}
                              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-300 ${
                                    registeredCount === 6 ? 'bg-emerald-500' : registeredCount > 0 ? 'bg-amber-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${(registeredCount / 6) * 100}%` }}
                                />
                              </div>

                              {unregisteredModules.length > 0 && (
                                <p className="text-[9px] text-slate-400 max-w-xs font-semibold font-mono leading-none mt-1">
                                  Missing: <span className="text-red-700">{unregisteredModules.map(m => m.code).join(', ')}</span>
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Ledger Matrix Grades */}
                          <td className="py-4 px-6 min-w-[280px]">
                            <div className="grid grid-cols-3 gap-2">
                              {studentGrades.map(g => (
                                <div 
                                  key={g.courseCode} 
                                  className={`p-1.5 rounded border text-[10px] flex flex-col justify-between ${
                                    !g.isRegistered 
                                      ? 'bg-stone-50 border-stone-200/50 opacity-40' 
                                      : g.mark === null 
                                        ? 'bg-amber-50/50 border-amber-200/50 text-amber-700' 
                                        : g.mark >= 50 
                                          ? 'bg-emerald-50/50 border-emerald-100/50 text-emerald-800' 
                                          : 'bg-red-50/50 border-red-100 text-red-800'
                                  }`}
                                >
                                  <div className="flex justify-between items-center font-bold">
                                    <span className="font-mono text-[9px]">{g.courseCode}</span>
                                    {!g.isRegistered && (
                                      <span className="text-[8px] bg-stone-250 px-1 rounded font-sans scale-90">N/R</span>
                                    )}
                                  </div>
                                  <p className="font-extrabold mt-1 text-[11px]">
                                    {!g.isRegistered 
                                      ? '—' 
                                      : g.mark === null 
                                        ? 'Pending' 
                                        : `${g.mark}%`
                                    }
                                  </p>
                                </div>
                              ))}
                            </div>
                          </td>

                          {/* Average Mark */}
                          <td className="py-4 px-2 text-center">
                            {semesterAvg !== null ? (
                              <span className={`text-sm font-black font-mono ${
                                semesterAvg >= 50 ? 'text-[#001f3f]' : 'text-red-700'
                              }`}>
                                {semesterAvg}%
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400 font-mono font-bold">—</span>
                            )}
                          </td>

                          {/* Progression standing decision check */}
                          <td className="py-4 px-6">
                            <div>
                              <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded tracking-wider uppercase border ${progCheck.badgeBg}`}>
                                {progCheck.badgeText}
                              </span>
                              <p className="text-[10px] font-bold text-slate-800 mt-1 max-w-[220px] leading-snug">
                                {progCheck.title}
                              </p>
                            </div>
                          </td>

                          {/* Actions column */}
                          <td className="py-4 px-6 text-right">
                            {unregisteredModules.length > 0 ? (
                              <button
                                onClick={() => handleAutoRegisterAll(student.id, unregisteredModules.map(m => m.code))}
                                className="bg-blue-900 border border-[#FFC72C] hover:bg-blue-950 text-[#FFC72C] font-black text-[9px] py-1.5 px-2.5 rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer w-fit ml-auto uppercase tracking-wider font-sans"
                              >
                                <PlusCircle className="w-3.5 h-3.5" />
                                <span>Register 6 courses</span>
                              </button>
                            ) : (
                              <span className="text-emerald-700 font-extrabold text-[10px] flex items-center gap-1 justify-end uppercase tracking-wider pr-1 font-sans">
                                <CheckCircle className="w-4 h-4 text-emerald-600" />
                                <span>Complete Enrollment</span>
                              </span>
                            )}
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
