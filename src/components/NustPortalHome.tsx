/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Announcement, Student } from '../types';
import { 
  Search, BookOpen, Users, Award, Landmark, GraduationCap, ChevronRight, 
  MapPin, Phone, Mail, FileText, ArrowRight, UserCheck, ShieldAlert, Newspaper, Lock, CheckCircle2,
  HelpCircle, ChevronDown, ChevronUp
} from 'lucide-react';

interface NustPortalHomeProps {
  announcements: Announcement[];
  students: Student[];
  onSelectRole: (role: 'student' | 'lecturer', studentId?: string, lecturerId?: string) => void;
}

export default function NustPortalHome({ announcements, students, onSelectRole }: NustPortalHomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeAnnModal, setActiveAnnModal] = useState<Announcement | null>(null);

  // ID Login specific states with secure confidentiality
  const [loginTab, setLoginTab] = useState<'student' | 'lecturer'>('student');
  const [studentIdInput, setStudentIdInput] = useState<string>('');
  const [studentPinInput, setStudentPinInput] = useState<string>('');
  const [lecturerIdInput, setLecturerIdInput] = useState<string>('');
  const [lecturerPinInput, setLecturerPinInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [loginSuccess, setLoginSuccess] = useState<string>('');
  const [showPinsHelp, setShowPinsHelp] = useState<boolean>(false);

  // Handle student ID login with PIN verification
  const handleStudentLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginSuccess('');

    const targetId = studentIdInput.trim().toUpperCase();
    if (!targetId) {
      setLoginError('Please enter your Student ID.');
      return;
    }

    if (!studentPinInput) {
      setLoginError('Please enter your confidential Student Portal PIN.');
      return;
    }

    // Verify correct student ID exists
    const foundMatch = students.find(s => s.id.toUpperCase() === targetId);
    if (!foundMatch) {
      setLoginError(`Authorized session failure. Invalid Student ID.`);
      return;
    }

    // Confidential Student PIN is 12345
    if (studentPinInput !== '12345') {
      setLoginError('Incorrect Portal PIN. Enter the valid 5-digit PIN designated to this student card.');
      return;
    }

    setLoginSuccess(`Success! Authenticated as ${foundMatch.name}.`);
    setTimeout(() => {
      onSelectRole('student', foundMatch.id);
    }, 700);
  };

  // Handle lecturer ID login with staff verification key
  const handleLecturerLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginSuccess('');

    const targetId = lecturerIdInput.trim().toUpperCase();
    if (!targetId) {
      setLoginError('Please enter your Staff / Lecturer ID.');
      return;
    }

    if (!lecturerPinInput) {
      setLoginError('Please enter your staff authorization password.');
      return;
    }

    // Confidential Lecturer Security Code is staff2026
    if (lecturerPinInput !== 'staff2026' && lecturerPinInput !== '12345') {
      setLoginError('Access Denied: Incorrect staff authentication key.');
      return;
    }

    // Standard lecturer staff format: starts with L, at least 4 chars. e.g. L001, L002, L123
    const formatValid = targetId.startsWith('L') && targetId.length >= 4;

    if (formatValid || targetId === 'LECTURER' || targetId === 'ADMIN') {
      let lecturerName = 'Staff Assessor';
      if (targetId === 'L001') lecturerName = 'Dr. S. Moyo';
      if (targetId === 'L002') lecturerName = 'Prof. T. Nyathi';
      if (targetId === 'L003') lecturerName = 'Mrs. L. Dube';
      if (targetId === 'L004') lecturerName = 'Prof. J. Phiri';

      setLoginSuccess(`Credentials Verified! Welcome, ${lecturerName}.`);
      setTimeout(() => {
        onSelectRole('lecturer', undefined, targetId);
      }, 700);
    } else {
      setLoginError(`Invalid Staff Code: Registered staff academic IDs start with 'L' followed by 3 numbers (e.g., L001, L002).`);
    }
  };

  // Filter announcements
  const filteredAnnouncements = announcements.filter(ann => {
    const matchesCategory = selectedCategory === 'all' || ann.category === selectedCategory;
    const matchesSearch = ann.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ann.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });


  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      
      {/* NUST BRAND BULLETIN ROW */}
      <div className="bg-[#FFC72C] text-[#001f3f] py-2 px-6 font-semibold text-center text-xs tracking-wider flex items-center justify-center gap-2 overflow-hidden">
        <span className="inline-block w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse"></span>
        <span>IMPORTANT NOTICE: First semester final grade validation has completed. Access portals below to verify modules.</span>
      </div>

      {/* HERO HERO SECTION */}
      <div className="relative bg-gradient-to-br from-[#001f3f] via-[#002d62] to-[#01356e] text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-8 border-[#FFC72C]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,199,44,0.08),transparent_50%)]" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <span className="bg-[#FFC72C] text-[#002d62] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              EST. 1991 • BULAWAYO • ZIMBABWE
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans leading-tight">
              National University of Science and Technology
            </h1>
            <p className="text-lg text-gray-200 font-light max-w-2xl leading-relaxed">
              Empowering students to <strong className="text-[#FFC72C] font-semibold">"Think in Other Terms"</strong>. 
              As Zimbabwe's premier technological learning powerhouse, we deliver cutting-edge STEM education, 
              applied industrial research, and dynamic professional leadership.
            </p>

            {/* Stats badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <span className="block text-xl font-extrabold text-[#FFC72C]">7+</span>
                <span className="text-[10px] uppercase text-gray-300 tracking-wider">Faculties</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <span className="block text-xl font-extrabold text-[#FFC72C]">12k+</span>
                <span className="text-[10px] uppercase text-gray-300 tracking-wider">Enrolled</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <span className="block text-xl font-extrabold text-[#FFC72C]">150+</span>
                <span className="text-[10px] uppercase text-gray-300 tracking-wider">Zimbabwe Partners</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                <span className="block text-xl font-extrabold text-[#FFC72C]">92%</span>
                <span className="text-[10px] uppercase text-gray-300 tracking-wider">Placement Rate</span>
              </div>
            </div>
          </div>

          {/* Hero Right Quick Login Portal */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white text-slate-900 rounded-2xl shadow-2xl p-6 border-t-4 border-blue-900"
            >
              <div className="flex items-center gap-3 mb-4 border-b pb-3 border-gray-100">
                <div className="w-10 h-11 bg-white rounded-lg border border-[#FFC72C] p-0.5">
                  <svg className="w-full h-full" viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Shield background in official blue */}
                    <path d="M 22 10 H 98 V 70 C 98 92 84 107 60 114 C 36 107 22 92 22 70 Z" fill="#52B4E8" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round" />
                    
                    {/* Sunburst (Top-Center) */}
                    <path d="M 60 17 L 62.5 25 L 69.5 20 L 67 27.5 L 75.5 25 L 70.5 31.5 L 78.5 32.5 L 70.5 34.5 L 75.5 41 L 67 38.5 L 69.5 46 L 62.5 41 L 60 49 L 57.5 41 L 50.5 46 L 53 38.5 L 44.5 41 L 49.5 34.5 L 41.5 32.5 L 49.5 31.5 L 44.5 25 L 53 27.5 L 50.5 20 L 57.5 25 Z" fill="#E01E26" stroke="#000000" strokeWidth="0.8" />
                    <circle cx="60" cy="32.5" r="8.5" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
                    
                    {/* White pointing hand detail */}
                    <path d="M 58 39.5 L 62 39.5 L 61 36 L 62.5 35.5 C 63.5 35.5 64 34.5 63.5 33.5 C 63 32.5 62 32.5 61.5 33.5 L 61.5 22 C 61.5 21 59.5 21 59.5 22 L 59.5 33 L 58.5 33 L 58.5 35 C 57.5 35.5 57 36.5 57 37.5 Z" fill="#FFFFFF" stroke="#000000" strokeWidth="0.7" />

                    {/* Crossed Instruments (Behind Cap & Book) */}
                    <path d="M 31 81 L 85 35 L 89 40 L 35 86 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 83 32 L 88 28 C 91 30 91 34 87 36 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 31 82 L 26 86 C 24 83 28 79 31 81 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />

                    <path d="M 32 37 L 82 79 L 86 74 L 36 32 Z" fill="#CBD5E1" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 39 43 L 45 48" stroke="#000000" strokeWidth="2" />
                    <path d="M 75 73 L 81 78" stroke="#000000" strokeWidth="3" />
                    <path d="M 32 37 L 27 33 C 25 35 29 39 32 37 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />

                    {/* Graduation Cap in center */}
                    <path d="M 52 56 L 52 59 Q 60 64 68 59 L 68 56 Z" fill="#1E293B" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 60 47 L 82 54 L 60 61 L 38 54 Z" fill="#111827" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />
                    <ellipse cx="60" cy="54" rx="1.5" ry="1" fill="#FFCB05" />
                    <path d="M 60 54 Q 48 56 44 63" fill="none" stroke="#FFCB05" strokeWidth="1.2" strokeLinecap="round" />
                    <path d="M 44 63 L 42 66 L 46 66 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.5" />

                    {/* Open Book */}
                    <path d="M 38 73 Q 49 71 60 76 Q 71 71 82 73 L 82 82 Q 71 80 60 85 Q 49 80 38 82 Z" fill="#15803D" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 39 71 Q 49 69 60 74 Q 71 69 81 71 L 81 79 Q 71 77 60 82 Q 49 77 39 79 Z" fill="#FFD700" stroke="#000000" strokeWidth="0.8" strokeLinejoin="round" />
                    <line x1="60" y1="74" x2="60" y2="82" stroke="#000000" strokeWidth="1" />
                    <path d="M 43 74 Q 49 73 55 75" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                    <path d="M 43 76 L 55 77" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                    <path d="M 65 75 Q 71 73 77 74" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                    <path d="M 65 77 L 77 76" fill="none" stroke="#7A6000" strokeWidth="0.7" />

                    {/* Zimbabwe Wall stone chevrons footer inside the shield */}
                    <path d="M 28 83 C 39 96 50 101 60 113.2 C 70 101 81 96 92 83 Q 60 87 28 83 Z" fill="#FFCB05" stroke="#000000" strokeWidth="1.2" strokeLinejoin="round" />
                    <path d="M 34 88 L 38 92 L 42 88 L 46 92 L 50 88 L 54 92 L 58 88 L 62 92 L 66 88 L 70 92 L 74 88 L 78 92 L 82 88 L 86 92" fill="none" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />
                    <path d="M 40 94 L 44 98 L 48 94 L 52 98 L 56 94 L 60 98 L 64 94 L 68 98 L 72 94 L 76 98 L 80 94" fill="none" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />

                    {/* Motto Ribbon - Scroll below */}
                    <path d="M 28 116 L 16 122 L 22 110 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 16 122 L 30 118 L 30 112 Q 21 115 16 122 Z" fill="#52B4E8" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 92 116 L 104 122 L 98 110 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 104 122 L 90 118 L 90 112 Q 99 115 104 122 Z" fill="#52B4E8" stroke="#000000" strokeWidth="0.8" />
                    <path d="M 28 112 Q 60 119 92 112 L 92 120 Q 60 127 28 120 Z" fill="#84D4FF" stroke="#000000" strokeWidth="1.2" strokeLinejoin="round" />
                    <text x="60" y="118.5" fill="#000000" fontSize="4.8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.3">
                      THINK IN OTHER TERMS
                    </text>
                  </svg>
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-[#002d62]">NUST Registrar Portal</h3>
                  <p className="text-xs text-slate-500">Student Results & Marks Management System</p>
                </div>
              </div>

              {/* Login Actions Header Selector */}
              <div className="space-y-4 mt-2" id="login-form-area">
                {/* Visual Tab Controls */}
                <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200/60 font-medium">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginTab('student');
                      setLoginError('');
                      setLoginSuccess('');
                    }}
                    className={`flex-1 py-2 text-center rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      loginTab === 'student'
                        ? 'bg-blue-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-blue-900'
                    }`}
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Student Login</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginTab('lecturer');
                      setLoginError('');
                      setLoginSuccess('');
                    }}
                    className={`flex-1 py-15 text-center rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      loginTab === 'lecturer'
                        ? 'bg-blue-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-blue-900'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Lecturer Desk</span>
                  </button>
                </div>

                {/* Status Banners */}
                {loginError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 flex items-start gap-2 leading-relaxed"
                  >
                    <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{loginError}</span>
                  </motion.div>
                )}

                {loginSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 flex items-start gap-2 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{loginSuccess}</span>
                  </motion.div>
                )}

                {/* Tab 1: Student Form */}
                {loginTab === 'student' && (
                  <form onSubmit={handleStudentLoginSubmit} className="space-y-3.5">
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] font-black tracking-wider uppercase text-slate-500 block mb-1">
                          Student ID / Registration Number
                        </label>
                        <div className="relative">
                          <UserCheck className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                          <input
                            type="text"
                            className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none bg-white font-mono font-semibold"
                            placeholder="e.g. N0264567X"
                            value={studentIdInput}
                            onChange={(e) => setStudentIdInput(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black tracking-wider uppercase text-slate-500 block mb-1">
                          Confidential Student PIN
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                          <input
                            type="password"
                            className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none bg-white font-mono font-semibold tracking-widest"
                            placeholder="•••••"
                            value={studentPinInput}
                            onChange={(e) => setStudentPinInput(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#001f3f] hover:bg-[#001730] text-[#FFC72C] font-bold py-2.5 px-4 rounded-lg text-xs transition duration-200 flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Authorize Student Session</span>
                      <ArrowRight className="w-4 h-4 text-[#FFC72C]" />
                    </button>
                  </form>
                )}

                {/* Tab 2: Lecturer Form */}
                {loginTab === 'lecturer' && (
                  <form onSubmit={handleLecturerLoginSubmit} className="space-y-3.5">
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] font-black tracking-wider uppercase text-slate-500 block mb-1">
                          Assessor Staff ID Number
                        </label>
                        <div className="relative">
                          <UserCheck className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                          <input
                            type="text"
                            className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none bg-white font-mono font-semibold"
                            placeholder="e.g. L001"
                            value={lecturerIdInput}
                            onChange={(e) => setLecturerIdInput(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black tracking-wider uppercase text-slate-500 block mb-1">
                          Staff Authorization Key
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                          <input
                            type="password"
                            className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none bg-white font-mono font-semibold tracking-widest"
                            placeholder="••••••••"
                            value={lecturerPinInput}
                            onChange={(e) => setLecturerPinInput(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#001f3f] hover:bg-[#001730] text-[#FFC72C] font-bold py-2.5 px-4 rounded-lg text-xs transition duration-200 flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Authorize Lecturer Desk</span>
                      <ArrowRight className="w-4 h-4 text-[#FFC72C]" />
                    </button>
                  </form>
                )}

                {/* Confidential Portal Credentials Help Accordion */}
                <div className="border-t border-slate-100 pt-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowPinsHelp(!showPinsHelp)}
                    className="w-full flex items-center justify-between text-[11px] font-bold text-slate-500 hover:text-blue-900 transition focus:outline-none"
                  >
                    <span className="flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-[#001f3f]" />
                      <span>Where can I find PINs & IDs for this demo?</span>
                    </span>
                    {showPinsHelp ? (
                      <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </button>

                  {showPinsHelp && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2 bg-slate-50/70 border border-slate-100 rounded-lg p-2.5 text-[10px] text-slate-600 space-y-2 font-medium"
                    >
                      <div className="space-y-1">
                        <span className="font-extrabold text-[#001f3f] block uppercase tracking-wider text-[9px]">
                          🔑 Student Portal Passkeys List:
                        </span>
                        <p className="leading-relaxed text-slate-500">
                          Enter any Student ID registered in the system along with the confidential Student PIN.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          <div className="bg-white p-1.5 rounded border border-slate-100 shadow-3xs">
                            <span className="font-bold text-slate-700 block text-[9px]">ID: <span className="font-mono text-xs text-blue-900">N0264567X</span></span>
                            <span className="text-slate-500 block text-[9px]">Student: Tyler Kazviyo</span>
                            <span className="font-bold text-amber-600 block text-[9px]">PIN: <span className="font-mono">12345</span></span>
                          </div>
                          <div className="bg-white p-1.5 rounded border border-slate-100 shadow-3xs">
                            <span className="font-bold text-slate-700 block text-[9px]">ID: <span className="font-mono text-xs text-blue-900">N02633005M</span></span>
                            <span className="text-slate-500 block text-[9px]">Sample Generated Student</span>
                            <span className="font-bold text-amber-600 block text-[9px]">PIN: <span className="font-mono">12345</span></span>
                          </div>
                        </div>
                        <p className="text-[9px] text-slate-400 italic pt-1 leading-tight">
                          (Tip: Over 240+ students are registered with unique sequential IDs such as N02630000G through N02630239V. Every single one accepts the portal-wide secure pin <strong className="text-slate-600 whitespace-nowrap font-mono">12345</strong>)
                        </p>
                      </div>

                      <div className="space-y-1 border-t border-slate-100 pt-1.5">
                        <span className="font-extrabold text-[#001f3f] block uppercase tracking-wider text-[9px]">
                          🛡️ Lecturer / Assessor Credentials:
                        </span>
                        <p className="leading-relaxed text-slate-500">
                          To log in to the grading boards and edit course marks, use:
                        </p>
                        <div className="bg-white p-1.5 rounded border border-slate-100 shadow-3xs">
                          <p className="text-[9px]">
                            <span className="font-bold text-slate-700">Staff ID: </span>
                            <span className="font-mono text-[#001f3f] font-bold text-xs">L001</span> (Moyo), <span className="font-mono text-[#001f3f] font-bold text-xs">L002</span> or <span className="font-mono text-[#001f3f] font-bold text-xs">L003</span>
                          </p>
                          <p className="mt-1 text-[9px]">
                            <span className="font-bold text-slate-700">Secret Auth Key: </span>
                            <span className="font-mono text-emerald-700 font-extrabold">staff2026</span> <span className="text-slate-400 text-[8px] font-normal">(or <span className="font-mono text-[9px]">12345</span>)</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CORE INFO SPACES / ACADEMIC MODULES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-center font-extrabold text-2xl text-blue-950 uppercase tracking-wider mb-2">
          Academic Ecosystem at NUST
        </h2>
        <div className="h-[3px] bg-gradient-to-r from-transparent via-[#FFC72C] to-transparent w-48 mx-auto mb-8"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="bg-[#002d62]/10 p-4 rounded-full text-blue-900 mb-4">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-md text-slate-800 uppercase mb-2">STEM Focus Program</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Leading the development of Zimbabwe's smart industries through computing, nuclear science, software research and technological incubation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="bg-[#002d62]/10 p-4 rounded-full text-blue-900 mb-4">
              <Landmark className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-md text-slate-800 uppercase mb-2">Robust Infrastructure</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Equipped with modern computer nodes, physical and chemistry research facilities, state-of-the-art clinics, and student recreational centers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="bg-[#002d62]/10 p-4 rounded-full text-blue-900 mb-4">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-md text-slate-800 uppercase mb-2">Industry Partnerships</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every student undergoes structured industrial attachments with local engineering, financial technology, or clinical laboratories in third-year.
            </p>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS & NEWS SECTION */}
      <section className="bg-slate-100 border-t border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Newspaper className="w-5 h-5 text-blue-900" />
                <h2 className="font-extrabold text-2xl text-slate-900 font-sans uppercase tracking-tight">
                  University Announcements & Bulletins
                </h2>
              </div>
              <p className="text-xs text-slate-500">Official briefs and schedules approved by NUST Senior Management.</p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {['all', 'academic', 'general', 'sports'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition duration-150 uppercase tracking-wider ${
                    selectedCategory === category 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar inside announcements */}
          <div className="bg-white p-3 rounded-lg border border-slate-200 mb-6 flex items-center gap-2 max-w-md shadow-sm">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              className="w-full text-xs focus:outline-none bg-transparent"
              placeholder="Search announcements title or summary..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Announcements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((ann) => (
                <div key={ann.id} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#FFC72C]/70 shadow-sm transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        ann.category === 'academic' ? 'bg-sky-100 text-sky-800' :
                        ann.category === 'sports' ? 'bg-emerald-100 text-emerald-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {ann.category}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono font-medium">{ann.date}</span>
                    </div>
                    <h3 className="font-extrabold text-sm text-slate-900 mb-2 leading-snug line-clamp-1">
                      {ann.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      {ann.summary}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveAnnModal(ann)}
                    className="indigo-btn self-start text-xs font-bold text-blue-900 hover:text-blue-950 flex items-center gap-1 mt-auto hover:translate-x-1 transition-transform"
                  >
                    <span>Read Full Notice Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                <ShieldAlert className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">No matching announcements found.</p>
                <p className="text-[11px] text-slate-400">Try broadening your search or resetting category filters.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER BRANDS */}
      <footer className="bg-[#001730] border-t-4 border-[#FFC72C] text-gray-400 py-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 text-white mb-4">
              <div className="w-8 h-[35px] rounded-lg bg-white border border-[#FFC72C] p-0.5">
                <svg className="w-full h-full" viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Shield background in official blue */}
                  <path d="M 22 10 H 98 V 70 C 98 92 84 107 60 114 C 36 107 22 92 22 70 Z" fill="#52B4E8" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round" />
                  
                  {/* Sunburst (Top-Center) */}
                  <path d="M 60 17 L 62.5 25 L 69.5 20 L 67 27.5 L 75.5 25 L 70.5 31.5 L 78.5 32.5 L 70.5 34.5 L 75.5 41 L 67 38.5 L 69.5 46 L 62.5 41 L 60 49 L 57.5 41 L 50.5 46 L 53 38.5 L 44.5 41 L 49.5 34.5 L 41.5 32.5 L 49.5 31.5 L 44.5 25 L 53 27.5 L 50.5 20 L 57.5 25 Z" fill="#E01E26" stroke="#000000" strokeWidth="0.8" />
                  <circle cx="60" cy="32.5" r="8.5" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
                  
                  {/* White pointing hand detail */}
                  <path d="M 58 39.5 L 62 39.5 L 61 36 L 62.5 35.5 C 63.5 35.5 64 34.5 63.5 33.5 C 63 32.5 62 32.5 61.5 33.5 L 61.5 22 C 61.5 21 59.5 21 59.5 22 L 59.5 33 L 58.5 33 L 58.5 35 C 57.5 35.5 57 36.5 57 37.5 Z" fill="#FFFFFF" stroke="#000000" strokeWidth="0.7" />

                  {/* Crossed Instruments (Behind Cap & Book) */}
                  <path d="M 31 81 L 85 35 L 89 40 L 35 86 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 83 32 L 88 28 C 91 30 91 34 87 36 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 31 82 L 26 86 C 24 83 28 79 31 81 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />

                  <path d="M 32 37 L 82 79 L 86 74 L 36 32 Z" fill="#CBD5E1" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 39 43 L 45 48" stroke="#000000" strokeWidth="2" />
                  <path d="M 75 73 L 81 78" stroke="#000000" strokeWidth="3" />
                  <path d="M 32 37 L 27 33 C 25 35 29 39 32 37 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />

                  {/* Graduation Cap in center */}
                  <path d="M 52 56 L 52 59 Q 60 64 68 59 L 68 56 Z" fill="#1E293B" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 60 47 L 82 54 L 60 61 L 38 54 Z" fill="#111827" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />
                  <ellipse cx="60" cy="54" rx="1.5" ry="1" fill="#FFCB05" />
                  <path d="M 60 54 Q 48 56 44 63" fill="none" stroke="#FFCB05" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M 44 63 L 42 66 L 46 66 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.5" />

                  {/* Open Book */}
                  <path d="M 38 73 Q 49 71 60 76 Q 71 71 82 73 L 82 82 Q 71 80 60 85 Q 49 80 38 82 Z" fill="#15803D" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 39 71 Q 49 69 60 74 Q 71 69 81 71 L 81 79 Q 71 77 60 82 Q 49 77 39 79 Z" fill="#FFD700" stroke="#000000" strokeWidth="0.8" strokeLinejoin="round" />
                  <line x1="60" y1="74" x2="60" y2="82" stroke="#000000" strokeWidth="1" />
                  <path d="M 43 74 Q 49 73 55 75" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                  <path d="M 43 76 L 55 77" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                  <path d="M 65 75 Q 71 73 77 74" fill="none" stroke="#7A6000" strokeWidth="0.7" />
                  <path d="M 65 77 L 77 76" fill="none" stroke="#7A6000" strokeWidth="0.7" />

                  {/* Zimbabwe Wall stone chevrons footer inside the shield */}
                  <path d="M 28 83 C 39 96 50 101 60 113.2 C 70 101 81 96 92 83 Q 60 87 28 83 Z" fill="#FFCB05" stroke="#000000" strokeWidth="1.2" strokeLinejoin="round" />
                  <path d="M 34 88 L 38 92 L 42 88 L 46 92 L 50 88 L 54 92 L 58 88 L 62 92 L 66 88 L 70 92 L 74 88 L 78 92 L 82 88 L 86 92" fill="none" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />
                  <path d="M 40 94 L 44 98 L 48 94 L 52 98 L 56 94 L 60 98 L 64 94 L 68 98 L 72 94 L 76 98 L 80 94" fill="none" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />

                  {/* Motto Ribbon - Scroll below */}
                  <path d="M 28 116 L 16 122 L 22 110 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 16 122 L 30 118 L 30 112 Q 21 115 16 122 Z" fill="#52B4E8" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 92 116 L 104 122 L 98 110 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 104 122 L 90 118 L 90 112 Q 99 115 104 122 Z" fill="#52B4E8" stroke="#000000" strokeWidth="0.8" />
                  <path d="M 28 112 Q 60 119 92 112 L 92 120 Q 60 127 28 120 Z" fill="#84D4FF" stroke="#000000" strokeWidth="1.2" strokeLinejoin="round" />
                  <text x="60" y="118.5" fill="#000000" fontSize="4.8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.3">
                    THINK IN OTHER TERMS
                  </text>
                </svg>
              </div>
              <span className="font-extrabold text-md tracking-wider">NUST ZIMBABWE</span>
            </div>
            <p className="text-[11px] leading-relaxed mb-4">
              The National University of Science and Technology (NUST) was founded in Bulawayo to enhance national scientific capability.
            </p>
            <p className="font-semibold text-white italic">"Think in Other Terms"</p>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Academic Divisions</h4>
            <ul className="space-y-2 text-[11px]">
              <li>• Faculty of Applied Science</li>
              <li>• Faculty of Engineering</li>
              <li>• Faculty of Communication & Info Science</li>
              <li>• Faculty of Environmental Science</li>
              <li>• Faculty of Medicine & Clinical Sciences</li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Quick Links</h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    setLoginTab('student');
                    setLoginError('');
                    setLoginSuccess('');
                    const el = document.getElementById('login-form-area');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-amber-400 transition text-left"
                >
                  • Student Portal Registration Info
                </button>
              </li>
              <li>
                <button 
                  type="button"
                  onClick={() => {
                    setLoginTab('lecturer');
                    setLoginError('');
                    setLoginSuccess('');
                    const el = document.getElementById('login-form-area');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-amber-400 transition text-left text-white font-semibold"
                >
                  • Lecturer Grading Board login
                </button>
              </li>
              <li>• Admissions Office Bulletins</li>
              <li>• Research Repository and Publications</li>
              <li>• Bulawayo Campus Map Locator</li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Official Contact Desk</h4>
            <ul className="space-y-2 text-[11px] text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFC72C]" />
                <span>Gwanda Road, Bulawayo, Zimbabwe</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FFC72C]" />
                <span>+263 292 282842</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FFC72C]" />
                <span>registrar@nust.ac.zw</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 text-center text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} National University of Science and Technology. All Rights Reserved. Bulawayo, Zimbabwe.</p>
          <p className="mt-1">Designed with desktop and mobile access, local grades storage, and interactive student transcripts.</p>
        </div>
      </footer>

      {/* ANNOUNCEMENT DETAILS MODAL */}
      {activeAnnModal && (
        <div className="fixed inset-0 z-50 bg-[#001f3f]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border-t-8 border-[#FFC72C]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase py-0.5 px-2.5 rounded-full bg-blue-100 text-blue-900">
                  {activeAnnModal.category}
                </span>
                <p className="text-[11px] text-slate-400 font-mono mt-1">{activeAnnModal.date}</p>
              </div>
              <button
                onClick={() => setActiveAnnModal(null)}
                className="text-slate-400 hover:text-slate-600 font-black"
              >
                ✕
              </button>
            </div>
            <h3 className="text-lg font-extrabold text-blue-950 mb-3 leading-snug">
              {activeAnnModal.title}
            </h3>
            <div className="h-[2px] bg-slate-100 mb-4" />
            <p className="text-xs text-slate-700 leading-relaxed max-h-64 overflow-y-auto bg-slate-50 p-3 rounded-lg border">
              {activeAnnModal.content}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveAnnModal(null)}
                className="bg-[#001f3f] hover:bg-slate-900 text-[#FFC72C] text-xs font-bold py-2 px-5 rounded-lg transition"
              >
                Close Bulletin Detail
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
