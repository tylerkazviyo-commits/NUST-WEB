/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, Course, StudentMark, Registration, Announcement } from '../types';

const STATIC_STUDENTS: Student[] = [
  {
    id: 'N0264567X',
    name: 'Tyler Kazviyo',
    email: 'tylerkazviyo@gmail.com',
    department: 'Department of Computer Science',
    entryYear: 2024
  },
  {
    id: 'N0264123A',
    name: 'Chipo Moyo',
    email: 'chipo.moyo@student.nust.ac.zw',
    department: 'Department of Computer Science',
    entryYear: 2024
  },
  {
    id: 'N0263987M',
    name: 'Tendai Hove',
    email: 'tendai.hove@student.nust.ac.zw',
    department: 'Department of Computer Science',
    entryYear: 2024
  },
  {
    id: 'N0265112G',
    name: 'Ruvimbo Ndlovu',
    email: 'ruvimbo.ndlovu@student.nust.ac.zw',
    department: 'Department of Electronic Engineering',
    entryYear: 2023
  },
  {
    id: 'N0264005Z',
    name: 'Farai Musekiwa',
    email: 'farai.musekiwa@student.nust.ac.zw',
    department: 'Department of Software Engineering',
    entryYear: 2024
  },
  {
    id: 'N0263889B',
    name: 'Nyasha Sibanda',
    email: 'nyasha.sibanda@student.nust.ac.zw',
    department: 'Department of Computer Science',
    entryYear: 2024
  },
  {
    id: 'N0269931K',
    name: 'Mufaro Gwatidzo',
    email: 'mufaro.g@student.nust.ac.zw',
    department: 'Department of Electronic Engineering',
    entryYear: 2023
  },
  {
    id: 'N0261189H',
    name: 'Sikhulile Nkomo',
    email: 'sikhulile.nkomo@student.nust.ac.zw',
    department: 'Department of Medicine',
    entryYear: 2024
  },
  {
    id: 'N0262104K',
    name: 'Bongani Ndlovu',
    email: 'bongani.ndlovu@student.nust.ac.zw',
    department: 'Department of Anatomy',
    entryYear: 2024
  }
];

export const INITIAL_COURSES: Course[] = [
  // =========================================================================
  // FACULTY OF APPLIED SCIENCE
  // =========================================================================
  // Department of Computer Science (12 Courses)
  { code: 'SCS1101', title: 'Introduction to Computer Science & Notation', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS1201', title: 'Programming Concepts and Development', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS1102', title: 'Mathematical Structures for Computer Science', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS1103', title: 'Operating Systems Concepts & Architecture', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS1105', title: 'Database Languages and Systems', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS1109', title: 'Communication Skills', department: 'Department of Computer Science', credits: 8 },
  { code: 'STE1101', title: 'Professional Ethics and Intellectual Property', department: 'Department of Computer Science', credits: 8 },
  { code: 'SCS2101', title: 'Software Engineering Engineering Methods', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS2206', title: 'Computer Networks & Internet Protocols', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS4101', title: 'Artificial Intelligence & Neural Nets', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS4203', title: 'Computer Security and Cryptography', department: 'Department of Computer Science', credits: 12 },
  { code: 'SCS4207', title: 'Distributed Systems and Cloud Architecture', department: 'Department of Computer Science', credits: 12 },

  // Department of Applied Mathematics (12 Courses)
  { code: 'SMA1101', title: 'Calculus', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA1201', title: 'Linear Algebra', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA1102', title: 'Analytical Geometry & Calculus', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA1204', title: 'Ordinary Differential Equations', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA1103', title: 'Discrete Mathematics', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA2101', title: 'Vector Calculus', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA2103', title: 'Probability Theory & Probability Distributions', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA2204', title: 'Numerical Analysis & Algorithm Theory', department: 'Department of Applied Mathematics', credits: 10 },
  { code: 'SMA4102', title: 'Partial Differential Equations', department: 'Department of Applied Mathematics', credits: 12 },
  { code: 'SMA4105', title: 'Operations Research Techniques', department: 'Department of Applied Mathematics', credits: 12 },
  { code: 'SMA4207', title: 'Mathematical Modelling Prototyping', department: 'Department of Applied Mathematics', credits: 12 },
  { code: 'SMA4210', title: 'Financial Mathematics & Asset Pricing', department: 'Department of Applied Mathematics', credits: 12 },

  // Department of Applied Physics (12 Courses)
  { code: 'SPH1101', title: 'Mechanics & Thermal Physics', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH1201', title: 'Electricity & Magnetism Systems', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH1102', title: 'Waves & Optics', department: 'Department of Applied Physics', credits: 10 },
  { code: 'SPH1204', title: 'Introduction to Modern Physics', department: 'Department of Applied Physics', credits: 10 },
  { code: 'SPH2101', title: 'Quantum Mechanics I', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH2202', title: 'Electromagnetism', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH2105', title: 'Solid State Physics I', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH2206', title: 'Classical Mechanics & Dynamics', department: 'Department of Applied Physics', credits: 10 },
  { code: 'SPH4101', title: 'Statistical Mechanics & Thermodynamics', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH4202', title: 'Nuclear Physics & Particle Physics', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH4105', title: 'Industrial Instrumentation & Measurement', department: 'Department of Applied Physics', credits: 12 },
  { code: 'SPH4209', title: 'Laser Physics & Fiber Optics Technology', department: 'Department of Applied Physics', credits: 12 },

  // Department of Applied Chemistry (12 Courses)
  { code: 'SCH1101', title: 'Organic Chemistry I', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH1201', title: 'Inorganic Chemistry I', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH1102', title: 'Physical Chemistry I', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH1205', title: 'Analytical Chemistry I', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH2101', title: 'Organic Chemistry II & Synthesis', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH2202', title: 'Inorganic Chemistry II & Coordination Chemistry', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH2103', title: 'Physical Chemistry II & Kinetics', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH2204', title: 'Environmental Chemistry & Ecology', department: 'Department of Applied Chemistry', credits: 10 },
  { code: 'SCH4101', title: 'Industrial Chemical Technology & Unit Operations', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH4202', title: 'Polymer Science and Processing', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH4111', title: 'Analytical Spectroscopy Methods', department: 'Department of Applied Chemistry', credits: 12 },
  { code: 'SCH4215', title: 'Quality Assurance & Regulatory Affairs', department: 'Department of Applied Chemistry', credits: 10 },

  // Department of Biology & Biochemistry (12 Courses)
  { code: 'SBB1101', title: 'Cell Biology & Plant Anatomy', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB1201', title: 'Animal Anatomy & Evolution', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB1102', title: 'Biochemistry Basics & Biomolecules', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB1205', title: 'Introduction to Microbiology', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB2101', title: 'Molecular Genetics & Inheritance', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB2202', title: 'Intermediary Metabolism Overview', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB2103', title: 'Plant Physiology & Environmental Adaptation', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB2204', title: 'Analytical Biochemistry Labs', department: 'Department of Biology & Biochemistry', credits: 10 },
  { code: 'SBB4101', title: 'Industrial Biotechnology & Fermentations', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB4202', title: 'Immunology & Vaccine Science', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB4105', title: 'Genetic Engineering & Recombinant DNA', department: 'Department of Biology & Biochemistry', credits: 12 },
  { code: 'SBB4210', title: 'Ecotoxicology & Pollution Biology', department: 'Department of Biology & Biochemistry', credits: 10 },

  // =========================================================================
  // FACULTY OF ENGINEERING
  // =========================================================================
  // Department of Software Engineering (12 Courses)
  { code: 'SEN1101', title: 'Introduction to Software Engineering', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN1201', title: 'Object-Oriented Software Engineering Design', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN1102', title: 'Formal Specification & Logic Systems', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN1103', title: 'Human-Computer Interface Usability Design', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN1105', title: 'Software Requirements Analysis & Spec', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN1109', title: 'System Analysis & Dynamic Design Models', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN2101', title: 'Software Architecture and Patterns', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN2206', title: 'Mobile Applications Engineering Studio', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN4101', title: 'Software Quality Assurance Verification', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN4203', title: 'Software Project Management & Agile Methodologies', department: 'Department of Software Engineering', credits: 12 },
  { code: 'SEN4207', title: 'Cloud Native Software & Edge Architecture', department: 'Department of Software Engineering', credits: 12 },
  { code: 'STE1102', title: 'Professional Ethics for Engineers', department: 'Department of Software Engineering', credits: 8 },

  // Department of Electronic Engineering (12 Courses)
  { code: 'TEE1101', title: 'Introduction to Electronic Engineering', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1202', title: 'Circuit Theory and Semiconductor Devices', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1102', title: 'Engineering Mathematics & Integrals', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1103', title: 'Electromagnetic Field Theory & Waveguides', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1105', title: 'Digital Electronics & Logic Controllers', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1109', title: 'Communication Systems & Modulations', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE1108', title: 'Electronics Workshop Skills & Soldering', department: 'Department of Electronic Engineering', credits: 8 },
  { code: 'TEE2101', title: 'Microprocessors and Assembly Interfaces', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE2206', title: 'Control Systems Engineering & Laplace', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE4101', title: 'Power Electronics Systems & Inverters', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE4203', title: 'Advanced Telecommunications Network Systems', department: 'Department of Electronic Engineering', credits: 12 },
  { code: 'TEE4207', title: 'Embedded Digital Control Systems Programming', department: 'Department of Electronic Engineering', credits: 12 },

  // Department of Civil & Water Engineering (12 Courses)
  { code: 'TCE1101', title: 'Introduction to Civil Engineering Drawing', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE1201', title: 'Engineering Mechanics: Statics', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE1102', title: 'Surveying Field Mechanics I', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE1203', title: 'Engineering Hydrology Fundamentals', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE2101', title: 'Structural Mechanics I & Steel Systems', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE2202', title: 'Fluid Mechanics & Open Channel Flow', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE2105', title: 'Soil Mechanics & Geotechnical Studies', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE2208', title: 'Concrete Materials and Construction', department: 'Department of Civil & Water Engineering', credits: 10 },
  { code: 'TCE4101', title: 'Design of Structural Concrete Elements', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE4202', title: 'Water Supply & Waste Water Engineering', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE4105', title: 'Geotechnical Engineering Foundations', department: 'Department of Civil & Water Engineering', credits: 12 },
  { code: 'TCE4209', title: 'Transportation & Highway Infrastructure', department: 'Department of Civil & Water Engineering', credits: 12 },

  // Department of Industrial & Manufacturing Engineering (12 Courses)
  { code: 'TIE1101', title: 'Introduction to Manufacturing Processes', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE1201', title: 'Engineering Drawing & Solid Modelling', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE1102', title: 'Workshop Practice & Lathe Mechanics', department: 'Department of Industrial & Manufacturing Engineering', credits: 10 },
  { code: 'TIE1204', title: 'Applied Principles of Thermodynamics', department: 'Department="Department of Industrial & Manufacturing Engineering"', credits: 10 },
  { code: 'TIE2101', title: 'Materials Science & Alloy Metallurgy', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE2202', title: 'Manufacturing Operations Scheduling', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE2105', title: 'Machine Design & Gear Assemblies', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE2206', title: 'Quality Assurance & Lean Logistics', department: 'Department of Industrial & Manufacturing Engineering', credits: 10 },
  { code: 'TIE4101', title: 'Computer Aided Design / CAM Robotics', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE4202', title: 'Industrial Automation & PLC Networks', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE4105', title: 'Operations Management & Process Queues', department: 'Department of Industrial & Manufacturing Engineering', credits: 12 },
  { code: 'TIE4209', title: 'Health, Safety & Environmental Management', department: 'Department of Industrial & Manufacturing Engineering', credits: 10 },

  // Department of Chemical Engineering (12 Courses)
  { code: 'TCH1101', title: 'Introduction to Chemical Engineering Processes', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH1201', title: 'Chemical Process Calculations', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH1102', title: 'Thermodynamics for Chemical Systems I', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH1205', title: 'Fluids & Particle Dynamics', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH2101', title: 'Heat Transfer Processes', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH2202', title: 'Mass Transfer & Distillation Operations', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH2103', title: 'Chemical Reaction Engineering Kinetics', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH2206', title: 'Chemical Analytical Lab Skills', department: 'Department of Chemical Engineering', credits: 10 },
  { code: 'TCH4101', title: 'Chemical Plant Design & Economics', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH4202', title: 'Process Control & Dynamic Instrumentation', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH4105', title: 'Bioreactor Design & Enzyme Technologies', department: 'Department of Chemical Engineering', credits: 12 },
  { code: 'TCH4209', title: 'Solid Waste Treatment & Clean Technologies', department: 'Department of Chemical Engineering', credits: 10 },

  // =========================================================================
  // FACULTY OF COMMUNICATION & INFORMATION SCIENCE
  // =========================================================================
  // Department of Information Security (12 Courses)
  { code: 'TIS1101', title: 'Foundations of Information Security', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS1201', title: 'Introduction to Cyber Incident Security', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS1102', title: 'Network Security Fundamentals & VPNs', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS1103', title: 'System Security Hardening & Unix Controls', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS1105', title: 'Ethical Hacking & Penetration Testing', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS1109', title: 'Cryptographic Protocols & Hashing Standards', department: 'Department of Information Security', credits: 8 },
  { code: 'TIS1108', title: 'Digital Forensics & Drive Analysis', department: 'Department of Information Security', credits: 8 },
  { code: 'TIS2101', title: 'Security Risk Management & Audits', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS2206', title: 'Security Architecture Core Engineering', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS4101', title: 'Securing RDBMS & Enterprise Databases', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS4203', title: 'Cyber Law, Ethics & Privacy Frameworks', department: 'Department of Information Security', credits: 12 },
  { code: 'TIS4207', title: 'Incident Response & Disaster Continuity', department: 'Department of Information Security', credits: 12 },

  // Department of Journalism & Media Studies (12 Courses)
  { code: 'IJM1101', title: 'Media Rationale & Introduction to Journalism', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM1201', title: 'News Writing and Reporting Basics', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM1102', title: 'Communication Theory Foundations', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM1205', title: 'Media Ethics & Defamation Laws', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM2101', title: 'Sub-Editing & Print Page Layouts', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM2202', title: 'Radio Broadcasting & Editorial Scripting', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM2103', title: 'Photojournalism & Visual Compositions', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM2204', title: 'Television Production & Film Studies', department: 'Department of Journalism & Media Studies', credits: 10 },
  { code: 'IJM4101', title: 'Investigative Journalism Workshop', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM4202', title: 'Online Journalism & Digital Web Media', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM4105', title: 'Political Economy of Global Mass Media', department: 'Department of Journalism & Media Studies', credits: 12 },
  { code: 'IJM4209', title: 'Niche Reporting & Public Relations Strategy', department: 'Department of Journalism & Media Studies', credits: 10 },

  // Department of Library & Information Science (12 Courses)
  { code: 'ILI1101', title: 'Introduction to Library & Information Services', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI1201', title: 'Information Sources & Academic Literacies', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI1102', title: 'Information Technology Foundations', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI1205', title: 'Classification Shemes & Cataloguing Basics', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI2101', title: 'Information Metadata Extraction Standards', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI2202', title: 'Library Automation & Database Interfaces', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI2103', title: 'Collection Development & Materials Selection', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI2204', title: 'User Studies & Customer Care Systems', department: 'Department of Library & Information Science', credits: 10 },
  { code: 'ILI4101', title: 'Digital Libraries Systems & XML Repositories', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI4202', title: 'Knowledge Management Theories', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI4105', title: 'Academic Research Methodologies', department: 'Department of Library & Information Science', credits: 12 },
  { code: 'ILI4209', title: 'Publishing & Intellectual Rights Laws', department: 'Department of Library & Information Science', credits: 10 },

  // Department of Records & Archives Management (12 Courses)
  { code: 'IRA1101', title: 'Introduction to Records & Registry Systems', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA1201', title: 'Archives Theory & Historical Manuscripts', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA1102', title: 'Systems for Records Management Lifecycle', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA1205', title: 'Preservation and Conservation Materials', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA2101', title: 'Active Records & Registry Administration', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA2202', title: 'Electronic Records Management Engineering (ERM)', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA2103', title: 'Historical Archives Cataloguing & Description', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA2204', title: 'Oral History Collections & Transcription', department: 'Department of Records & Archives Management', credits: 10 },
  { code: 'IRA4101', title: 'Metadata Standards for Archives', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA4202', title: 'Legal & Ethical Aspects of Public Records', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA4105', title: 'Access & Reference Services for Archivists', department: 'Department of Records & Archives Management', credits: 12 },
  { code: 'IRA4209', title: 'Business Records Management Operations', department: 'Department of Records & Archives Management', credits: 10 },

  // =========================================================================
  // FACULTY OF COMMERCE
  // =========================================================================
  // Department of Accounting (12 Courses)
  { code: 'CAC1101', title: 'Financial Accounting Principle I', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC1201', title: 'Introduction to Cost Theory & Accounting', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC1102', title: 'Business Law Foundations I', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC1205', title: 'Introduction to Microeconomics', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC2101', title: 'Financial Accounting Principle II', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC2202', title: 'Management Accounting Decisions', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC2103', title: 'Zimbabwe Taxation Rationale and Systems', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC2204', title: 'Audit Process Mechanics and Reporting I', department: 'Department of Accounting', credits: 10 },
  { code: 'CAC4101', title: 'Advanced Financial Accounting Standard (IFRS)', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC4202', title: 'Corporate Governance & Auditing Practice', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC4111', title: 'Advanced Strategic Management Accounting', department: 'Department of Accounting', credits: 12 },
  { code: 'CAC4215', title: 'Public Sector Accounting & Budgets', department: 'Department of Accounting', credits: 10 },

  // Department of Finance (12 Courses)
  { code: 'CFI1101', title: 'Introduction to Financial Analytics', department: 'Department of Finance', credits: 12 },
  { code: 'CFI1201', title: 'Business Mathematics & Projections', department: 'Department of Finance', credits: 12 },
  { code: 'CFI1102', title: 'Macroeconomics Core Principles', department: 'Department of Finance', credits: 12 },
  { code: 'CFI1205', title: 'Financial Markets and Financial Institutions', department: 'Department of Finance', credits: 12 },
  { code: 'CFI2101', title: 'Corporate Finance I: Long-Term Decisions', department: 'Department of Finance', credits: 12 },
  { code: 'CFI2202', title: 'Investment Analysis & Stock Portfolios', department: 'Department of Finance', credits: 12 },
  { code: 'CFI2103', title: 'Quantitative Methods for Finance Analysts', department: 'Department of Finance', credits: 12 },
  { code: 'CFI2204', title: 'International Financial Statement Review', department: 'Department of Finance', credits: 10 },
  { code: 'CFI4101', title: 'Corporate Finance II: Advanced Valuation', department: 'Department of Finance', credits: 12 },
  { code: 'CFI4202', title: 'Financial Derivatives & Option Pricing', department: 'Department of Finance', credits: 12 },
  { code: 'CFI4105', title: 'Financial Risk Management Modeling', department: 'Department of Finance', credits: 12 },
  { code: 'CFI4209', title: 'Real Estate Finance & Project Appraisals', department: 'Department of Finance', credits: 10 },

  // Department of Business Management (12 Courses)
  { code: 'CBM1101', title: 'Principles of General Management', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM1201', title: 'Introduction to Business Law', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM1102', title: 'Foundational Business Communication', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM1205', title: 'Commercial Information Systems Basics', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM2101', title: 'Organizational Behavior Dynamics', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM2202', title: 'Human Resources Management Practice', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM2103', title: 'Operations Management Strategies', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM2204', title: 'Purchasing & Materials Administration', department: 'Department of Business Management', credits: 10 },
  { code: 'CBM4101', title: 'Strategic Planning and Management', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM4202', title: 'Entrepreneurship & Small Enterprise Growth', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM4105', title: 'Change Management & Corporate Agility', department: 'Department of Business Management', credits: 12 },
  { code: 'CBM4209', title: 'International Business Systems Logistics', department: 'Department of Business Management', credits: 10 },

  // Department of Marketing (12 Courses)
  { code: 'CMK1101', title: 'Introduction to Marketing & Branding', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK1201', title: 'Consumer Behavior Analytics', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK1102', title: 'Introductory Principles of Media Selling', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK1205', title: 'E-Commerce Marketing Core Concepts', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK2101', title: 'Product & Brand Performance Management', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK2202', title: 'Services Marketing Administration', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK2103', title: 'Public Relations and Strategic Image', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK2204', title: 'Advertising Media Design & Operations', department: 'Department of Marketing', credits: 10 },
  { code: 'CMK4101', title: 'Strategic Marketing Planning & Budgets', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK4202', title: 'Digital & Social Media Marketing Studio', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK4105', title: 'Global & Export Marketing Operations', department: 'Department of Marketing', credits: 12 },
  { code: 'CMK4209', title: 'Marketing Research Project Methodologies', department: 'Department of Marketing', credits: 10 },

  // =========================================================================
  // FACULTY OF ENVIRONMENTAL SCIENCE
  // =========================================================================
  // Department of Architecture (12 Courses)
  { code: 'AAR1101', title: 'Architectural Design Studio I', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR1201', title: 'History of Global Building Architecture', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR1102', title: 'Visual Studies & Architectural Sketching', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR1205', title: 'Building Materials Science & Concrete', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR2101', title: 'Architectural Design Studio II', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR2202', title: 'Building Climatology & Environment Controls', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR2103', title: 'Structural Systems & Frame Designs', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR2204', title: 'Computer Aided Drafting CAD & BIM 3D', department: 'Department of Architecture', credits: 10 },
  { code: 'AAR4101', title: 'Architectural Design Studio IV: Complex', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR4202', title: 'Urban Planning Core Theories', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR4105', title: 'Construction Detailing & Project Specs', department: 'Department of Architecture', credits: 12 },
  { code: 'AAR4209', title: 'Professional Architectural Practice Laws', department: 'Department of Architecture', credits: 10 },

  // Department of Quantity Surveying (12 Courses)
  { code: 'AQS1101', title: 'Introduction to Quantity Surveying Core', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS1201', title: 'Building Measurement & Calculations I', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS1102', title: 'Building Materials & Finish Systems', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS1205', title: 'Construction Economics Foundations', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS2101', title: 'Building Measurement & Calculations II', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS2202', title: 'Structural Concrete Cost Estimating', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS2103', title: 'Civil Engineering Quantities Estimating', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS2204', title: 'Constitutional Building Law and Acts', department: 'Department of Quantity Surveying', credits: 10 },
  { code: 'AQS4101', title: 'Advanced Estimating & Construction Pricing', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS4202', title: 'Standard Standard Tendering Methods', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS4105', title: 'Project Management & Financial Controls', department: 'Department of Quantity Surveying', credits: 12 },
  { code: 'AQS4209', title: 'Arbitration and Dispute Settement Codes', department: 'Department of Quantity Surveying', credits: 10 },

  // Department of Forest Resources & Wildlife (12 Courses)
  { code: 'AFW1101', title: 'Introduction to Forest Ecology Sciences', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW1201', title: 'Introduction to Key Wildlife Biology', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW1102', title: 'Plant Systematics and Taxonomy Basics', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW1205', title: 'Soil Science for Ecosystem Managers', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW2101', title: 'Silviculture Principles and Systems', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW2202', title: 'Wildlife Management Techniques & Tagging', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW2103', title: 'GIS & Satellite Remote Sensing Methods', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW2204', title: 'Forest Mensuration & Reforestation', department: 'Department of Forest Resources & Wildlife', credits: 10 },
  { code: 'AFW4101', title: 'Ecosystems & Nature Reserve Planning', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW4202', title: 'Range Management & Grassland Care', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW4105', title: 'Ecotourism & Local Community Benefits', department: 'Department of Forest Resources & Wildlife', credits: 12 },
  { code: 'AFW4209', title: 'Environmental Impact Assessment Methods', department: 'Department of Forest Resources & Wildlife', credits: 10 },

  // =========================================================================
  // FACULTY OF MEDICINE & CLINICAL SCIENCES
  // =========================================================================
  // Department of Medicine (12 Courses)
  { code: 'MMD1101', title: 'Basic Medical Biochemistry Concepts', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD1201', title: 'Principles of Medical Sociology & Care', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD1102', title: 'Cell Structural Biology Basics', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD1205', title: 'Basic Embryology & Tissue Structures', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD2101', title: 'Pathology Principles and Systemic Disease', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD2202', title: 'Medical General Microbiology & Infection', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD2103', title: 'Introductory Pharmacology Systems', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD2204', title: 'Epidemiology Frameworks & Statistics', department: 'Department of Medicine', credits: 10 },
  { code: 'MMD4101', title: 'Internal Medicine Principles I', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD4202', title: 'General Surgery & Trauma Operations', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD4105', title: 'Obstetrics & Gynaecological Practices', department: 'Department of Medicine', credits: 12 },
  { code: 'MMD4210', title: 'Paediatrics, Neonatology & Child Growth', department: 'Department of Medicine', credits: 10 },

  // Department of Anatomy (12 Courses)
  { code: 'MAN1101', title: 'Gross Anatomy I: Upper & Lower Limbs', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN1201', title: 'Gross Anatomy II: Thorax & Abdomen', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN1102', title: 'Microscopic Anatomy & Histological Systems', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN1205', title: 'General Developmental Embryology I', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN2101', title: 'Gross Anatomy III: Head, Neck & Spine', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN2202', title: 'Neuroanatomy: Brain & Central Nervous System', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN2103', title: 'Histology & Advanced Organ Organelles', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN2204', title: 'Clinical Anatomy & Surgical Interventions', department: 'Department of Anatomy', credits: 10 },
  { code: 'MAN4101', title: 'Physical Anthropology & Human Evolution', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN4202', title: 'Cell Biology & Electron Microscopic Work', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN4105', title: 'Forensic Osteology & Bone Identification', department: 'Department of Anatomy', credits: 12 },
  { code: 'MAN4210', title: 'Advanced Research Techniques in Anatomy', department: 'Department of Anatomy', credits: 10 },

  // Department of Physiology (12 Courses)
  { code: 'MPY1101', title: 'Introduction to Cell Physiology Systems', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY1201', title: 'Cardiovascular & Respiratory Systems', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY1102', title: 'Gastrointestinal & Renal Function', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY1205', title: 'Endocrine & System Reproductive Control', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY2101', title: 'Nerve & Muscle Electrophysiology Basics', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY2202', title: 'Central Nervous System Sensory Physics', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY2103', title: 'Environmental & Altitude Physiology Adapt', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY2204', title: 'Fluid Electrolyte & Acid-Base Equilibrium', department: 'Department of Physiology', credits: 10 },
  { code: 'MPY4101', title: 'Cardiovascular Regulation Research Project', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY4202', title: 'Clinical Pathophysiology Systems I', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY4105', title: 'Advanced Cellular Signal Transduction', department: 'Department of Physiology', credits: 12 },
  { code: 'MPY4210', title: 'Pharmacological Agents and Systems Physic', department: 'Department of Physiology', credits: 10 }
];

const studentTemplateCodesMap = (studentId: string, codes: string[]): Registration[] => {
  return codes.map((code, idx) => ({
    id: `${studentId}_${code}`,
    studentId,
    courseCode: code,
    semester: idx < 6 ? 'Semester 1 - 2025/2026' : 'Semester 2 - 2025/2026'
  }));
};

const STATIC_REGISTRATIONS: Registration[] = [
  // Student 1: Tyler Kazviyo (N0264567X)
  ...studentTemplateCodesMap('N0264567X', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 2: Chipo Moyo (N0264123A)
  ...studentTemplateCodesMap('N0264123A', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 3: Tendai Hove (N0263987M)
  ...studentTemplateCodesMap('N0263987M', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 4: Ruvimbo Ndlovu (N0265112G)
  ...studentTemplateCodesMap('N0265112G', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 5: Farai Musekiwa (N0264005Z)
  ...studentTemplateCodesMap('N0264005Z', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 6: Nyasha Sibanda (N0263889B)
  ...studentTemplateCodesMap('N0263889B', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 7: Mufaro Gwatidzo (N0269931K)
  ...studentTemplateCodesMap('N0269931K', [
    'SCS1101', 'SCS1201', 'SCS1102', 'SCS1103', 'SCS1105', 'SCS1109',
    'SCS2101', 'SMA1101', 'SMA1201', 'SCS4101', 'SCS4203', 'STE1101'
  ]),

  // Student 8: Sikhulile Nkomo (N0261189H) - Registered for 6 Medicine courses
  ...[
    'MMD1101', 'MMD1201', 'MMD1102', 'MMD1205', 'MMD2101', 'MMD2202'
  ].map(code => ({
    id: `N0261189H_${code}`,
    studentId: 'N0261189H',
    courseCode: code,
    semester: 'Semester 1 - 2025/2026'
  })),

  // Student 9: Bongani Ndlovu (N0262104K) - Registered for 6 Anatomy courses
  ...[
    'MAN1101', 'MAN1201', 'MAN1102', 'MAN1205', 'MAN2101', 'MAN2202'
  ].map(code => ({
    id: `N0262104K_${code}`,
    studentId: 'N0262104K',
    courseCode: code,
    semester: 'Semester 1 - 2025/2026'
  }))
];

const STATIC_MARKS: StudentMark[] = [
  // ==========================================
  // STUDENT 1: Tyler Kazviyo (N0264567X)
  // STATUS: Pass 11, Carry 1 (SMA1201 is 42) => PROCEED WITH CARRIES
  // ==========================================
  { studentId: 'N0264567X', courseCode: 'SCS1101', mark: 78, comment: 'Excellent technical capability and thorough research documentation. Keep it up!', lastUpdated: '2026-05-20T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0264567X', courseCode: 'SCS1201', mark: 85, comment: 'Exceptional programming and problem-solving skills shown in the group project.', lastUpdated: '2026-05-21T08:00:00Z', updatedBy: 'Prof. T. Nyathi' },
  { studentId: 'N0264567X', courseCode: 'SCS2101', mark: 72, comment: 'Very proactive software architecture design. Report was very well structured.', lastUpdated: '2026-05-22T11:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264567X', courseCode: 'SMA1101', mark: 60, comment: 'Showed decent performance overall. Work on integration concepts.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0264567X', courseCode: 'SMA1201', mark: 45, comment: 'Failed to grasp fundamental abstract structures. Carry forward this module.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' }, // Fail / Carry 1
  { studentId: 'N0264567X', courseCode: 'SCS4101', mark: 75, comment: 'Brilliant mini-project on deep neural networks.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0264567X', courseCode: 'SCS4203', mark: 88, comment: 'Strong performance across theoretical and practical cryptography sheets.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0264567X', courseCode: 'SCS1102', mark: 67, comment: 'Consistent contributions to discrete mathematics workshops.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264567X', courseCode: 'SCS1103', mark: 59, comment: 'Satisfactory implementation of the multithreading simulation assignment.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0264567X', courseCode: 'SCS1105', mark: 81, comment: 'Demonstrated superb database design and query optimization skills.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264567X', courseCode: 'SCS1109', mark: 72, comment: 'Confident presentation and articulative style in public speaking panels.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264567X', courseCode: 'STE1101', mark: 90, comment: 'Flawless analysis of computer ethics dilemmas. Excellent essays.', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' },

  // ==========================================
  // STUDENT 2: Chipo Moyo (N0264123A)
  // STATUS: 11 passed, 1 pending (STE1101 is null) => INCOMPLETE / PENDING MARKS
  // ==========================================
  { studentId: 'N0264123A', courseCode: 'SCS1101', mark: 64, comment: 'Good understanding. Needs slightly more practical application in assignments.', lastUpdated: '2026-05-18T14:30:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0264123A', courseCode: 'SCS1201', mark: 70, comment: 'Solid submission, demonstrates deep logic. Missed a few edge cases in testing.', lastUpdated: '2026-05-21T08:15:00Z', updatedBy: 'Prof. T. Nyathi' },
  { studentId: 'N0264123A', courseCode: 'SCS2101', mark: 61, comment: 'Standard code standards followed. Good architectural design report.', lastUpdated: '2026-05-22T11:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264123A', courseCode: 'SMA1101', mark: 68, comment: 'Strong performance in partial integration modules.', lastUpdated: '2026-05-15T09:12:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0264123A', courseCode: 'SMA1201', mark: 55, comment: 'Improved significantly in the second half of the module.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0264123A', courseCode: 'SCS4101', mark: 80, comment: 'Good machine learning workflow report. Well validated models.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0264123A', courseCode: 'SCS4203', mark: 77, comment: 'Satisfactory crypto practical results.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0264123A', courseCode: 'SCS1102', mark: 52, comment: 'Needs to review propositional logic proofs. Barely passed.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264123A', courseCode: 'SCS1103', mark: 66, comment: 'Good command over Unix scheduling systems.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0264123A', courseCode: 'SCS1105', mark: 73, comment: 'Solid SQL skills.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264123A', courseCode: 'SCS1109', mark: 58, comment: 'Technical writing reports were moderately well-composed.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0264123A', courseCode: 'STE1101', mark: null, comment: '', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' }, // Pending

  // ==========================================
  // STUDENT 3: Tendai Hove (N0263987M)
  // STATUS: 8 passed, 4 failed => >3 carries (4 carries) => REPEAT THE YEAR
  // ==========================================
  { studentId: 'N0263987M', courseCode: 'SCS1101', mark: 48, comment: 'Critical concepts missed in final exam. Referred to carry.', lastUpdated: '2026-05-19T09:12:00Z', updatedBy: 'Dr. S. Moyo' }, // Carry 1
  { studentId: 'N0263987M', courseCode: 'SCS1201', mark: 42, comment: 'Struggled with syntax patterns and loop recursion. Carry forward.', lastUpdated: '2026-05-21T08:15:00Z', updatedBy: 'Prof. T. Nyathi' }, // Carry 2
  { studentId: 'N0263987M', courseCode: 'SCS2101', mark: 56, comment: 'Participated fine in teams but needs custom code depth.', lastUpdated: '2026-05-22T11:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0263987M', courseCode: 'SMA1101', mark: 44, comment: 'Calculus mechanics was weak. Carry forward.', lastUpdated: '2026-05-15T09:12:00Z', updatedBy: 'Dr. J. Noko' }, // Carry 3
  { studentId: 'N0263987M', courseCode: 'SMA1201', mark: 41, comment: 'Struggled on vector space equations. Carry forward.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' }, // Carry 4
  { studentId: 'N0263987M', courseCode: 'SCS4101', mark: 55, comment: 'Passes, but struggles are evident in math models.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0263987M', courseCode: 'SCS4203', mark: 60, comment: 'Moderate performance in crypto assignments.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0263987M', courseCode: 'SCS1102', mark: 50, comment: 'Exactly boundary pass of 50%.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0263987M', courseCode: 'SCS1103', mark: 51, comment: 'Needs to review memory models but passes.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0263987M', courseCode: 'SCS1105', mark: 53, comment: 'Basic queries are fine, advanced queries are unstable.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0263987M', courseCode: 'SCS1109', mark: 55, comment: 'Average writing style. Adequate presentation.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0263987M', courseCode: 'STE1101', mark: 50, comment: 'ethics values basic recognition.', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' },

  // ==========================================
  // STUDENT 4: Ruvimbo Ndlovu (N0265112G)
  // STATUS: 12 passed => PROCEED TO NEXT YEAR
  // ==========================================
  { studentId: 'N0265112G', courseCode: 'SCS1101', mark: 83, comment: 'Outstanding performance!', lastUpdated: '2026-05-18T14:30:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0265112G', courseCode: 'SCS1201', mark: 89, comment: 'High analytical capabilities in programming.', lastUpdated: '2026-05-21T08:15:00Z', updatedBy: 'Prof. T. Nyathi' },
  { studentId: 'N0265112G', courseCode: 'SCS2101', mark: 80, comment: 'Wonderful systems designer.', lastUpdated: '2026-05-22T11:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0265112G', courseCode: 'SMA1101', mark: 77, comment: 'Splendid mathematical aptitude.', lastUpdated: '2026-05-15T09:12:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0265112G', courseCode: 'SMA1201', mark: 81, comment: 'Very fluent with matrices and spaces.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0265112G', courseCode: 'SCS4101', mark: 92, comment: 'Incredible neural network training outcomes.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0265112G', courseCode: 'SCS4203', mark: 85, comment: 'Highly secure hashing algorithm practical submission.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0265112G', courseCode: 'SCS1102', mark: 79, comment: 'Brilliant assignments proofs.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0265112G', courseCode: 'SCS1103', mark: 84, comment: 'Superb scheduling model simulations.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0265112G', courseCode: 'SCS1105', mark: 88, comment: 'Excellent database layouts.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0265112G', courseCode: 'SCS1109', mark: 79, comment: 'Great rapport and presentation values.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0265112G', courseCode: 'STE1101', mark: 86, comment: 'Insightful understanding of ethical theories.', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' },

  // ==========================================
  // STUDENT 5: Farai Musekiwa (N0264005Z)
  // STATUS: 4 passed, 8 failed => Passed 4 (between 3 and 5) => CHANGE PROGRAM
  // ==========================================
  { studentId: 'N0264005Z', courseCode: 'SCS1101', mark: 35, comment: 'Heavy comprehension gaps seen. Carry forward.', lastUpdated: '2026-05-18T14:30:00Z', updatedBy: 'Dr. S. Moyo' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS1201', mark: 30, comment: 'Weak coding efforts. Repeated assignments failed.', lastUpdated: '2026-05-21T08:15:00Z', updatedBy: 'Prof. T. Nyathi' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS2101', mark: 58, comment: 'Clear efforts but group coordination could be smoother.', lastUpdated: '2026-05-22T11:10:00Z', updatedBy: 'Mrs. L. Dube' }, // P1
  { studentId: 'N0264005Z', courseCode: 'SMA1101', mark: 22, comment: 'Abandoned tests. Carry forward.', lastUpdated: '2026-05-15T09:12:00Z', updatedBy: 'Dr. J. Noko' }, // F
  { studentId: 'N0264005Z', courseCode: 'SMA1201', mark: 15, comment: 'Non-attendance. Carry forward.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS4101', mark: 45, comment: 'Failed final theory paper.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS4203', mark: 31, comment: ' cryptography failed concepts.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS1102', mark: 29, comment: 'mathematical structures failed.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' }, // F
  { studentId: 'N0264005Z', courseCode: 'SCS1103', mark: 50, comment: 'Adequate minimal effort in kernel configs.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' }, // P2
  { studentId: 'N0264005Z', courseCode: 'SCS1105', mark: 55, comment: 'SQL work is passable.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' }, // P3
  { studentId: 'N0264005Z', courseCode: 'SCS1109', mark: 51, comment: 'Spoke fine. Passes on baseline.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' }, // P4
  { studentId: 'N0264005Z', courseCode: 'STE1101', mark: 40, comment: 'Ethics exam was sub-par. Failed.', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' }, // F

  // ==========================================
  // STUDENT 6: Nyasha Sibanda (N0263889B)
  // STATUS: 1 passed, 11 failed => Passed < 3 => WAIT 2 YEARS BEFORE RE-ENROLLMENT
  // ==========================================
  { studentId: 'N0263889B', courseCode: 'SCS1101', mark: 45, comment: 'borderline failed', lastUpdated: '2026-05-25T00:00:00Z', updatedBy: 'Dr. S. Moyo' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS1201', mark: 34, comment: 'unstable loop logic', lastUpdated: '2026-05-25T00:00:00Z', updatedBy: 'Prof. T. Nyathi' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS2101', mark: 21, comment: 'extreme lack of focus', lastUpdated: '2026-05-25T00:00:00Z', updatedBy: 'Mrs. L. Dube' }, // F
  { studentId: 'N0263889B', courseCode: 'SMA1101', mark: 11, comment: 'did not write', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Dr. J. Noko' }, // F
  { studentId: 'N0263889B', courseCode: 'SMA1201', mark: 15, comment: 'abandoned courses', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS4101', mark: 55, comment: 'Somehow pulled off a pass in this specific paper.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' }, // Passed 1
  { studentId: 'N0263889B', courseCode: 'SCS4203', mark: 12, comment: 'did not show up', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS1102', mark: 18, comment: 'totally missed logic values', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS1103', mark: 42, comment: 'kernel programming failed', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS1105', mark: 39, comment: 'failed relational schemas', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' }, // F
  { studentId: 'N0263889B', courseCode: 'SCS1109', mark: 44, comment: 'communication block miss', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' }, // F
  { studentId: 'N0263889B', courseCode: 'STE1101', mark: 48, comment: 'ethics fail close boundary', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' }, // F

  // ==========================================
  // STUDENT 7: Mufaro Gwatidzo (N0269931K)
  // STATUS: 11 passed, 1 pending (SMA1101 is null) => INCOMPLETE / PENDING MARKS
  // ==========================================
  { studentId: 'N0269931K', courseCode: 'SCS1101', mark: 72, comment: 'Solid theory.', lastUpdated: '2026-05-18T14:30:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0269931K', courseCode: 'SCS1201', mark: 78, comment: 'Coding values are high.', lastUpdated: '2026-05-21T08:15:00Z', updatedBy: 'Prof. T. Nyathi' },
  { studentId: 'N0269931K', courseCode: 'SCS2101', mark: 67, comment: 'Passes fine with teamwork.', lastUpdated: '2026-05-22T11:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0269931K', courseCode: 'SMA1101', mark: null, comment: '', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Dr. J. Noko' }, // Pending
  { studentId: 'N0269931K', courseCode: 'SMA1201', mark: 60, comment: 'Good matrix solutions.', lastUpdated: '2026-05-15T09:00:00Z', updatedBy: 'Dr. J. Noko' },
  { studentId: 'N0269931K', courseCode: 'SCS4101', mark: 70, comment: 'AI assignments solid.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0269931K', courseCode: 'SCS4203', mark: 80, comment: 'Crypto code works nicely.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Prof. J. Phiri' },
  { studentId: 'N0269931K', courseCode: 'SCS1102', mark: 65, comment: 'Logic proofs logical.', lastUpdated: '2026-05-25T11:44:27Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0269931K', courseCode: 'SCS1103', mark: 68, comment: 'Threading model correct.', lastUpdated: '2026-05-23T10:00:00Z', updatedBy: 'Dr. S. Moyo' },
  { studentId: 'N0269931K', courseCode: 'SCS1105', mark: 74, comment: 'RDBMS concepts correct.', lastUpdated: '2026-05-24T12:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0269931K', courseCode: 'SCS1109', mark: 61, comment: 'Good speech presentation.', lastUpdated: '2026-05-22T14:00:00Z', updatedBy: 'Mrs. L. Dube' },
  { studentId: 'N0269931K', courseCode: 'STE1101', mark: 66, comment: 'Professional values detailed.', lastUpdated: '2026-05-24T16:00:00Z', updatedBy: 'Prof. T. Nyathi' }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Registration Deadline Extension for Semester 1 - 2026/2027 Academic Year',
    category: 'academic',
    date: '2026-05-20',
    summary: 'The Registrar of Academic Affairs wishes to inform all undergraduate and post-graduate students that registration has been extended.',
    content: 'Following numerous appeals from student bodies, the registration deadline has been extended to Friday, 5th June 2026. Students who have not finalized payment of at least 60% of tuition fees are encouraged to negotiate payment plans at the Bursars Department before seeking academic registration.'
  },
  {
    id: 'ann-2',
    title: 'NUST Annual International Research Symposium',
    category: 'general',
    date: '2026-05-15',
    summary: 'Theme: "Think in Other Terms: Innovating for Sustainable Industrial Development and Technological Progress."',
    content: 'The Faculty of Applied Sciences in conjunction with local industries invites abstract submissions for the NUST Annual International Research Symposium scheduled to take place at the Delta Lecture Theatre from July 14-16, 2026. Presentation submissions close on June 15th.'
  },
  {
    id: 'ann-3',
    title: 'Block Release and Parallel Classes Timetables Released',
    category: 'academic',
    date: '2026-04-28',
    summary: 'The examination and contact classes timetables for block release groups have been uploaded to respective department noticeboards.',
    content: 'All block release classes for computer science, statistics, information security and engineering are urged to download the scheduling rosters. Contact sessions begin on Saturday, May 30, at 0800hrs exactly. Attendance is mandatory.'
  },
  {
    id: 'ann-4',
    title: 'NUST Sports Varsity Qualifiers and Trials',
    category: 'sports',
    date: '2026-05-12',
    summary: 'Join the NUST Golden Shuttles and NUST football squads. Recruits and trial dates are active now.',
    content: 'Annual sports tryouts will take place at the NUST Sports Grounds and Squash courts on Wednesday, June 3rd. We are scouting for athletic talent, particularly in basketball, tennis, volleyball, and hockey.'
  }
];

export function getNustGrade(mark: number | null): { grade: string; division: string; color: string; bg: string } {
  if (mark === null) return { grade: 'Pending', division: 'Result Outstanding', color: 'text-amber-600', bg: 'bg-amber-100' };
  if (mark >= 75) return { grade: '1', division: 'First Division', color: 'text-emerald-70 border-emerald-200', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' };
  if (mark >= 65) return { grade: '2.1', division: 'Upper Second Division', color: 'text-blue-70 border-blue-200', bg: 'bg-blue-50 border-blue-200 text-blue-700' };
  if (mark >= 55) return { grade: '2.2', division: 'Lower Second Division', color: 'text-indigo-70 border-indigo-200', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700' };
  if (mark >= 50) return { grade: '3', division: 'Pass Division', color: 'text-amber-70 border-amber-200', bg: 'bg-amber-50 border-amber-200 text-amber-700' };
  return { grade: 'F', division: 'Fail', color: 'text-red-70 border-red-200', bg: 'bg-red-50 border-red-200 text-red-700' };
}

export interface AcademicProgressionResult {
  code: 'PROCEED' | 'PROCEED_WITH_CARRIES' | 'REPEAT_YEAR' | 'CHANGE_PROGRAM' | 'SUSPENDED_2_YEARS' | 'INCOMPLETE';
  badgeBg: string;
  badgeText: string;
  title: string;
  explanation: string;
  passedCount: number;
  failedCount: number;
  carryCount: number;
  pendingCount: number;
}

export const FACULTY_DEPARTMENTS: { [faculty: string]: string[] } = {
  'Faculty of Applied Science': [
    'Department of Computer Science',
    'Department of Applied Mathematics',
    'Department of Applied Physics',
    'Department of Applied Chemistry',
    'Department of Biology & Biochemistry'
  ],
  'Faculty of Engineering': [
    'Department of Software Engineering',
    'Department of Electronic Engineering',
    'Department of Civil & Water Engineering',
    'Department of Industrial & Manufacturing Engineering',
    'Department of Chemical Engineering'
  ],
  'Faculty of Communication & Info Science': [
    'Department of Information Security',
    'Department of Journalism & Media Studies',
    'Department of Library & Information Science',
    'Department of Records & Archives Management'
  ],
  'Faculty of Commerce': [
    'Department of Accounting',
    'Department of Finance',
    'Department of Business Management',
    'Department of Marketing'
  ],
  'Faculty of Environmental Science': [
    'Department of Architecture',
    'Department of Quantity Surveying',
    'Department of Forest Resources & Wildlife'
  ],
  'Faculty of Medicine & Clinical Sciences': [
    'Department of Medicine',
    'Department of Anatomy',
    'Department of Physiology'
  ]
};

export function getFacultyByDepartment(department: string): string {
  for (const [faculty, depts] of Object.entries(FACULTY_DEPARTMENTS)) {
    if (depts.includes(department)) {
      return faculty;
    }
  }
  return 'Faculty of Applied Science';
}

export function calculateAcademicProgression(studentId: string, marks: StudentMark[], currentYearCourses: string[]): AcademicProgressionResult {
  const validCourseCodes = new Set(INITIAL_COURSES.map(c => c.code));
  
  // Filter registered courses to only include valid course codes
  const registeredValidCourses = currentYearCourses.filter(code => validCourseCodes.has(code));
  
  let passedCount = 0;
  let failedCount = 0;
  let pendingCount = 0;
  let carryCount = 0;

  // Evaluate every registered valid course
  registeredValidCourses.forEach(courseCode => {
    const record = marks.find(m => m.studentId === studentId && m.courseCode === courseCode);
    if (!record || record.mark === null) {
      pendingCount++;
    } else if (record.mark >= 50) {
      passedCount++;
    } else {
      failedCount++;
      carryCount++;
    }
  });

  // Calculate missing registrations from total of 12 (full academic year expectation)
  const missingCount = Math.max(0, 12 - registeredValidCourses.length);
  pendingCount += missingCount;

  // If there are pending marks, the decision is technically "Pending" or Incomplete
  if (pendingCount > 0 && passedCount < 9) {
    // Wait, let's see if the student already failed enough that they must repeat, but generally let's declare "INCOMPLETE"
    return {
      code: 'INCOMPLETE',
      badgeBg: 'bg-amber-100 text-amber-900 border border-amber-300',
      badgeText: 'RESULTS INCOMPLETE',
      title: 'Incomplete Semester Results',
      explanation: `Currently has ${pendingCount} pending/ungraded course(s). Academic decision will finalize once all 12 courses are graded.`,
      passedCount,
      failedCount,
      carryCount,
      pendingCount
    };
  }

  // Once all are graded (or if student has passed 9+ which allows progression even with some pending):
  if (passedCount >= 9) {
    if (carryCount === 0) {
      return {
        code: 'PROCEED',
        badgeBg: 'bg-emerald-100 text-emerald-900 border border-emerald-300',
        badgeText: 'PROCEED TO NEXT YEAR',
        title: 'Clear Proceed (Pass)',
        explanation: `Excellent performance! Passed ${passedCount} out of 12 courses. Eligible to proceed cleanly to the next academic level without any outstanding carries.`,
        passedCount,
        failedCount,
        carryCount,
        pendingCount
      };
    }
    return {
      code: 'PROCEED_WITH_CARRIES',
      badgeBg: 'bg-blue-100 text-blue-900 border-blue-300 border',
      badgeText: 'PROCEED WITH CARRIES',
      title: 'Proceed with Carries',
      explanation: `Passed ${passedCount} out of 12 courses. Authorized to advance to the next year of study carrying exactly ${carryCount} failed course(s) (Maximum carry allowance is 3 courses).`,
      passedCount,
      failedCount,
      carryCount,
      pendingCount
    };
  }

  if (passedCount >= 6 && passedCount <= 8) {
    return {
      code: 'REPEAT_YEAR',
      badgeBg: 'bg-orange-100 text-orange-900 border-orange-300 border',
      badgeText: 'REPEAT YEAR',
      title: 'Repeat Academic Year (More than 3 Carries)',
      explanation: `Passed ${passedCount} courses and failed/carried ${carryCount} courses (more than 3 carries). In accordance with NUST regulations, you must repeat the year to clear carries before proceeding.`,
      passedCount,
      failedCount,
      carryCount,
      pendingCount
    };
  }

  if (passedCount >= 3 && passedCount <= 5) {
    return {
      code: 'CHANGE_PROGRAM',
      badgeBg: 'bg-red-100 text-red-900 border-red-300 border font-bold',
      badgeText: 'CHANGE CURRENT PROGRAM',
      title: 'Change Programme Required',
      explanation: `Has passed less than 6 out of 12 courses (Passed: ${passedCount}). Under NUST Board of Examiners regulations, you are required to change your program of study.`,
      passedCount,
      failedCount,
      carryCount,
      pendingCount
    };
  }

  // passedCount < 3 (0, 1, or 2 passes out of 12)
  return {
    code: 'SUSPENDED_2_YEARS',
    badgeBg: 'bg-stone-800 text-stone-100 border border-stone-900 font-bold uppercase',
    badgeText: 'WITHDRAW & RE-ENROLL IN 2 YEARS',
    title: 'Required Withdrawal (Wait 2 Years Re-Enrollment)',
    explanation: 'Failed to pass at least 3 courses (Passed: ' + passedCount + '). Pursuant to academic board policy, you must withdraw immediately and wait for 2 academic years before being eligible to apply for re-enrollment.',
    passedCount,
    failedCount,
    carryCount,
    pendingCount
  };
}

// Deterministic generation of 20 students per department
const generatedStudents: Student[] = [];
const generatedRegistrations: Registration[] = [];
const generatedMarks: StudentMark[] = [];

// Get all unique departments
const allDepartments: string[] = [];
for (const [_, depts] of Object.entries(FACULTY_DEPARTMENTS)) {
  for (const dept of depts) {
    if (!allDepartments.includes(dept)) {
      allDepartments.push(dept);
    }
  }
}

// Ensure unique starting ID
let idNum = 30000;
const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

const gFirstNames = [
  'Chipo', 'Tendai', 'Tyler', 'Farai', 'Nyasha', 'Mufaro', 'Sikhulile', 'Bongani',
  'Ruvimbo', 'Nomsa', 'Thabo', 'Sipho', 'Tinashe', 'Rufaro', 'Dumisani', 'Gugu',
  'Simba', 'Tapiwa', 'Vusumuzi', 'Kuda', 'Panashe', 'Vimbai', 'Sekai', 'Chenzira',
  'Tafadzwa', 'Rutendo', 'Tatenda', 'Mazvita', 'Takudzwa', 'Runako', 'Munashe',
  'Shingai', 'Fungai', 'Nhamo', 'Patience', 'Blessing', 'Gift', 'Lovemore', 'Albert',
  'Patrick', 'Sarah', 'Grace', 'Mercy', 'Ngonidzashe', 'Kudakwashe', 'Anesu', 'Tapiwanashe',
  'Simbarashe', 'Rudo', 'Natsai', 'Tadiwa', 'Melissa', 'Sandra', 'Nicole', 'Joy',
  'Faith', 'Hope', 'Precious', 'Tanya', 'Tinotenda', 'Isheanesu'
];

const gLastNames = [
  'Moyo', 'Ndlovu', 'Sibanda', 'Hove', 'Musekiwa', 'Gwatidzo', 'Nkomo', 'Dube',
  'Phiri', 'Mupfumi', 'Mpofu', 'Chigumba', 'Maphosa', 'Gumbo', 'Machinga', 'Shumba',
  'Zhou', 'Maseko', 'Khumalo', 'Tshuma', 'Nyathi', 'Ncube', 'Sithole', 'Soko',
  'Mutasa', 'Chauke', 'Chihuri', 'Makoni', 'Bhebhe', 'Thebe', 'Marufu', 'Zvobgo',
  'Zvomuya', 'Mugabe', 'Tsvangirai', 'Ndiweni', 'Malandu', 'Siziba', 'Mkhwananzi'
];

allDepartments.forEach((dept, deptIdx) => {
  // Find courses belonging to this department
  const deptCourses = INITIAL_COURSES.filter(c => c.department === dept);

  for (let sIdx = 0; sIdx < 20; sIdx++) {
    const fName = gFirstNames[(deptIdx * 13 + sIdx * 7) % gFirstNames.length];
    const lName = gLastNames[(deptIdx * 17 + sIdx * 11) % gLastNames.length];
    const name = `${fName} ${lName}`;
    const email = `${fName.toLowerCase()}.${lName.toLowerCase()}@student.nust.ac.zw`;
    const entryYear = 2023 + ((deptIdx + sIdx) % 3);
    
    const suff = letters[(deptIdx * 5 + sIdx * 3) % letters.length];
    const studentId = `N026${idNum++}${suff}`;

    generatedStudents.push({
      id: studentId,
      name,
      email,
      department: dept,
      entryYear
    });

    // Register this student to the courses of their department
    deptCourses.forEach((course, cIdx) => {
      const regId = `${studentId}_${course.code}`;
      generatedRegistrations.push({
        id: regId,
        studentId,
        courseCode: course.code,
        semester: cIdx < 6 ? 'Semester 1 - 2025/2026' : 'Semester 2 - 2025/2026'
      });

      // Generate a mark for some courses (e.g. 5 out of 6 per semester have marks, 1 is pending/null)
      const hasMark = (deptIdx + sIdx + cIdx) % 6 !== 0; // 83.3% have grades
      if (hasMark) {
        // Deterministic graded mark between 50 and 92
        const markVal = 50 + ((deptIdx * 7 + sIdx * 13 + cIdx * 3) % 43);
        
        let comment = '';
        if (markVal >= 75) comment = 'Outstanding comprehension. Code and designs are extremely clean.';
        else if (markVal >= 65) comment = 'Satisfactory output. Demonstrated very strong logic in labs.';
        else if (markVal >= 55) comment = 'Average code structures and assignments completed well.';
        else comment = 'Pass grade. Needs to focus on continuous assessment details.';

        generatedMarks.push({
          studentId,
          courseCode: course.code,
          mark: markVal,
          comment,
          lastUpdated: '2026-05-24T12:00:00Z',
          updatedBy: 'University Registrar'
        });
      } else {
        // Pending grade
        generatedMarks.push({
          studentId,
          courseCode: course.code,
          mark: null,
          comment: '',
          lastUpdated: '2026-05-25T11:44:27Z',
          updatedBy: 'Staff Assessor'
        });
      }
    });
  }
});

export const INITIAL_STUDENTS: Student[] = [ ...STATIC_STUDENTS, ...generatedStudents ];
export const INITIAL_REGISTRATIONS: Registration[] = [ ...STATIC_REGISTRATIONS, ...generatedRegistrations ];
export const INITIAL_MARKS: StudentMark[] = [ ...STATIC_MARKS, ...generatedMarks ];
