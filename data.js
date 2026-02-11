// =============================================
// Anna University CGPA Calculator Data
// CSE, EEE, MECH & CIVIL: Regulation 2025 | Others: Regulation 2021
// =============================================

const GRADE_POINTS = {
  'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5,
  'U': 0, 'SA': -1, 'WD': -1
};

const GRADE_OPTIONS = [
  { value: '', label: '-- Select --' },
  { value: 'O', label: 'O - Outstanding (10)' },
  { value: 'A+', label: 'A+ - Excellent (9)' },
  { value: 'A', label: 'A - Very Good (8)' },
  { value: 'B+', label: 'B+ - Good (7)' },
  { value: 'B', label: 'B - Average (6)' },
  { value: 'C', label: 'C - Satisfactory (5)' },
  { value: 'U', label: 'U - Re-appearance (0)' },
  { value: 'SA', label: 'SA - Shortage of Attendance' },
  { value: 'WD', label: 'WD - Withdrawal' }
];

const DEPARTMENTS = [
  { code: 'CSE', name: 'Computer Science and Engineering (R2025)' },
  { code: 'IT', name: 'Information Technology (R2021)' },
  { code: 'AIDS', name: 'Artificial Intelligence and Data Science (R2021)' },
  { code: 'ECE', name: 'Electronics and Communication Engineering' },
  { code: 'EEE', name: 'Electrical and Electronics Engineering (R2025)' },
  { code: 'MECH', name: 'Mechanical Engineering (R2025)' },
  { code: 'CIVIL', name: 'Civil Engineering (R2025)' },
  { code: 'AERO', name: 'Aeronautical Engineering (R2021)' },
  { code: 'AGRI', name: 'Agricultural Engineering (R2021)' },
  { code: 'ARCH', name: 'B.Arch - Architecture (R2021)' },
  { code: 'BME', name: 'Biomedical Engineering (R2021)' },
  { code: 'BT', name: 'Biotechnology and Biochemical Engineering (R2021)' },
  { code: 'CC', name: 'Computer and Communication Engineering (R2021)' },
  { code: 'CSD', name: 'Computer Science and Design (R2021)' },
  { code: 'CH', name: 'Chemical Engineering (R2021)' },
  { code: 'EL', name: 'Chemical and Electrochemical Engineering (R2021)' },
  { code: 'CUSTOM', name: 'Other Branch (Manual Entry)' }
];

// ==================================
// COMMON SEMESTER 1 (R2021 Branches)
// ==================================
const COMMON_SEM1 = [
  { code: 'HS3151', name: 'Professional English – I', credits: 3, category: 'HSMC' },
  { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
  { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
  { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
  { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
  { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'HSMC' },
  { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
  { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' }
];

// ==================================
// CSE - Computer Science & Engineering
// (Official: Anna University R2025)
// ==================================
const CSE_DATA = {
  1: {
    subjects: [
      { code: 'MA25C01', name: 'Applied Calculus', credits: 4, category: 'BS' },
      { code: 'EN25C01', name: 'English Essentials – I', credits: 2, category: 'HUM' },
      { code: 'UC25H01', name: 'Heritage of Tamils', credits: 1, category: 'HUM' },
      { code: 'PH25C01', name: 'Applied Physics – I', credits: 3, category: 'BS' },
      { code: 'CY25C01', name: 'Applied Chemistry – I', credits: 3, category: 'BS' },
      { code: 'CS25C01', name: 'Computer Programming: C', credits: 3, category: 'ES' },
      { code: 'CS25C03', name: 'Essentials of Computing', credits: 3, category: 'ES' },
      { code: 'ME25C04', name: 'Makerspace', credits: 2, category: 'SD' },
      { code: 'UC25A01', name: 'Life Skills for Engineers – I', credits: 1, category: 'HUM' },
      { code: 'UC25A02', name: 'Physical Education – I', credits: 1, category: 'HUM' }
    ]
  },
  2: {
    subjects: [
      { code: 'MA25C02', name: 'Linear Algebra', credits: 4, category: 'BS' },
      { code: 'EE25C01', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ES' },
      { code: 'CS25C06', name: 'Digital Principles and Computer Organization', credits: 4, category: 'ES' },
      { code: 'UC25H02', name: 'Tamils and Technology', credits: 1, category: 'HUM' },
      { code: 'PH25C03', name: 'Applied Physics (CSIE) – II', credits: 3, category: 'BS' },
      { code: 'CS25C07', name: 'Object Oriented Programming', credits: 5, category: 'ES' },
      { code: 'EN25C02', name: 'English Essentials – II', credits: 2, category: 'HUM' },
      { code: 'ME25C05', name: 'Re-Engineering for Innovation', credits: 2, category: 'SD' },
      { code: 'UC25A03', name: 'Life Skills for Engineers – II', credits: 1, category: 'HUM' },
      { code: 'UC25A04', name: 'Physical Education – II', credits: 1, category: 'HUM' },
      { code: 'UC25F01', name: 'Foreign Language (Deu/Jap/Kor)', credits: 1, category: 'HUM' }
    ]
  },
  3: {
    subjects: [
      { code: 'CS25_301', name: 'Discrete Mathematics', credits: 4, category: 'BS' },
      { code: 'CS25_302', name: 'Operating Systems', credits: 4, category: 'ES' },
      { code: 'CS25_303', name: 'Object Oriented Software Engineering', credits: 3, category: 'ES' },
      { code: 'CS25_304', name: 'Data Structures', credits: 5, category: 'ES' },
      { code: 'CS25_305', name: 'Java Programming', credits: 5, category: 'ES' },
      { code: 'CS25_306', name: 'English Communication Skills Lab – II', credits: 1, category: 'HUM' },
      { code: 'CS25_307', name: 'Skill Development Course – I', credits: 2, category: 'SD' }
    ]
  },
  4: {
    subjects: [
      { code: 'CS25_401', name: 'Probability and Statistics', credits: 3, category: 'BS' },
      { code: 'CS25_402', name: 'Algorithms', credits: 3, category: 'ES' },
      { code: 'CS25_403', name: 'Theory of Computation', credits: 4, category: 'ES' },
      { code: 'CS25_404', name: 'Standards in Computer Science', credits: 1, category: 'ES' },
      { code: 'CS25_405', name: 'Python for Data Science', credits: 4, category: 'ES' },
      { code: 'CS25_406', name: 'Database Management Systems', credits: 5, category: 'ES' },
      { code: 'CS25_407', name: 'Skill Development Course – II', credits: 2, category: 'SD' },
      { code: 'CS25_408', name: 'English Communication Skills Lab – III', credits: 1, category: 'HUM' }
    ]
  },
  5: {
    subjects: [
      { code: 'CS25_501', name: 'Computer Networks', credits: 4, category: 'ES' },
      { code: 'CS25_502', name: 'Compiler Design', credits: 3, category: 'ES' },
      { code: 'PE-I', name: 'Programme Elective – I', credits: 3, category: 'PE', isElective: true },
      { code: 'CS25_504', name: 'Cryptography and Cyber Security', credits: 4, category: 'ES' },
      { code: 'CS25_505', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'ES' },
      { code: 'CS25_506', name: 'Full Stack Development', credits: 4, category: 'ES' },
      { code: 'CS25_507', name: 'Skill Development Course – III', credits: 2, category: 'SD' },
      { code: 'CS25_508', name: 'Industry Oriented Course – I', credits: 1, category: 'SD' }
    ]
  },
  6: {
    subjects: [
      { code: 'CS25_601', name: 'Large Language Models', credits: 3, category: 'ES' },
      { code: 'PE-II', name: 'Programme Elective – II', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-III', name: 'Programme Elective – III', credits: 3, category: 'PE', isElective: true },
      { code: 'OE-I', name: 'Open Elective', credits: 3, category: 'OE', isElective: true },
      { code: 'CS25_605', name: 'Industry Oriented Course – II', credits: 1, category: 'SD' },
      { code: 'CS25_606', name: 'Deep Learning', credits: 4, category: 'ES' },
      { code: 'CS25_607', name: 'Mobile App Development Laboratory', credits: 2, category: 'ES' },
      { code: 'CS25_608', name: 'Self-Learning Course', credits: 1, category: 'SL' }
    ]
  },
  7: {
    subjects: [
      { code: 'CS25_701', name: 'Climate Change and Sustainability', credits: 2, category: 'HUM' },
      { code: 'PE-IV', name: 'Programme Elective – IV', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-V', name: 'Programme Elective – V', credits: 3, category: 'PE', isElective: true },
      { code: 'CS25_704', name: 'Engineering Entrepreneurship Development', credits: 3, category: 'HUM' },
      { code: 'CS25_705', name: 'Ethical Hacking and Penetration Testing', credits: 3, category: 'ES' },
      { code: 'CS25_706', name: 'Summer Internship', credits: 1, category: 'SD' }
    ]
  },
  8: {
    subjects: [
      { code: 'CS25_801', name: 'Project Work / Internship cum Project Work', credits: 8, category: 'SD' }
    ]
  }
};

// ==================================
// IT - Information Technology
// (Official: Anna University R2021)
// ==================================
const IT_DATA = {
  1: {
    subjects: [
      { code: 'IP3151', name: 'Induction Programme', credits: 0, category: 'MC' },
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3256', name: 'Physics for Information Science', credits: 3, category: 'BSC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'CS3251', name: 'Programming in C', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'CS3271', name: 'Programming in C Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3354', name: 'Discrete Mathematics', credits: 4, category: 'BSC' },
      { code: 'CS3351', name: 'Digital Principles and Computer Organization', credits: 4, category: 'ESC' },
      { code: 'CS3352', name: 'Foundations of Data Science', credits: 3, category: 'PCC' },
      { code: 'CD3291', name: 'Data Structures and Algorithms', credits: 3, category: 'PCC' },
      { code: 'CS3391', name: 'Object Oriented Programming', credits: 3, category: 'PCC' },
      { code: 'CD3281', name: 'Data Structures and Algorithms Laboratory', credits: 2, category: 'PCC' },
      { code: 'CS3381', name: 'Object Oriented Programming Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3361', name: 'Data Science Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'CS3452', name: 'Theory of Computation', credits: 3, category: 'PCC' },
      { code: 'CS3491', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'PCC' },
      { code: 'CS3492', name: 'Database Management Systems', credits: 3, category: 'PCC' },
      { code: 'IT3401', name: 'Web Essentials', credits: 4, category: 'PCC' },
      { code: 'CS3451', name: 'Introduction to Operating Systems', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'CS3461', name: 'Operating Systems Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3481', name: 'Database Management Systems Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'CS3591', name: 'Computer Networks', credits: 4, category: 'PCC' },
      { code: 'IT3501', name: 'Full Stack Web Development', credits: 3, category: 'PCC' },
      { code: 'CS3551', name: 'Distributed Computing', credits: 3, category: 'PCC' },
      { code: 'CS3691', name: 'Embedded Systems and IoT', credits: 4, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'IT3511', name: 'Full Stack Web Development Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CCS356', name: 'Object Oriented Software Engineering', credits: 4, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'IT3681', name: 'Mobile Applications Development Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'IT3711', name: 'Summer Internship', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'IT3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// AIDS - Artificial Intelligence and Data Science
// (Official: Anna University R2021)
// ==================================
const AIDS_DATA = {
  1: {
    subjects: [
      { code: 'IP3151', name: 'Induction Programme', credits: 0, category: 'MC' },
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3256', name: 'Physics for Information Science', credits: 3, category: 'BSC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'AD3251', name: 'Data Structures Design', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'AD3271', name: 'Data Structures Design Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3354', name: 'Discrete Mathematics', credits: 4, category: 'BSC' },
      { code: 'CS3351', name: 'Digital Principles and Computer Organization', credits: 4, category: 'PCC' },
      { code: 'AD3391', name: 'Database Design and Management', credits: 3, category: 'PCC' },
      { code: 'AD3351', name: 'Design and Analysis of Algorithms', credits: 4, category: 'PCC' },
      { code: 'AD3301', name: 'Data Exploration and Visualization', credits: 4, category: 'PCC' },
      { code: 'AL3391', name: 'Artificial Intelligence', credits: 3, category: 'PCC' },
      { code: 'AD3381', name: 'Database Design and Management Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'AD3311', name: 'Artificial Intelligence Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3391', name: 'Probability and Statistics', credits: 4, category: 'BSC' },
      { code: 'AL3452', name: 'Operating Systems', credits: 4, category: 'PCC' },
      { code: 'AL3451', name: 'Machine Learning', credits: 3, category: 'PCC' },
      { code: 'AD3491', name: 'Fundamentals of Data Science and Analytics', credits: 3, category: 'PCC' },
      { code: 'CS3591', name: 'Computer Networks', credits: 4, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'AD3411', name: 'Data Science and Analytics Laboratory', credits: 2, category: 'PCC' },
      { code: 'AD3461', name: 'Machine Learning Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'AD3501', name: 'Deep Learning', credits: 3, category: 'PCC' },
      { code: 'CW3551', name: 'Data and Information Security', credits: 3, category: 'PCC' },
      { code: 'CS3551', name: 'Distributed Computing', credits: 3, category: 'PCC' },
      { code: 'CCS334', name: 'Big Data Analytics', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'AD3511', name: 'Deep Learning Laboratory', credits: 2, category: 'PCC' },
      { code: 'AD3512', name: 'Summer Internship', credits: 2, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CS3691', name: 'Embedded Systems and IoT', credits: 4, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGT-E', name: 'Elective – Management', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true }
    ]
  },
  8: {
    subjects: [
      { code: 'AD3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// ECE - Electronics & Communication
// (Official: Anna University R2021 Revised)
// ==================================
const ECE_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English – I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English – II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3254', name: 'Physics for Electronics Engineering', credits: 3, category: 'BSC' },
      { code: 'BE3254', name: 'Electrical and Instrumentation Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'EC3251', name: 'Circuit Analysis', credits: 4, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'EC3271', name: 'Circuits Analysis Laboratory', credits: 1, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3355', name: 'Random Processes and Linear Algebra', credits: 4, category: 'BSC' },
      { code: 'CS3353', name: 'C Programming and Data Structures', credits: 3, category: 'ESC' },
      { code: 'EC3354', name: 'Signals and Systems', credits: 4, category: 'PCC' },
      { code: 'EC3353', name: 'Electronic Devices and Circuits', credits: 3, category: 'PCC' },
      { code: 'EC3351', name: 'Control Systems', credits: 3, category: 'PCC' },
      { code: 'EC3352', name: 'Digital Systems Design', credits: 4, category: 'PCC' },
      { code: 'EC3361', name: 'Electronic Devices and Circuits Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3362', name: 'C Programming and Data Structures Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'EC3452', name: 'Electromagnetic Fields', credits: 3, category: 'PCC' },
      { code: 'EC3401', name: 'Networks and Security', credits: 4, category: 'PCC' },
      { code: 'EC3451', name: 'Linear Integrated Circuits', credits: 3, category: 'PCC' },
      { code: 'EC3492', name: 'Digital Signal Processing', credits: 4, category: 'PCC' },
      { code: 'EC3491', name: 'Communication Systems', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'EC3461', name: 'Communication Systems Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'EC3462', name: 'Linear Integrated Circuits Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'EC3501', name: 'Wireless Communication', credits: 4, category: 'PCC' },
      { code: 'EC3552', name: 'VLSI and Chip Design', credits: 3, category: 'PCC' },
      { code: 'EC3551', name: 'Transmission Lines and RF Systems', credits: 3, category: 'PCC' },
      { code: 'CEC366', name: 'Image Processing', credits: 0, category: 'MC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'EC3561', name: 'VLSI Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'ET3491', name: 'Embedded Systems and IOT Design', credits: 4, category: 'PCC' },
      { code: 'CS3491', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'ESC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGT-E', name: 'Elective – Management', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'EC3711', name: 'Summer Internship', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'EC3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// EEE - Electrical & Electronics
// (Official: Anna University R2025)
// ==================================
const EEE_DATA = {
  1: {
    subjects: [
      { code: 'MA25C01', name: 'Applied Calculus', credits: 4, category: 'BS' },
      { code: 'EE25C03', name: 'Fundamentals of Electrical and Electronics Engineering', credits: 3, category: 'ES' },
      { code: 'UC25H01', name: 'Heritage of Tamils', credits: 1, category: 'HUM' },
      { code: 'EN25C01', name: 'English Essentials – I', credits: 2, category: 'HUM' },
      { code: 'PH25C01', name: 'Applied Physics – I', credits: 3, category: 'BS' },
      { code: 'CY25C01', name: 'Applied Chemistry – I', credits: 3, category: 'BS' },
      { code: 'CS25C01', name: 'Computer Programming: C', credits: 3, category: 'ES' },
      { code: 'ME25C04', name: 'Makerspace', credits: 2, category: 'SD' },
      { code: 'UC25A01', name: 'Life Skills for Engineers – I', credits: 1, category: 'HUM' },
      { code: 'UC25A02', name: 'Physical Education – I', credits: 1, category: 'HUM' }
    ]
  },
  2: {
    subjects: [
      { code: 'MA25C03', name: 'Transforms and its Applications', credits: 4, category: 'BS' },
      { code: 'UC25H02', name: 'Tamils and Technology', credits: 1, category: 'HUM' },
      { code: 'GE25C01', name: 'Basic Civil and Mechanical Engineering', credits: 3, category: 'ES' },
      { code: 'PH25C04', name: 'Applied Physics (EE) – II', credits: 3, category: 'BS' },
      { code: 'ME25C01', name: 'Engineering Drawing', credits: 3, category: 'ES' },
      { code: 'EN25C02', name: 'English Essentials – II', credits: 2, category: 'HUM' },
      { code: 'CS25C04', name: 'Data Structures and Algorithms', credits: 4, category: 'ES' },
      { code: 'ME25C05', name: 'Re-Engineering for Innovation', credits: 2, category: 'SD' },
      { code: 'UC25A03', name: 'Life Skills for Engineers – II', credits: 1, category: 'HUM' },
      { code: 'UC25A04', name: 'Physical Education – II', credits: 1, category: 'HUM' },
      { code: 'UC25F01', name: 'Foreign Language (Deu/Jap/Kor)', credits: 1, category: 'HUM' }
    ]
  },
  3: {
    subjects: [
      { code: 'EE25_301', name: 'Matrices for Engineers', credits: 2, category: 'BS' },
      { code: 'EE25_302', name: 'Electromagnetic Theory', credits: 4, category: 'ES' },
      { code: 'EE25_303', name: 'Digital Electronics', credits: 3, category: 'ES' },
      { code: 'EE25_304', name: 'Electric Circuit Analysis', credits: 4, category: 'ES' },
      { code: 'EE25_305', name: 'Electronic Devices & Circuits', credits: 4, category: 'ES' },
      { code: 'EE25_306', name: 'Skill Development Course – I', credits: 2, category: 'SD' },
      { code: 'EE25_307', name: 'English Communication Skills Lab – II', credits: 1, category: 'HUM' }
    ]
  },
  4: {
    subjects: [
      { code: 'EE25_401', name: 'Probability and Statistics', credits: 3, category: 'BS' },
      { code: 'EE25_402', name: 'Power Generation, Transmission & Distribution', credits: 3, category: 'ES' },
      { code: 'EE25_403', name: 'Control Systems', credits: 3, category: 'ES' },
      { code: 'EE25_404', name: 'Applied Data Science', credits: 3, category: 'ES' },
      { code: 'EE25_405', name: 'DC Machines and Transformers', credits: 3, category: 'ES' },
      { code: 'EE25_406', name: 'Linear Integrated Circuits', credits: 3, category: 'ES' },
      { code: 'EE25_407', name: 'Skill Development Course – II', credits: 2, category: 'SD' },
      { code: 'EE25_408', name: 'English Communication Skills Lab – III', credits: 1, category: 'HUM' },
      { code: 'EE25_409', name: 'DC Machines and Transformers Laboratory', credits: 2, category: 'ES' },
      { code: 'EE25_410', name: 'Electronics Laboratory', credits: 2, category: 'ES' }
    ]
  },
  5: {
    subjects: [
      { code: 'PE-I', name: 'Programme Elective – I', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-II', name: 'Programme Elective – II', credits: 3, category: 'PE', isElective: true },
      { code: 'EE25_503', name: 'AC Machines', credits: 3, category: 'ES' },
      { code: 'EE25_504', name: 'Power System Analysis', credits: 3, category: 'ES' },
      { code: 'EE25_505', name: 'Measurements and Instrumentation', credits: 3, category: 'ES' },
      { code: 'EE25_506', name: 'Skill Development Course – III', credits: 2, category: 'SD' },
      { code: 'EE25_507', name: 'Industry Oriented Course – I', credits: 1, category: 'SD' },
      { code: 'EE25_508', name: 'AC Machines Laboratory', credits: 2, category: 'ES' },
      { code: 'EE25_509', name: 'Control and Instrumentation Laboratory', credits: 2, category: 'ES' }
    ]
  },
  6: {
    subjects: [
      { code: 'EE25_601', name: 'Electrical Machine Design', credits: 4, category: 'ES' },
      { code: 'EE25_602', name: 'Microprocessors & Microcontrollers', credits: 4, category: 'ES' },
      { code: 'EE25_603', name: 'Power System Protection and Switch Gear', credits: 3, category: 'ES' },
      { code: 'PE-III', name: 'Programme Elective – III (Emerging)', credits: 3, category: 'PE', isElective: true },
      { code: 'OE-I', name: 'Open Elective', credits: 3, category: 'OE', isElective: true },
      { code: 'EE25_606', name: 'Intro to Standards in Electrical Engg', credits: 1, category: 'ES' },
      { code: 'EE25_607', name: 'Power Electronics', credits: 4, category: 'ES' },
      { code: 'EE25_608', name: 'Industry Oriented Course – II', credits: 1, category: 'SD' },
      { code: 'EE25_609', name: 'Self-Learning Course', credits: 1, category: 'SL' }
    ]
  },
  7: {
    subjects: [
      { code: 'EE25_701', name: 'Engineering Entrepreneurship Development', credits: 3, category: 'HUM' },
      { code: 'EE25_702', name: 'Climate Change and Sustainability', credits: 2, category: 'HUM' },
      { code: 'EE25_703', name: 'High Voltage Engineering', credits: 3, category: 'ES' },
      { code: 'PE-IV', name: 'Programme Elective – IV', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-V', name: 'Programme Elective – V', credits: 3, category: 'PE', isElective: true },
      { code: 'EE25_706', name: 'Project Management', credits: 2, category: 'HUM' },
      { code: 'EE25_707', name: 'Power System Laboratory', credits: 2, category: 'ES' },
      { code: 'EE25_708', name: 'Summer Internship', credits: 1, category: 'SD' }
    ]
  },
  8: {
    subjects: [
      { code: 'EE25_801', name: 'Project Work / Internship cum Project Work', credits: 8, category: 'SD' }
    ]
  }
};

// ==================================
// MECH - Mechanical Engineering
// (Official: Anna University R2025)
// ==================================
const MECH_DATA = {
  1: {
    subjects: [
      { code: 'MA25C01', name: 'Applied Calculus', credits: 4, category: 'BS' },
      { code: 'ME25C03', name: 'Introduction to Mechanical Engineering', credits: 3, category: 'ES' },
      { code: 'ME25C01', name: 'Engineering Drawing', credits: 4, category: 'ES' },
      { code: 'PH25C01', name: 'Applied Physics – I', credits: 3, category: 'BS' },
      { code: 'CY25C01', name: 'Applied Chemistry – I', credits: 3, category: 'BS' },
      { code: 'UC25H01', name: 'Heritage of Tamils', credits: 1, category: 'HUM' },
      { code: 'EN25C01', name: 'English Essentials – I', credits: 2, category: 'HUM' },
      { code: 'CS25C02', name: 'Computer Programming: Python', credits: 3, category: 'ES' },
      { code: 'ME25C04', name: 'Makerspace', credits: 2, category: 'SD' },
      { code: 'UC25A01', name: 'Life Skills for Engineers – I', credits: 1, category: 'HUM' },
      { code: 'UC25A02', name: 'Physical Education – I', credits: 1, category: 'HUM' }
    ]
  },
  2: {
    subjects: [
      { code: 'MA25C02', name: 'Linear Algebra', credits: 4, category: 'BS' },
      { code: 'ME25C02', name: 'Engineering Mechanics', credits: 4, category: 'ES' },
      { code: 'EE25C01', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ES' },
      { code: 'PH25C05', name: 'Applied Physics (ME) – II', credits: 3, category: 'BS' },
      { code: 'CY25C03', name: 'Applied Chemistry (ME) – II', credits: 2, category: 'BS' },
      { code: 'UC25H02', name: 'Tamils and Technology', credits: 1, category: 'HUM' },
      { code: 'ME25C05', name: 'Re-Engineering for Innovation', credits: 2, category: 'SD' },
      { code: 'EN25C02', name: 'English Essentials – II', credits: 2, category: 'HUM' },
      { code: 'UC25A03', name: 'Life Skills for Engineers – II', credits: 1, category: 'HUM' },
      { code: 'UC25A04', name: 'Physical Education – II', credits: 1, category: 'HUM' },
      { code: 'UC25F01', name: 'Foreign Language (Deu/Jap/Kor)', credits: 1, category: 'HUM' }
    ]
  },
  3: {
    subjects: [
      { code: 'ME25_301', name: 'Computational Differential Equations', credits: 4, category: 'BS' },
      { code: 'ME25_302', name: 'Applied Engineering Mechanics', credits: 3, category: 'ES' },
      { code: 'ME25_303', name: 'Engineering Thermodynamics', credits: 4, category: 'ES' },
      { code: 'ME25_304', name: 'Strength of Materials', credits: 4, category: 'ES' },
      { code: 'ME25_305', name: 'Manufacturing Processes – I', credits: 3, category: 'ES' },
      { code: 'ME25_306', name: 'Embedded Systems', credits: 3, category: 'ES' },
      { code: 'ME25_307', name: 'English Communication Skills Lab – II', credits: 1, category: 'HUM' },
      { code: 'ME25_308', name: 'Skill Development Course – I', credits: 2, category: 'SD' }
    ]
  },
  4: {
    subjects: [
      { code: 'ME25_401', name: 'Applied Data Science', credits: 3, category: 'ES' },
      { code: 'ME25_402', name: 'Kinematics and Dynamics of Machines', credits: 3, category: 'ES' },
      { code: 'ME25_403', name: 'Fluid Mechanics & Machinery', credits: 4, category: 'ES' },
      { code: 'ME25_404', name: 'Manufacturing Processes – II', credits: 4, category: 'ES' },
      { code: 'ME25_405', name: 'Thermal Engineering – I', credits: 3, category: 'ES' },
      { code: 'ME25_406', name: 'Power Generation Technologies', credits: 3, category: 'ES' },
      { code: 'ME25_407', name: 'Standards in Mechanical Engineering', credits: 1, category: 'ES' },
      { code: 'ME25_408', name: 'English Communication Skills Lab – III', credits: 2, category: 'HUM' },
      { code: 'ME25_409', name: 'Skill Development Course – II', credits: 4, category: 'SD' }
    ]
  },
  5: {
    subjects: [
      { code: 'ME25_501', name: 'Design of Machine Elements', credits: 3, category: 'ES' },
      { code: 'ME25_502', name: 'Metallurgy and Materials Science', credits: 3, category: 'ES' },
      { code: 'ME25_503', name: 'Thermal Engineering – II', credits: 4, category: 'ES' },
      { code: 'ME25_504', name: 'Measurements and Instrumentation', credits: 3, category: 'ES' },
      { code: 'PE-I', name: 'Programme Elective – I', credits: 3, category: 'PE', isElective: true },
      { code: 'OE-I', name: 'Open Elective', credits: 3, category: 'OE', isElective: true },
      { code: 'ME25_507', name: 'Skill Development Course – III', credits: 2, category: 'SD' },
      { code: 'ME25_508', name: 'Industry Oriented Course – I', credits: 1, category: 'SD' }
    ]
  },
  6: {
    subjects: [
      { code: 'ME25_601', name: 'Design of Transmission Systems', credits: 4, category: 'ES' },
      { code: 'ME25_602', name: 'Heat and Mass Transfer', credits: 4, category: 'ES' },
      { code: 'ME25_603', name: 'FEM Applications in Mechanical Engineering', credits: 4, category: 'ES' },
      { code: 'PE-II', name: 'Programme Elective – II', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-III', name: 'Programme Elective – III', credits: 3, category: 'PE', isElective: true },
      { code: 'ME25_606', name: 'Computer Aided Modelling Laboratory', credits: 2, category: 'ES' },
      { code: 'ME25_607', name: 'Self-Learning Course', credits: 1, category: 'SL' },
      { code: 'ME25_608', name: 'Industry Oriented Course – II', credits: 1, category: 'SD' }
    ]
  },
  7: {
    subjects: [
      { code: 'ME25_701', name: 'Engineering Entrepreneurship Development', credits: 3, category: 'HUM' },
      { code: 'ME25_702', name: 'Climate Change and Sustainability', credits: 2, category: 'HUM' },
      { code: 'ME25_703', name: 'Industrial Automation', credits: 3, category: 'ES' },
      { code: 'PE-IV', name: 'Programme Elective – IV', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-V', name: 'Programme Elective – V', credits: 3, category: 'PE', isElective: true },
      { code: 'ME25_706', name: 'Project Management', credits: 2, category: 'HUM' },
      { code: 'ME25_707', name: 'Industrial Training', credits: 1, category: 'SD' }
    ]
  },
  8: {
    subjects: [
      { code: 'ME25_801', name: 'Project Work / Internship cum Project Work', credits: 8, category: 'SD' }
    ]
  }
};

// ==================================
// CIVIL - Civil Engineering
// (Official: Anna University R2025)
// ==================================
const CIVIL_DATA = {
  1: {
    subjects: [
      { code: 'MA25C01', name: 'Applied Calculus', credits: 4, category: 'BS' },
      { code: 'CE25C01', name: 'Introduction to Civil Engineering', credits: 3, category: 'ES' },
      { code: 'PH25C01', name: 'Applied Physics – I', credits: 3, category: 'BS' },
      { code: 'CY25C01', name: 'Applied Chemistry – I', credits: 3, category: 'BS' },
      { code: 'ME25C01', name: 'Engineering Drawing', credits: 4, category: 'ES' },
      { code: 'UC25H01', name: 'Heritage of Tamils', credits: 1, category: 'HUM' },
      { code: 'EN25C01', name: 'English Essentials – I', credits: 2, category: 'HUM' },
      { code: 'CS25C02', name: 'Computer Programming: Python', credits: 3, category: 'ES' },
      { code: 'ME25C04', name: 'Makerspace', credits: 2, category: 'SD' },
      { code: 'UC25A01', name: 'Life Skills for Engineers – I', credits: 1, category: 'HUM' },
      { code: 'UC25A02', name: 'Physical Education – I', credits: 1, category: 'HUM' }
    ]
  },
  2: {
    subjects: [
      { code: 'MA25C02', name: 'Linear Algebra', credits: 4, category: 'BS' },
      { code: 'ME25C02', name: 'Engineering Mechanics', credits: 4, category: 'ES' },
      { code: 'PH25C02', name: 'Applied Physics (CE) – II', credits: 3, category: 'BS' },
      { code: 'EE25C01', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ES' },
      { code: 'CY25C02', name: 'Applied Chemistry (CE) – II', credits: 2, category: 'BS' },
      { code: 'UC25H02', name: 'Tamils and Technology', credits: 1, category: 'HUM' },
      { code: 'CE25201', name: 'Construction Materials and Technology', credits: 3, category: 'ES' },
      { code: 'EN25C02', name: 'English Essentials – II', credits: 2, category: 'HUM' },
      { code: 'ME25C05', name: 'Re-Engineering for Innovation', credits: 2, category: 'SD' },
      { code: 'UC25A03', name: 'Life Skills for Engineers – II', credits: 1, category: 'HUM' },
      { code: 'UC25A04', name: 'Physical Education – II', credits: 1, category: 'HUM' },
      { code: 'UC25F01', name: 'Foreign Language (Deu/Jap/Kor)', credits: 1, category: 'HUM' }
    ]
  },
  3: {
    subjects: [
      { code: 'CE25_301', name: 'Computational Differential Equations', credits: 4, category: 'BS' },
      { code: 'CE25_302', name: 'Fluid Mechanics and Machinery', credits: 4, category: 'ES' },
      { code: 'CE25_303', name: 'Engineering Geology', credits: 3, category: 'ES' },
      { code: 'CE25_304', name: 'Strength of Materials I', credits: 4, category: 'ES' },
      { code: 'CE25_305', name: 'Surveying and Geomatics', credits: 3, category: 'ES' },
      { code: 'CE25_306', name: 'Skill Development Course – I', credits: 2, category: 'SD' },
      { code: 'CE25_307', name: 'Fluid Mechanics and Machinery Laboratory', credits: 2, category: 'ES' },
      { code: 'CE25_308', name: 'Surveying and Geomatics Laboratory', credits: 2, category: 'ES' },
      { code: 'CE25_309', name: 'English Communication Skills Lab – II', credits: 1, category: 'HUM' }
    ]
  },
  4: {
    subjects: [
      { code: 'CE25_401', name: 'Strength of Materials II', credits: 3, category: 'ES' },
      { code: 'CE25_402', name: 'Soil Mechanics', credits: 3, category: 'ES' },
      { code: 'CE25_403', name: 'Water Supply Engineering', credits: 3, category: 'ES' },
      { code: 'CE25_404', name: 'Introduction to Standards in Civil Engineering', credits: 1, category: 'ES' },
      { code: 'CE25_405', name: 'Concrete Technology', credits: 4, category: 'ES' },
      { code: 'CE25_406', name: 'Design of Reinforced Cement Concrete Elements', credits: 3, category: 'ES' },
      { code: 'CE25_407', name: 'Highway Engineering', credits: 4, category: 'ES' },
      { code: 'CE25_408', name: 'Computer-aided Building Drawing', credits: 2, category: 'ES' },
      { code: 'CE25_409', name: 'Skill Development Course – II', credits: 2, category: 'SD' },
      { code: 'CE25_410', name: 'English Communication Skills Lab – III', credits: 1, category: 'HUM' }
    ]
  },
  5: {
    subjects: [
      { code: 'CE25_501', name: 'Structural Analysis – I', credits: 3, category: 'ES' },
      { code: 'CE25_502', name: 'Foundation Engineering', credits: 3, category: 'ES' },
      { code: 'CE25_503', name: 'Waste Water Engineering', credits: 3, category: 'ES' },
      { code: 'CE25_504', name: 'Design of Concrete Structures', credits: 3, category: 'ES' },
      { code: 'PE-I', name: 'Programme Elective – I', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-II', name: 'Programme Elective – II', credits: 3, category: 'PE', isElective: true },
      { code: 'CE25_507', name: 'Water and Wastewater Engineering Lab', credits: 2, category: 'ES' },
      { code: 'CE25_508', name: 'Soil Mechanics Laboratory', credits: 2, category: 'ES' },
      { code: 'CE25_509', name: 'Skill Development Course – III', credits: 2, category: 'SD' },
      { code: 'CE25_510', name: 'Industry Oriented Course – I', credits: 1, category: 'SD' }
    ]
  },
  6: {
    subjects: [
      { code: 'CE25_601', name: 'Structural Analysis – II', credits: 3, category: 'ES' },
      { code: 'CE25_602', name: 'Design of Steel Structural Elements', credits: 3, category: 'ES' },
      { code: 'CE25_603', name: 'Railways, Airports and Harbour Engineering', credits: 3, category: 'ES' },
      { code: 'PE-III', name: 'Programme Elective – III (Emerging)', credits: 3, category: 'PE', isElective: true },
      { code: 'OE-I', name: 'Open Elective', credits: 3, category: 'OE', isElective: true },
      { code: 'CE25_606', name: 'Project Management', credits: 2, category: 'HUM' },
      { code: 'CE25_607', name: 'Industry Oriented Course – II', credits: 1, category: 'SD' },
      { code: 'CE25_608', name: 'Summer Internship', credits: 1, category: 'SD' },
      { code: 'CE25_609', name: 'Building and Structural Drawing Lab', credits: 2, category: 'ES' },
      { code: 'CE25_610', name: 'Self-Learning Course', credits: 1, category: 'SL' }
    ]
  },
  7: {
    subjects: [
      { code: 'CE25_701', name: 'Engineering Entrepreneurship Development', credits: 3, category: 'HUM' },
      { code: 'CE25_702', name: 'Climate Change and Sustainability', credits: 2, category: 'HUM' },
      { code: 'CE25_703', name: 'Estimation, Costing and Valuation Engineering', credits: 3, category: 'ES' },
      { code: 'CE25_704', name: 'Prestressed Concrete Structures', credits: 3, category: 'ES' },
      { code: 'PE-IV', name: 'Programme Elective – IV', credits: 3, category: 'PE', isElective: true },
      { code: 'PE-V', name: 'Programme Elective – V', credits: 3, category: 'PE', isElective: true },
      { code: 'CE25_707', name: 'Irrigation Engineering and Drawings', credits: 3, category: 'ES' },
      { code: 'CE25_708', name: 'Mini Project', credits: 2, category: 'SD' }
    ]
  },
  8: {
    subjects: [
      { code: 'CE25_801', name: 'Project Work / Internship cum Project Work', credits: 8, category: 'SD' }
    ]
  }
};



// ==================================
// AERO - Aeronautical Engineering
// (Official: Anna University R2021)
// ==================================
const AERO_DATA = {
  1: {
    subjects: [
      { code: 'IP3151', name: 'Induction Programme', credits: 0, category: 'MC' },
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'HSMC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3205', name: 'Applied Physics', credits: 3, category: 'BSC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BE3271', name: 'Basic Electrical and Electronics Engineering Laboratory', credits: 2, category: 'ESC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3351', name: 'Transforms and Partial Differential Equations', credits: 4, category: 'BSC' },
      { code: 'AE3351', name: 'Aero Engineering Thermodynamics', credits: 3, category: 'PCC' },
      { code: 'AE3352', name: 'Solid Mechanics', credits: 4, category: 'ESC' },
      { code: 'CE3391', name: 'Fluid Mechanics and Machinery', credits: 4, category: 'ESC' },
      { code: 'AE3301', name: 'Elements of Aeronautical Engineering', credits: 3, category: 'PCC' },
      { code: 'AE3302', name: 'Aircraft Systems and Instruments', credits: 3, category: 'PCC' },
      { code: 'AS3361', name: 'Thermodynamics and Strength of Materials Laboratory', credits: 2, category: 'PCC' },
      { code: 'CE3362', name: 'Fluid Mechanics and Machinery Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3452', name: 'Vector Calculus and Complex Functions', credits: 4, category: 'BSC' },
      { code: 'AE3401', name: 'Aerodynamics I', credits: 3, category: 'PCC' },
      { code: 'AE3402', name: 'Air Breathing Propulsion', credits: 4, category: 'PCC' },
      { code: 'AE3491', name: 'Mechanics of Machines', credits: 3, category: 'PCC' },
      { code: 'AE3403', name: 'Aircraft Structures-I', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'AE3411', name: 'Aerodynamics Laboratory', credits: 2, category: 'PCC' },
      { code: 'AE3412', name: 'Propulsion Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'AE3501', name: 'Aircraft Structures-II', credits: 3, category: 'PCC' },
      { code: 'AE3502', name: 'Aerodynamics II', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'AE3511', name: 'Aircraft Structures Laboratory', credits: 2, category: 'PCC' },
      { code: 'AE3581', name: 'CAD Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'AE3691', name: 'Flight Dynamics', credits: 4, category: 'PCC' },
      { code: 'AE3601', name: 'Aircraft Design', credits: 3, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'AE3611', name: 'Aircraft Design Project', credits: 2, category: 'PCC' },
      { code: 'AE3612', name: 'Flight Training / Flight Simulation Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'AE3701', name: 'Wind Tunnel Techniques', credits: 3, category: 'PCC' },
      { code: 'GE3751', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGT-E', name: 'Elective – Management', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'AE3711', name: 'Aero Engine and Airframe Laboratory', credits: 1, category: 'PCC' },
      { code: 'AE3712', name: 'Aircraft Systems Laboratory', credits: 1, category: 'PCC' },
      { code: 'AE3781', name: 'Computational Analysis Laboratory', credits: 1, category: 'PCC' }
    ]
  },
  8: {
    subjects: [
      { code: 'AE8811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// AGRI - Agricultural Engineering
// (Official: Anna University R2021)
// ==================================
const AGRI_DATA = {
  1: {
    subjects: [
      { code: 'IP3151', name: 'Induction Programme', credits: 0, category: 'MC' },
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'AI3201', name: 'Principles and Practices of Crop Production', credits: 3, category: 'PCC' },
      { code: 'BE3252', name: 'Basic Electrical, Electronics and Instrumentation Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BE3272', name: 'Basic Electrical, Electronics and Instrumentation Engineering Laboratory', credits: 2, category: 'ESC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3301', name: 'Fourier Series and Linear Programming', credits: 4, category: 'BSC' },
      { code: 'AI3301', name: 'Principles of Soil Science and Engineering', credits: 3, category: 'PCC' },
      { code: 'AI3302', name: 'Unit Operations in Agricultural Processing', credits: 3, category: 'PCC' },
      { code: 'AI3303', name: 'Fluid Mechanics and Pumps', credits: 3, category: 'PCC' },
      { code: 'ME3491', name: 'Theory of Machines', credits: 3, category: 'PCC' },
      { code: 'CE3351', name: 'Surveying and Levelling', credits: 3, category: 'PCC' },
      { code: 'AI3311', name: 'Fluid Mechanics Laboratory', credits: 2, category: 'PCC' },
      { code: 'AI3312', name: 'Soil Science Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CE3361', name: 'Surveying and Levelling Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'AI3401', name: 'Tractors and Engine Systems', credits: 3, category: 'PCC' },
      { code: 'AI3402', name: 'Soil and Water Conservation Engineering', credits: 3, category: 'PCC' },
      { code: 'AI3403', name: 'Strength of Materials for Agricultural Engineering', credits: 3, category: 'PCC' },
      { code: 'AI3404', name: 'Hydrology and Water Resources Engineering', credits: 3, category: 'PCC' },
      { code: 'ME3391', name: 'Engineering Thermodynamics', credits: 3, category: 'ESC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'AI3411', name: 'Tractor and Farm Engines Laboratory', credits: 1, category: 'PCC' },
      { code: 'AI3412', name: 'Strength of Materials Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'AI3501', name: 'Farm Equipment and Machinery', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'AI3511', name: 'Farm Machinery Laboratory', credits: 2, category: 'PCC' },
      { code: 'AI3512', name: 'ICT in Agricultural Engineering Laboratory', credits: 2, category: 'PCC' },
      { code: 'AI3513', name: 'Summer Training', credits: 1, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'AI3601', name: 'Post-Harvest Technology', credits: 3, category: 'PCC' },
      { code: 'AI3602', name: 'Irrigation and Drainage Engineering', credits: 3, category: 'PCC' },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VII', name: 'Professional Elective VII', credits: 3, category: 'PEC', isElective: true },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'AI3611', name: 'CAD for Agriculture Machinery Laboratory', credits: 2, category: 'PCC' },
      { code: 'AI3612', name: 'Post – Harvest Technology Laboratory', credits: 1, category: 'PCC' },
      { code: 'AI3613', name: 'Irrigation Field Laboratory', credits: 1, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'AI3701', name: 'Remote Sensing and Geographical Information System', credits: 3, category: 'PCC' },
      { code: 'AI3702', name: 'Renewable Energy in Agricultural Engineering', credits: 3, category: 'PCC' },
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'GE3752', name: 'Total Quality Management', credits: 3, category: 'HSMC' },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'AI3711', name: 'Remote Sensing and GIS Laboratory', credits: 2, category: 'PCC' },
      { code: 'AI3712', name: 'Renewable Energy in Agricultural Engineering Laboratory', credits: 1, category: 'PCC' }
    ]
  },
  8: {
    subjects: [
      { code: 'AI3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// ARCH - Architecture
// (Official: Anna University R2021)
// ==================================
const ARCH_DATA = {
  1: {
    subjects: [
      { code: 'IP3151', name: 'Induction Programme', credits: 0, category: 'MC' },
      { code: 'AR3101', name: 'Introduction to Architecture', credits: 3, category: 'PCC' },
      { code: 'AR3102', name: 'Introduction to Language and English Skills', credits: 3, category: 'SEC' },
      { code: 'AR3103', name: 'Mathematics for Architects', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3121', name: 'Geometrical Understanding and Representation', credits: 4, category: 'PCC' },
      { code: 'AR3122', name: 'Art as Cognition and Expression', credits: 4, category: 'PCC' },
      { code: 'AR3111', name: 'Foundational Design Studio', credits: 9, category: 'PCC' }
    ]
  },
  2: {
    subjects: [
      { code: 'AR3201', name: 'World Architecture and Urbanism: Early Civilisations to Renaissance', credits: 3, category: 'PCC' },
      { code: 'AR3202', name: 'Structural Mechanics', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3203', name: 'Environmental Science for Architecture', credits: 3, category: 'BSC & AEC' },
      // NCC Level 1: Grades recorded but not for CGPA, so credits set to 0
      { code: 'NX3251', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'AR3221', name: 'Building Components and their Representation', credits: 4, category: 'PCC' },
      { code: 'AR3222', name: 'Thinking through Diagrams and Models', credits: 4, category: 'PCC' },
      { code: 'AR3211', name: 'Basic Space Design Studio', credits: 9, category: 'PCC' }
    ]
  },
  3: {
    subjects: [
      { code: 'AR3301', name: 'Architecture in India: Early Civilisations to Colonialism', credits: 3, category: 'PCC' },
      { code: 'AR3302', name: 'Structural Systems and their Analysis', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3303', name: 'Climate and Built Environment', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3321', name: 'Non Structural Building Elements and Finishes', credits: 4, category: 'BSC & AEC' },
      { code: 'AR3322', name: 'Digital Drawing, Visualisation and Representation', credits: 4, category: 'SEC' },
      { code: 'AR3311', name: 'Advanced Space Design Studio', credits: 9, category: 'PCC' }
    ]
  },
  4: {
    subjects: [
      { code: 'AR3401', name: 'Regional and Vernacular Built Environments in India', credits: 3, category: 'PCC' },
      { code: 'AR3402', name: 'Structural Design of Masonry and Timber', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3403', name: 'Water Supply and Sanitation in Buildings', credits: 3, category: 'BSC & AEC' },
      // NCC Level 2: Not for CGPA
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'AR3421', name: 'Building Construction with Basic Materials', credits: 4, category: 'BSC & AEC' },
      { code: 'AR3422', name: 'Site Surveying and Planning', credits: 4, category: 'BSC & AEC' },
      { code: 'AR3411', name: 'Rural Habitat Design Studio', credits: 9, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'AR3501', name: 'Architecture and Urbanism of Colonialism and Modernity', credits: 3, category: 'PCC' },
      { code: 'AR3502', name: 'Structural Design of Concrete', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3503', name: 'Electricity, Lighting and Acoustics in Buildings', credits: 3, category: 'BSC & AEC' },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'AR3521', name: 'Concrete in Building Construction', credits: 4, category: 'BSC & AEC' },
      { code: 'AR3511', name: 'Urban Architecture Design Studio', credits: 10, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  6: {
    subjects: [
      { code: 'AR3601', name: 'Specification, Estimation and Budgeting', credits: 3, category: 'PCC' },
      { code: 'AR3602', name: 'Structural Design of Steel', credits: 3, category: 'BSC & AEC' },
      { code: 'AR3603', name: 'Advanced Building Services', credits: 3, category: 'BSC & AEC' },
      // NCC Level 3: Not for CGPA
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'AR3621', name: 'Steel, Glass and Plastic in Building Construction', credits: 4, category: 'BSC & AEC' },
      { code: 'AR3611', name: 'Environmental Design Studio', credits: 10, category: 'PCC' },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  7: {
    subjects: [
      { code: 'AR3701', name: 'Contemporary Architecture: Theories and Practice', credits: 3, category: 'PCC' },
      { code: 'AR3702', name: 'Professional Practice of Architecture', credits: 3, category: 'PAECC' },
      { code: 'AR3703', name: 'Contemporary Housing', credits: 3, category: 'PCC' },
      { code: 'AR3711', name: 'Critical Design Studio', credits: 11, category: 'PCC' },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  8: {
    subjects: [
      { code: 'AR3811', name: 'Practical Training', credits: 26, category: 'PAECC' }
    ]
  },
  9: {
    subjects: [
      { code: 'AR3901', name: 'Urban Design', credits: 3, category: 'PCC' },
      { code: 'AR3902', name: 'Landscape and Ecology', credits: 3, category: 'PCC' },
      { code: 'AR3903', name: 'Construction and Project Management', credits: 3, category: 'PAECC' },
      { code: 'AR3911', name: 'Dissertation', credits: 3, category: 'PAECC' },
      { code: 'AR3912', name: 'Urbanism and Architecture Design Studio', credits: 11, category: 'PCC' },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true }
    ]
  },
  10: {
    subjects: [
      { code: 'AR3081', name: 'Thesis', credits: 23, category: 'PCC' },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true }
    ]
  }
};

// ==================================
// BME - Biomedical Engineering (R2021)
// ==================================
const BME_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'BM3251', name: 'Biosciences for Medical Engineering', credits: 3, category: 'PCC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'BM3252', name: 'Medical Physics', credits: 3, category: 'PCC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      // NCC Level 1: Not for CGPA (Set to 0 credits)
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BM3271', name: 'Biosciences Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3351', name: 'Transforms and Partial Differential Equations', credits: 4, category: 'BSC' },
      { code: 'BM3353', name: 'Fundamentals of Electronic Devices and Circuits', credits: 3, category: 'ESC' },
      { code: 'BM3301', name: 'Sensors and Measurements', credits: 3, category: 'PCC' },
      { code: 'BM3352', name: 'Electric Circuit Analysis', credits: 3, category: 'ESC' },
      { code: 'BM3351', name: 'Anatomy and Human Physiology', credits: 4, category: 'PCC' },
      { code: 'CS3391', name: 'Object Oriented Programming', credits: 3, category: 'ESC' },
      { code: 'BM3361', name: 'Fundamentals of Electronic Devices and Circuits Laboratory', credits: 1.5, category: 'ESC' },
      { code: 'BM3311', name: 'Sensors and Measurements Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3381', name: 'Object Oriented Programming Laboratory', credits: 1.5, category: 'ESC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3355', name: 'Random Processes and Linear Algebra', credits: 4, category: 'BSC' },
      { code: 'BM3491', name: 'Biomedical Instrumentation', credits: 3, category: 'PCC' },
      { code: 'BM3402', name: 'Analog and Digital Integrated Circuits', credits: 3, category: 'PCC' },
      { code: 'BM3451', name: 'Bio Control Systems', credits: 3, category: 'PCC' },
      { code: 'BM3401', name: 'Signal Processing', credits: 4, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      // NCC Level 2: Not for CGPA
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'BM3411', name: 'Biomedical Instrumentation Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'BM3412', name: 'Analog and Digital Integrated Circuits Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'BM3551', name: 'Embedded Systems and IoMT', credits: 3, category: 'PCC' },
      { code: 'BM3591', name: 'Diagnostic and Therapeutic Equipment', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      // Mandatory Course I: Non-credit
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'BM3562', name: 'Embedded Systems and IoMT Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'BM3561', name: 'Diagnostic and Therapeutic Equipment Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CS3491', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'PCC' },
      { code: 'BM3651', name: 'Fundamentals of Healthcare Analytics', credits: 3, category: 'PCC' },
      { code: 'BM3652', name: 'Medical Image Processing', credits: 4, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      // Mandatory Course II: Non-credit
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      // NCC Level 3: Not for CGPA
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'BM3711', name: 'Hospital Training', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'BM3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// BT - Biotechnology (R2021)
// ==================================
const BT_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3252', name: 'Materials Science for Biotechnologists', credits: 3, category: 'PCC' },
      { code: 'BE3252', name: 'Basic Electrical, Electronics and Instrumentation Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BE3272', name: 'Basic Electrical, Electronics and Instrumentation Engineering Laboratory', credits: 2, category: 'ESC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3351', name: 'Transforms and Partial Differential Equations', credits: 4, category: 'BSC' },
      { code: 'BT3392', name: 'Biochemistry', credits: 3, category: 'PCC' },
      { code: 'BT3351', name: 'Cell Biology', credits: 3, category: 'PCC' },
      { code: 'BT3352', name: 'Microbiology', credits: 3, category: 'PCC' },
      { code: 'CH3352', name: 'Fluid Mechanics for Chemical Engineers', credits: 3, category: 'PCC' },
      { code: 'BT3491', name: 'Chemical Process Calculations in Biotechnology', credits: 3, category: 'PCC' },
      { code: 'BT3361', name: 'Biochemistry Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'BT3362', name: 'Cell and Microbiology Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3391', name: 'Probability and Statistics', credits: 4, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'BI3401', name: 'Chemical Thermodynamics and Bio-Thermodynamics', credits: 4, category: 'ESC' },
      { code: 'BT3451', name: 'Analytical Techniques In Biotechnology', credits: 3, category: 'PCC' },
      { code: 'BT3391', name: 'Basic Industrial Biotechnology', credits: 3, category: 'PCC' },
      { code: 'BT3452', name: 'Industrial Enzymology', credits: 3, category: 'PCC' },
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'BI3411', name: 'Chemical Engineering Laboratory-1', credits: 1.5, category: 'PCC' },
      { code: 'BT3461', name: 'Analytical Instrumentation Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'BT3551', name: 'Bioprocess Principles', credits: 3, category: 'PCC' },
      { code: 'BT3552', name: 'Immunology', credits: 3, category: 'PCC' },
      { code: 'BI3501', name: 'Heat and Mass Transfer', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'BT3561', name: 'Immunology Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'BI3511', name: 'Industrial Training / Internship I', credits: 2, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'BI3601', name: 'Chemical Reaction Engineering', credits: 3, category: 'PCC' },
      { code: 'BT3651', name: 'Bioprocess Engineering', credits: 3, category: 'PCC' },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'BI3611', name: 'Chemical Engineering Lab-2', credits: 1.5, category: 'PCC' },
      { code: 'BT3661', name: 'Bioprocess Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'BT3751', name: 'Downstream Processing', credits: 3, category: 'PCC' },
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'BT3761', name: 'Downstream Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'BI3711', name: 'Industrial Training / Internship II', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'BI3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

const EL_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3258', name: 'Physics of Materials', credits: 3, category: 'BSC' },
      { code: 'BE3252', name: 'Basic Electrical, Electronics and Instrumentation Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'CH3251', name: 'Introduction to Chemical Engineering', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BE3272', name: 'Basic Electrical, Electronics and Instrumentation Engineering Laboratory', credits: 2, category: 'ESC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3356', name: 'Differential Equations', credits: 4, category: 'BSC' },
      { code: 'CH3351', name: 'Chemical Process Calculations', credits: 3, category: 'PCC' },
      { code: 'EL3301', name: 'Heat Transfer and its Applications', credits: 3, category: 'PCC' },
      { code: 'EL3302', name: 'Fluid and Solid Operations', credits: 3, category: 'PCC' },
      { code: 'EL3303', name: 'Principles of Electrochemistry', credits: 3, category: 'PCC' },
      { code: 'EL3304', name: 'Instrumental Methods of Analysis', credits: 3, category: 'PCC' },
      { code: 'EL3311', name: 'Computer Aided Drafting and Modeling Laboratory', credits: 2, category: 'ESC' },
      { code: 'EL3312', name: 'Fluid and Solid Operations Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3451', name: 'Transform Techniques', credits: 4, category: 'BSC' },
      { code: 'EL3491', name: 'Mass Transfer', credits: 3, category: 'PCC' },
      { code: 'EL3401', name: 'Chemical Reaction Engineering', credits: 3, category: 'PCC' },
      { code: 'PE3451', name: 'Chemical Engineering Thermodynamics', credits: 3, category: 'PCC' },
      { code: 'EL3402', name: 'Electrodics and Electrocatalysis', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'EL3411', name: 'Heat and Mass Transfer Laboratory', credits: 2, category: 'PCC' },
      { code: 'EL3412', name: 'Electrochemistry Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'EL3501', name: 'Electrochemical Reaction Engineering', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'EL3511', name: 'Chemical and Electrochemical Reaction Engineering Laboratory', credits: 2, category: 'PCC' },
      { code: 'EL3512', name: 'Industrial Training / Internship I', credits: 2, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CH3651', name: 'Process Dynamics and Control', credits: 3, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VII', name: 'Professional Elective VII', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VIII', name: 'Professional Elective VIII', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'EL3611', name: 'Process Dynamics and Control Laboratory', credits: 2, category: 'PCC' },
      { code: 'EL3612', name: 'Electrochemical Processes Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CH3651', name: 'Process Dynamics and Control', credits: 3, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VII', name: 'Professional Elective VII', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VIII', name: 'Professional Elective VIII', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'EL3611', name: 'Process Dynamics and Control Laboratory', credits: 2, category: 'PCC' },
      { code: 'EL3612', name: 'Electrochemical Processes Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'EL3701', name: 'Science and Technology of Lead Acid Batteries', credits: 3, category: 'PCC' },
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'EL3711', name: 'Computer Applications in Chemical Engineering Laboratory', credits: 2, category: 'PCC' },
      { code: 'EL3712', name: 'Industrial Training / Internship II', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'EL3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// CH - Chemical Engineering (R2021)
// ==================================
const CH_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3258', name: 'Physics of Materials', credits: 3, category: 'BSC' },
      { code: 'BE3252', name: 'Basic Electrical, Electronics and Instrumentation Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'CH3251', name: 'Introduction to Chemical Engineering', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'BE3272', name: 'Basic Electrical, Electronics and Instrumentation Engineering Laboratory', credits: 2, category: 'ESC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3356', name: 'Differential Equations', credits: 4, category: 'BSC' },
      { code: 'CH3301', name: 'Basic Mechanical Engineering', credits: 3, category: 'ESC' },
      { code: 'CH3302', name: 'Mechanics of Solids', credits: 3, category: 'ESC' },
      { code: 'CH3351', name: 'Chemical Process Calculations', credits: 3, category: 'PCC' },
      { code: 'CH3352', name: 'Fluid Mechanics for Chemical Engineers', credits: 3, category: 'PCC' },
      { code: 'CH3303', name: 'Chemical Process Industries', credits: 3, category: 'PCC' },
      { code: 'CH3311', name: 'Basic Mechanical Engineering Laboratory', credits: 1.5, category: 'ESC' },
      { code: 'CH3312', name: 'Technical Analysis Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'MA3451', name: 'Transform Techniques', credits: 4, category: 'BSC' },
      { code: 'CH3451', name: 'Mass Transfer I', credits: 3, category: 'PCC' },
      { code: 'PC3352', name: 'Mechanical Operations', credits: 3, category: 'PCC' },
      { code: 'CH3401', name: 'Chemical Engineering Thermodynamics - I', credits: 3, category: 'PCC' },
      { code: 'CH3491', name: 'Heat Transfer', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'CH3411', name: 'Fluid Mechanics Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3412', name: 'Mechanical Operations Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'CH3501', name: 'Chemical Engineering Thermodynamics - II', credits: 3, category: 'PCC' },
      { code: 'CH3551', name: 'Mass Transfer II', credits: 3, category: 'PCC' },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'CH3511', name: 'Computational Chemical Engineering Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3512', name: 'Heat Transfer Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3561', name: 'Mass Transfer Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3513', name: 'Industrial Training / Internship I', credits: 1, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CH3601', name: 'Chemical Reaction Engineering - I', credits: 3, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'CH3651', name: 'Process Dynamics and Control', credits: 3, category: 'PCC' },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'CH3611', name: 'Chemical Reaction Engineering Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3612', name: 'Process Equipment Design and Drawing', credits: 1.5, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'CH3701', name: 'Chemical Reaction Engineering II', credits: 3, category: 'PCC' },
      { code: 'CH3702', name: 'Transport Phenomena', credits: 3, category: 'PCC' },
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'CH3711', name: 'Process Control Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CH3712', name: 'Industrial Training / Internship II', credits: 1, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'CH3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// CC - Computer and Communication Engineering (R2021)
// ==================================
const CC_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3256', name: 'Physics for Information Science', credits: 3, category: 'BSC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'CS3251', name: 'Programming in C', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'CS3271', name: 'Programming in C Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3354', name: 'Discrete Mathematics', credits: 4, category: 'BSC' },
      { code: 'CS3352', name: 'Foundations of Data Science', credits: 3, category: 'PCC' },
      { code: 'EC3354', name: 'Signals and Systems', credits: 4, category: 'PCC' },
      { code: 'CD3291', name: 'Data Structures and Algorithms', credits: 3, category: 'PCC' },
      { code: 'CS3351', name: 'Digital Principles and Computer Organization', credits: 4, category: 'PCC' },
      { code: 'CD3281', name: 'Data Structures and Algorithms Laboratory', credits: 2, category: 'PCC' },
      { code: 'CS3361', name: 'Data Science Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'EC3491', name: 'Communication Systems', credits: 3, category: 'PCC' },
      { code: 'CS3491', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'PCC' },
      { code: 'AL3452', name: 'Operating Systems', credits: 4, category: 'PCC' },
      { code: 'CS3492', name: 'Database Management Systems', credits: 3, category: 'PCC' },
      { code: 'CS3391', name: 'Object Oriented Programming', credits: 3, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'EC3461', name: 'Communication Systems Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3481', name: 'Database Management Systems Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3381', name: 'Object Oriented Programming Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'EC3492', name: 'Digital Signal Processing', credits: 4, category: 'PCC' },
      { code: 'CS3591', name: 'Computer Networks', credits: 4, category: 'PCC' },
      { code: 'CS3551', name: 'Distributed Computing', credits: 3, category: 'PCC' },
      { code: 'CB3491', name: 'Cryptography and Cyber Security', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'IT3681', name: 'Mobile Application Development Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CCS356', name: 'Object Oriented Software Engineering', credits: 4, category: 'PCC' },
      { code: 'ET3491', name: 'Embedded Systems and IoT Design', credits: 4, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Management Elective', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true },
      { code: 'CO3711', name: 'Summer internship', credits: 2, category: 'EEC' }
    ]
  },
  8: {
    subjects: [
      { code: 'CO3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// CSD - Computer Science and Design (R2021)
// ==================================
const CSD_DATA = {
  1: {
    subjects: [
      { code: 'HS3152', name: 'Professional English - I', credits: 3, category: 'HSMC' },
      { code: 'MA3151', name: 'Matrices and Calculus', credits: 4, category: 'BSC' },
      { code: 'PH3151', name: 'Engineering Physics', credits: 3, category: 'BSC' },
      { code: 'CY3151', name: 'Engineering Chemistry', credits: 3, category: 'BSC' },
      { code: 'GE3151', name: 'Problem Solving and Python Programming', credits: 3, category: 'ESC' },
      { code: 'GE3152', name: 'Heritage of Tamils', credits: 1, category: 'HSMC' },
      { code: 'GE3171', name: 'Problem Solving and Python Programming Laboratory', credits: 2, category: 'ESC' },
      { code: 'BS3171', name: 'Physics and Chemistry Laboratory', credits: 2, category: 'BSC' },
      { code: 'GE3172', name: 'English Laboratory', credits: 1, category: 'EEC' }
    ]
  },
  2: {
    subjects: [
      { code: 'HS3252', name: 'Professional English - II', credits: 2, category: 'HSMC' },
      { code: 'MA3251', name: 'Statistics and Numerical Methods', credits: 4, category: 'BSC' },
      { code: 'PH3256', name: 'Physics for Information Science', credits: 3, category: 'BSC' },
      { code: 'BE3251', name: 'Basic Electrical and Electronics Engineering', credits: 3, category: 'ESC' },
      { code: 'GE3251', name: 'Engineering Graphics', credits: 4, category: 'ESC' },
      { code: 'CD3291', name: 'Data Structures and Algorithms', credits: 3, category: 'PCC' },
      { code: 'GE3252', name: 'Tamils and Technology', credits: 1, category: 'HSMC' },
      { code: 'NCC-I', name: 'NCC Credit Course Level 1', credits: 0, category: 'MC' },
      { code: 'GE3271', name: 'Engineering Practices Laboratory', credits: 2, category: 'ESC' },
      { code: 'CD3281', name: 'Data Structures and Algorithms Laboratory', credits: 2, category: 'PCC' },
      { code: 'GE3272', name: 'Communication Laboratory / Foreign Language', credits: 2, category: 'EEC' }
    ]
  },
  3: {
    subjects: [
      { code: 'MA3304', name: 'Discrete Mathematical Structures', credits: 4, category: 'BSC' },
      { code: 'CS3492', name: 'Database Management Systems', credits: 3, category: 'PCC' },
      { code: 'CS3391', name: 'Object Oriented Programming', credits: 3, category: 'PCC' },
      { code: 'CD3302', name: 'Human Computer Interaction', credits: 3, category: 'PCC' },
      { code: 'CD3301', name: 'Data Analytics and Visualization', credits: 4, category: 'PCC' },
      { code: 'CS3351', name: 'Digital Principles and Computer Organization', credits: 4, category: 'PCC' },
      { code: 'CS3381', name: 'Object Oriented Programming Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'CS3481', name: 'Database Management Systems Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'GE3361', name: 'Professional Development', credits: 1, category: 'EEC' }
    ]
  },
  4: {
    subjects: [
      { code: 'CD3402', name: 'Visual Design and Communication', credits: 3, category: 'PCC' },
      { code: 'AL3452', name: 'Operating Systems', credits: 4, category: 'PCC' },
      { code: 'CD3403', name: 'Computer Graphics', credits: 4, category: 'PCC' },
      { code: 'CD3401', name: 'Fundamentals of Computer Networks', credits: 3, category: 'PCC' },
      { code: 'CS3491', name: 'Artificial Intelligence and Machine Learning', credits: 4, category: 'PCC' },
      { code: 'GE3451', name: 'Environmental Sciences and Sustainability', credits: 2, category: 'BSC' },
      { code: 'NCC-II', name: 'NCC Credit Course Level 2', credits: 0, category: 'MC' },
      { code: 'CD3412', name: 'Visual Design and Communication Laboratory', credits: 2, category: 'PCC' },
      { code: 'CD3411', name: 'IOT Based Design Laboratory', credits: 2, category: 'PCC' }
    ]
  },
  5: {
    subjects: [
      { code: 'CD3502', name: 'Mixed Reality', credits: 3, category: 'PCC' },
      { code: 'CD3501', name: 'Game Design', credits: 4, category: 'PCC' },
      { code: 'CS3551', name: 'Distributed Computing', credits: 3, category: 'PCC' },
      { code: 'PE-I', name: 'Professional Elective I', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-II', name: 'Professional Elective II', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-I', name: 'Mandatory Course-I', credits: 0, category: 'MC' },
      { code: 'CD3511', name: 'Mixed Reality Laboratory', credits: 2, category: 'PCC' },
      { code: 'CD3512', name: 'Summer Internship', credits: 2, category: 'EEC' }
    ]
  },
  6: {
    subjects: [
      { code: 'CD3601', name: 'Web Design and Development', credits: 3, category: 'PCC' },
      { code: 'OE-I', name: 'Open Elective I', credits: 3, category: 'OEC', isElective: true },
      { code: 'PE-III', name: 'Professional Elective III', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-IV', name: 'Professional Elective IV', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-V', name: 'Professional Elective V', credits: 3, category: 'PEC', isElective: true },
      { code: 'PE-VI', name: 'Professional Elective VI', credits: 3, category: 'PEC', isElective: true },
      { code: 'MC-II', name: 'Mandatory Course-II', credits: 0, category: 'MC' },
      { code: 'NCC-III', name: 'NCC Credit Course Level 3', credits: 0, category: 'MC' },
      { code: 'CD3611', name: 'Web Designs Development Laboratory', credits: 1.5, category: 'PCC' },
      { code: 'IT3681', name: 'Mobile Applications Development Laboratory', credits: 1.5, category: 'PCC' }
    ]
  },
  7: {
    subjects: [
      { code: 'GE3791', name: 'Human Values and Ethics', credits: 2, category: 'HSMC' },
      { code: 'MGMT-E', name: 'Elective - Management', credits: 3, category: 'HSMC', isElective: true },
      { code: 'OE-II', name: 'Open Elective II', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-III', name: 'Open Elective III', credits: 3, category: 'OEC', isElective: true },
      { code: 'OE-IV', name: 'Open Elective IV', credits: 3, category: 'OEC', isElective: true }
    ]
  },
  8: {
    subjects: [
      { code: 'CD3811', name: 'Project Work / Internship', credits: 10, category: 'EEC' }
    ]
  }
};

// ==================================
// Master Syllabus Lookup
// ==================================
const SYLLABUS_DATA = {
  'CSE': CSE_DATA,
  'IT': IT_DATA,
  'AIDS': AIDS_DATA,
  'ECE': ECE_DATA,
  'EEE': EEE_DATA,
  'MECH': MECH_DATA,
  'CIVIL': CIVIL_DATA,
  'AERO': AERO_DATA,
  'AGRI': AGRI_DATA,
  'ARCH': ARCH_DATA,
  'BME': BME_DATA,
  'BT': BT_DATA,
  'CC': CC_DATA,
  'CSD': CSD_DATA,
  'CH': CH_DATA,
  'EL': EL_DATA,
  'CUSTOM': {}
};

// Professional Elective Options (Reference for CSE)
const PROFESSIONAL_ELECTIVES = [
  { code: 'CCS354', name: 'Network Security', credits: 3 },
  { code: 'CCS355', name: 'Neural Networks and Deep Learning', credits: 3 },
  { code: 'CCS356', name: 'Object Oriented Software Engineering', credits: 3 },
  { code: 'CCS357', name: 'Optimization Techniques', credits: 3 },
  { code: 'CCS358', name: 'Parallel and Distributed Computing', credits: 3 },
  { code: 'CCS359', name: 'Quantum Computing', credits: 3 },
  { code: 'CCS360', name: 'R Programming', credits: 3 },
  { code: 'CCS335', name: 'Cloud Computing', credits: 3 },
  { code: 'CCS340', name: 'Cyber Security', credits: 3 },
  { code: 'CCS341', name: 'Data Warehousing and Data Mining', credits: 3 },
  { code: 'CCS345', name: 'Ethics and AI', credits: 3 },
  { code: 'CCS346', name: 'Full Stack Development', credits: 3 },
  { code: 'CCS347', name: 'Game Development', credits: 3 }
];

const MANAGEMENT_ELECTIVES = [
  { code: 'GE3751', name: 'Principles of Management', credits: 3 },
  { code: 'GE3752', name: 'Total Quality Management', credits: 3 },
  { code: 'GE3753', name: 'Engineering Economics and Financial Accounting', credits: 3 },
  { code: 'GE3754', name: 'Human Resource Management', credits: 3 },
  { code: 'GE3792', name: 'Industrial Management', credits: 3 }
];
