/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Course, StudentMark, Registration, Announcement } from './types';
import { 
  INITIAL_STUDENTS, 
  INITIAL_COURSES, 
  INITIAL_REGISTRATIONS, 
  INITIAL_MARKS, 
  INITIAL_ANNOUNCEMENTS 
} from './data/mockData';
import NustHeader from './components/NustHeader';
import NustPortalHome from './components/NustPortalHome';
import StudentDashboard from './components/StudentDashboard';
import LecturerDashboard from './components/LecturerDashboard';
import { ShieldCheck, ChevronRight, Sparkles, School } from 'lucide-react';

export default function App() {
  // Application Roles states
  const [role, setRole] = useState<'public' | 'student' | 'lecturer'>('public');
  const [activeStudentId, setActiveStudentId] = useState<string>(''); // No student logged in initially
  const [isLecturerAuthenticated, setIsLecturerAuthenticated] = useState<boolean>(false);
  const [activeLecturerId, setActiveLecturerId] = useState<string>('L001'); // Default to L001

  // Core Registers State
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [marks, setMarks] = useState<StudentMark[]>([]);
  const [announcements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);

  // Initialize from LocalStorage or Load Defaults
  useEffect(() => {
    const storedStudents = localStorage.getItem('nust_students');
    const storedCourses = localStorage.getItem('nust_courses');
    const storedRegistrations = localStorage.getItem('nust_registrations');
    const storedMarks = localStorage.getItem('nust_marks');

    if (storedStudents && storedCourses && storedRegistrations && storedMarks) {
      let parsedStudents = JSON.parse(storedStudents);
      let parsedCourses = JSON.parse(storedCourses);
      let parsedRegistrations = JSON.parse(storedRegistrations);
      let parsedMarks = JSON.parse(storedMarks);

      // Robust merge: ensure any courses defined in INITIAL_COURSES but missing in localStorage are synchronized
      const courseMap = new Map(parsedCourses.map((c: Course) => [c.code, c]));
      let coursesUpdated = false;
      INITIAL_COURSES.forEach(c => {
        if (!courseMap.has(c.code)) {
          parsedCourses.push(c);
          coursesUpdated = true;
        }
      });

      // Synchronize students
      const studentMap = new Map(parsedStudents.map((s: Student) => [s.id, s]));
      let studentsUpdated = false;
      INITIAL_STUDENTS.forEach(s => {
        if (!studentMap.has(s.id)) {
          parsedStudents.push(s);
          studentsUpdated = true;
        }
      });

      // Synchronize registrations
      const regMap = new Map(parsedRegistrations.map((r: Registration) => [r.id, r]));
      let regsUpdated = false;
      INITIAL_REGISTRATIONS.forEach(r => {
        if (!regMap.has(r.id)) {
          parsedRegistrations.push(r);
          regsUpdated = true;
        } else {
          const existing = regMap.get(r.id) as Registration | undefined;
          if (existing && existing.semester !== r.semester) {
            existing.semester = r.semester;
            regsUpdated = true;
          }
        }
      });

      // Synchronize marks
      const markKey = (m: StudentMark) => `${m.studentId}_${m.courseCode}`;
      const markMap = new Map(parsedMarks.map((m: StudentMark) => [markKey(m), m]));
      let marksUpdated = false;
      INITIAL_MARKS.forEach(m => {
        if (!markMap.has(markKey(m))) {
          parsedMarks.push(m);
          marksUpdated = true;
        }
      });

      if (coursesUpdated) localStorage.setItem('nust_courses', JSON.stringify(parsedCourses));
      if (studentsUpdated) localStorage.setItem('nust_students', JSON.stringify(parsedStudents));
      if (regsUpdated) localStorage.setItem('nust_registrations', JSON.stringify(parsedRegistrations));
      if (marksUpdated) localStorage.setItem('nust_marks', JSON.stringify(parsedMarks));

      setStudents(parsedStudents);
      setCourses(parsedCourses);
      setRegistrations(parsedRegistrations);
      setMarks(parsedMarks);
    } else {
      // Setup Defaults
      localStorage.setItem('nust_students', JSON.stringify(INITIAL_STUDENTS));
      localStorage.setItem('nust_courses', JSON.stringify(INITIAL_COURSES));
      localStorage.setItem('nust_registrations', JSON.stringify(INITIAL_REGISTRATIONS));
      localStorage.setItem('nust_marks', JSON.stringify(INITIAL_MARKS));

      setStudents(INITIAL_STUDENTS);
      setCourses(INITIAL_COURSES);
      setRegistrations(INITIAL_REGISTRATIONS);
      setMarks(INITIAL_MARKS);
    }
  }, []);

  // Sync utilities
  const saveStateToStorage = (
    updatedStudents: Student[],
    updatedCourses: Course[],
    updatedRegistrations: Registration[],
    updatedMarks: StudentMark[]
  ) => {
    localStorage.setItem('nust_students', JSON.stringify(updatedStudents));
    localStorage.setItem('nust_courses', JSON.stringify(updatedCourses));
    localStorage.setItem('nust_registrations', JSON.stringify(updatedRegistrations));
    localStorage.setItem('nust_marks', JSON.stringify(updatedMarks));

    setStudents(updatedStudents);
    setCourses(updatedCourses);
    setRegistrations(updatedRegistrations);
    setMarks(updatedMarks);
  };

  // 1. Core Event: Lecturer inserts/modifies marks and feedback comments
  const handleUpdateMark = (studentId: string, courseCode: string, mark: number | null, comment: string) => {
    const existingMarkIndex = marks.findIndex(
      m => m.studentId === studentId && m.courseCode === courseCode
    );

    let updatedMarks = [...marks];
    const timestamp = new Date().toISOString();

    if (existingMarkIndex > -1) {
      // Modify
      updatedMarks[existingMarkIndex] = {
        ...updatedMarks[existingMarkIndex],
        mark,
        comment,
        lastUpdated: timestamp,
        updatedBy: 'Dr. S. Moyo' // Authenticated Simulator Lecturer name
      };
    } else {
      // Create new mark entry
      updatedMarks.push({
        studentId,
        courseCode,
        mark,
        comment,
        lastUpdated: timestamp,
        updatedBy: 'Dr. S. Moyo'
      });
    }

    saveStateToStorage(students, courses, registrations, updatedMarks);
  };

  // 2. Core Event: Lecturer/Admin registers a student for a course
  const handleAddRegistration = (studentId: string, courseCode: string) => {
    const regId = `${studentId}_${courseCode}`;
    
    // Check duplication
    if (registrations.some(r => r.id === regId)) return;

    const newReg: Registration = {
      id: regId,
      studentId,
      courseCode,
      semester: 'Semester 1 - 2025/2026'
    };

    const updatedRegistrations = [...registrations, newReg];

    // Create a corresponding empty marks placeholder entry if it doesn't already exist
    const hasMark = marks.some(m => m.studentId === studentId && m.courseCode === courseCode);
    let updatedMarks = [...marks];
    if (!hasMark) {
      updatedMarks.push({
        studentId,
        courseCode,
        mark: null,
        comment: '',
        lastUpdated: new Date().toISOString(),
        updatedBy: 'Dr. S. Moyo'
      });
    }

    saveStateToStorage(students, courses, updatedRegistrations, updatedMarks);
  };

  // 2b. Core Event: Bulk registers all courses at once for a department
  const handleBulkRegister = (studentId: string, courseCodes: string[]) => {
    let updatedRegistrations = [...registrations];
    let updatedMarks = [...marks];

    courseCodes.forEach(courseCode => {
      const regId = `${studentId}_${courseCode}`;
      if (!updatedRegistrations.some(r => r.id === regId)) {
        updatedRegistrations.push({
          id: regId,
          studentId,
          courseCode,
          semester: 'Semester 1 - 2025/2026'
        });
      }

      const hasMark = updatedMarks.some(m => m.studentId === studentId && m.courseCode === courseCode);
      if (!hasMark) {
        updatedMarks.push({
          studentId,
          courseCode,
          mark: null,
          comment: '',
          lastUpdated: new Date().toISOString(),
          updatedBy: 'System Auto-Register'
        });
      }
    });

    saveStateToStorage(students, courses, updatedRegistrations, updatedMarks);
  };

  // 3. Core Event: Lecturer/Admin deletes (un-registers) student from selection roster
  const handleDeleteRegistration = (registrationId: string) => {
    const targetReg = registrations.find(r => r.id === registrationId);
    if (!targetReg) return;

    const updatedRegistrations = registrations.filter(r => r.id !== registrationId);
    
    // Clean associated marks
    const updatedMarks = marks.filter(
      m => !(m.studentId === targetReg.studentId && m.courseCode === targetReg.courseCode)
    );

    saveStateToStorage(students, courses, updatedRegistrations, updatedMarks);
  };

  // 4. Core Event: Lecturer/Student updates department assignment
  const handleUpdateStudent = (studentId: string, department: string) => {
    const updatedStudents = students.map(s => {
      if (s.id === studentId) {
        return { ...s, department };
      }
      return s;
    });
    saveStateToStorage(updatedStudents, courses, registrations, marks);
  };

  // Dynamic user details
  const activeStudent = activeStudentId ? (students.find(s => s.id === activeStudentId) || null) : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none antialiased">
      
      {/* NUST BRAND HEADER HEADER */}
      <NustHeader 
        currentRole={role} 
        activeStudentId={activeStudentId} 
        onChangeRole={(newRole) => {
          if (newRole === 'public') {
            setRole('public');
            setActiveStudentId('');
            setIsLecturerAuthenticated(false);
          } else if (newRole === 'student') {
            if (activeStudentId) {
              setRole('student');
            } else {
              setRole('public');
              setTimeout(() => {
                const el = document.getElementById('login-form-area');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 120);
            }
          } else if (newRole === 'lecturer') {
            if (isLecturerAuthenticated) {
              setRole('lecturer');
            } else {
              setRole('public');
              setTimeout(() => {
                const el = document.getElementById('login-form-area');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 120);
            }
          }
        }}
        studentName={activeStudent?.name}
      />

      {/* CORE FRAMEWORK WORKSPACE SWITCH */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {role === 'public' && (
              <NustPortalHome 
                announcements={announcements} 
                students={students} 
                onSelectRole={(targetRole, studentId, lecturerId) => {
                  if (studentId) {
                    setActiveStudentId(studentId);
                  }
                  if (lecturerId) {
                    setActiveLecturerId(lecturerId);
                    setIsLecturerAuthenticated(true);
                  }
                  setRole(targetRole);
                }}
              />
            )}

            {role === 'student' && activeStudent && (
              <StudentDashboard 
                student={activeStudent}
                courses={courses}
                registrations={registrations}
                marks={marks}
                onRefresh={() => {
                  // Simulate refresh
                  const storedMarks = localStorage.getItem('nust_marks');
                  if (storedMarks) {
                    setMarks(JSON.parse(storedMarks));
                  }
                }}
                onAddRegistration={handleAddRegistration}
                onDeleteRegistration={handleDeleteRegistration}
                onUpdateStudent={handleUpdateStudent}
                onBulkRegister={handleBulkRegister}
              />
            )}

            {role === 'lecturer' && (
              <LecturerDashboard 
                courses={courses}
                students={students}
                registrations={registrations}
                marks={marks}
                activeLecturerId={activeLecturerId}
                onUpdateMark={handleUpdateMark}
                onAddRegistration={handleAddRegistration}
                onDeleteRegistration={handleDeleteRegistration}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>



    </div>
  );
}
