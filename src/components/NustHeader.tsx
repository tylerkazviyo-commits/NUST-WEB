/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, Clock, HelpCircle, Network, LogOut, Award, Menu, X, Globe, UserCheck } from 'lucide-react';

interface NustHeaderProps {
  currentRole: 'student' | 'lecturer' | 'public';
  activeStudentId: string;
  onChangeRole: (role: 'student' | 'lecturer' | 'public') => void;
  studentName?: string;
}

export default function NustHeader({ currentRole, activeStudentId, onChangeRole, studentName }: NustHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="w-full bg-[#001f3f] text-white border-b-4 border-[#FFC72C] shadow-md">
      {/* Top Banner Alert / Quick Specs */}
      <div className="bg-[#001730] text-xs text-gray-300 py-2 px-4 flex flex-col sm:flex-row justify-between items-center border-b border-[#052b53] gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-mono text-[#FFC72C]">
            <Clock className="w-3.5 h-3.5" /> 2026/2027 Academic Year
          </span>
          <span className="hidden md:inline h-3 w-[1px] bg-slate-700">|</span>
          <span className="hidden md:inline bg-[#1e293b] px-2 py-0.5 rounded text-gray-400 font-mono">
            Portal Status: Active
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#about" className="hover:text-white transition flex items-center gap-1 text-[11px]">
            <Globe className="w-3 h-3 text-[#FFC72C]" /> nust.ac.zw
          </a>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5 bg-[#FFC72C] text-[#001f3f] px-2 py-0.5 rounded font-bold text-[10px] uppercase tracking-wider">
            <span>Zimbabwe</span>
          </div>
        </div>
      </div>

      {/* Main Header Brand Layer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* NUST BRANDING EMBLEM */}
        <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => onChangeRole('public')}>
          <div className="relative flex items-center justify-center shrink-0 w-14 h-15 bg-white rounded-xl border-2 border-[#FFC72C] shadow-md p-0.5">
            <svg className="w-full h-full" viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Shield background in official blue */}
              <path d="M 22 10 H 98 V 70 C 98 92 84 107 60 114 C 36 107 22 92 22 70 Z" fill="#52B4E8" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round" />
              
              {/* Sunburst (Top-Center) */}
              <path d="M 60 17 L 62.5 25 L 69.5 20 L 67 27.5 L 75.5 25 L 70.5 31.5 L 78.5 32.5 L 70.5 34.5 L 75.5 41 L 67 38.5 L 69.5 46 L 62.5 41 L 60 49 L 57.5 41 L 50.5 46 L 53 38.5 L 44.5 41 L 49.5 34.5 L 41.5 32.5 L 49.5 31.5 L 44.5 25 L 53 27.5 L 50.5 20 L 57.5 25 Z" fill="#E01E26" stroke="#000000" strokeWidth="0.8" />
              <circle cx="60" cy="32.5" r="8.5" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
              
              {/* White pointing hand detail */}
              <path d="M 58 39.5 L 62 39.5 L 61 36 L 62.5 35.5 C 63.5 35.5 64 34.5 63.5 33.5 C 63 32.5 62 32.5 61.5 33.5 L 61.5 22 C 61.5 21 59.5 21 59.5 22 L 59.5 33 L 58.5 33 L 58.5 35 C 57.5 35.5 57 36.5 57 37.5 Z" fill="#FFFFFF" stroke="#000000" strokeWidth="0.7" />

              {/* Crossed Instruments (Behind Cap & Book) */}
              {/* Rolled Scroll / Scroll Tubes */}
              <path d="M 31 81 L 85 35 L 89 40 L 35 86 Z" fill="#1D4ED8" stroke="#000000" strokeWidth="0.8" />
              <path d="M 83 32 L 88 28 C 91 30 91 34 87 36 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />
              <path d="M 31 82 L 26 86 C 24 83 28 79 31 81 Z" fill="#FFCB05" stroke="#000000" strokeWidth="0.8" />

              {/* Telescope */}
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
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-xl tracking-tight leading-none text-white font-sans">
                NUST
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#FFC72C] font-semibold py-0.5">
                Zimbabwe
              </span>
            </div>
            <h1 className="text-xs text-gray-300 font-medium tracking-wide mt-1 leading-none uppercase">
              National University of Science & Technology
            </h1>
            <p className="text-[10px] text-amber-400/80 italic font-normal tracking-wide mt-0.5 hidden sm:block">
              "Think in Other Terms"
            </p>
          </div>
        </div>

        {/* NAVIGATION LINKS / ACTIONS */}
        <nav className="hidden lg:flex items-center gap-4">
          <button
            id="nav-btn-home"
            onClick={() => onChangeRole('public')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              currentRole === 'public'
                ? 'bg-[#FFC72C] text-[#001f3f] shadow-sm'
                : 'text-gray-200 hover:bg-white/10'
            }`}
          >
            NUST Website Home
          </button>
          <span className="h-6 w-[1px] bg-slate-700"></span>

          <button
            id="nav-btn-student"
            onClick={() => onChangeRole('student')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
              currentRole === 'student'
                ? 'bg-[#FFC72C] text-[#001f3f] shadow-sm'
                : 'text-gray-200 hover:bg-white/10'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Student Portal
          </button>

          <button
            id="nav-btn-lecturer"
            onClick={() => onChangeRole('lecturer')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
              currentRole === 'lecturer'
                ? 'bg-blue-600 text-white shadow-sm border border-blue-400/30'
                : 'text-gray-200 hover:bg-white/10'
            }`}
          >
            <Network className="w-4 h-4" />
            Lecturer / Admin Portal
          </button>
        </nav>

        {/* Header Right Log State or Menu Icon */}
        <div className="flex items-center gap-3">
          {currentRole !== 'public' && (
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs text-slate-300 font-medium">Logged in via SSO</span>
              <span className="text-xs font-bold text-white max-w-[150px] truncate">
                {currentRole === 'student' ? studentName || activeStudentId : 'Dr. S. Moyo (Admin)'}
              </span>
            </div>
          )}

          {currentRole !== 'public' && (
            <button
              onClick={() => onChangeRole('public')}
              className="bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white p-2 rounded-lg transition text-xs flex items-center gap-1.5"
              title="Logout session"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-200 hover:text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE EXPANDED MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#001730] border-t border-slate-800 py-3 px-4 flex flex-col gap-2 shadow-inner">
          <div className="pb-3 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Select Workspace Portal
            </span>
          </div>
          <button
            onClick={() => {
              onChangeRole('public');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold ${
              currentRole === 'public' ? 'bg-[#FFC72C] text-[#001f3f]' : 'text-gray-200 hover:bg-white/5'
            }`}
          >
            NUST Website General Info
          </button>
          <button
            onClick={() => {
              onChangeRole('student');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${
              currentRole === 'student' ? 'bg-[#FFC72C] text-[#001f3f]' : 'text-gray-200 hover:bg-white/5'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Student Login (Portal)
          </button>
          <button
            onClick={() => {
              onChangeRole('lecturer');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${
              currentRole === 'lecturer' ? 'bg-blue-600 text-white' : 'text-gray-200 hover:bg-white/5'
            }`}
          >
            <Network className="w-4 h-4" />
            Admin / Lecturer Portal
          </button>
        </div>
      )}
    </header>
  );
}
