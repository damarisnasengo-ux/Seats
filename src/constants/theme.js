// SeatSync Design Tokens — direct port of web app constants.ts

export const COLORS = {
  primary:        '#043C5C',
  accent:         '#E1D4B7',
  secondary:      '#0EA5E9',
  background:     '#FFFFD0',
  darkBackground: '#021019',
  text:           '#1E293B',
  darkText:       '#F1F5F9',
  success:        '#10B981',
  warning:        '#F59E0B',
  danger:         '#EF4444',
  muted:          '#64748B',
  card:           '#FFFFFF',
  border:         '#E2E8F0',
  darkCard:       '#0d1b2a',
  darkBorder:     '#1a3245',
};

export const ROLE_COLORS = {
  STUDENT:   '#2DD4BF',
  CLASS_REP: '#FB923C',
  LECTURER:  '#4ADE80',
  ADMIN:     '#A78BFA',
};

export const INSTITUTIONS = [
  { id: 'jkuat',  name: 'JKUAT',  fullName: 'Jomo Kenyatta University of Agriculture and Technology' },
  { id: 'uon',    name: 'UON',    fullName: 'University of Nairobi' },
  { id: 'uoe',    name: 'UOE',    fullName: 'University of Eldoret' },
  { id: 'moi',    name: 'MOI',    fullName: 'Moi University' },
  { id: 'ku',     name: 'KU',     fullName: 'Kenyatta University' },
  { id: 'maseno', name: 'Maseno', fullName: 'Maseno University' },
  { id: 'mku',    name: 'MKU',    fullName: 'Mount Kenya University' },
];

export const SUBSCRIPTION_TIERS = [
  {
    id: 'starter', name: 'Department Pilot', price: 80000, durationMonths: 3,
    features: ['1 Department', 'Up to 5 Venues', 'Standard Support', 'Core Analytics'],
  },
  {
    id: 'core', name: 'Faculty Core', price: 250000, durationMonths: 4, isPopular: true,
    features: ['1 Full Faculty', 'Up to 20 Venues', 'Priority Support', 'Advanced Conflict Checking'],
  },
  {
    id: 'blueprint', name: 'Institutional Blueprint', price: 400000, durationMonths: 6,
    features: ['Whole Campus', 'Unlimited Venues', '24/7 Dedicated Support', 'Exam Allocation AI', 'Custom Branding'],
  },
];

export const INITIAL_VENUES = [
  { id: 'v1',  institution: 'jkuat',  name: 'Juja Hall A1',    capacity: 120, location: 'Science Block',  floor: 1, amenities: ['Projector', 'AC'] },
  { id: 'v2',  institution: 'jkuat',  name: 'CLB Room 3',      capacity: 80,  location: 'Central Complex', floor: 2, amenities: ['Smart Board'] },
  { id: 'v3',  institution: 'moi',    name: 'Library Hall',    capacity: 200, location: 'Main Campus',     floor: 1, amenities: ['Wi-Fi', 'PA System'] },
  { id: 'v4',  institution: 'moi',    name: 'Moi Lab 7',       capacity: 50,  location: 'Tech Wing',       floor: 3, amenities: ['Computers'] },
  { id: 'v5',  institution: 'uon',    name: 'Taifa Hall',      capacity: 500, location: 'Main Campus',     floor: 1, amenities: ['Stage', 'Sound System'] },
  { id: 'v6',  institution: 'uon',    name: 'Tower Rm 2',      capacity: 30,  location: 'UoN Towers',      floor: 5, amenities: ['Whiteboard'] },
  { id: 'v7',  institution: 'uoe',    name: 'Main Auditorium', capacity: 300, location: 'Main Hall',       floor: 1, amenities: ['AC', 'PA System'] },
  { id: 'v8',  institution: 'ku',     name: 'Oshwal Hall',     capacity: 250, location: 'Thika Rd Campus', floor: 1, amenities: ['Projector'] },
  { id: 'v9',  institution: 'maseno', name: 'Lakeside Rm A',   capacity: 100, location: 'Siriba Campus',   floor: 2, amenities: ['AC'] },
  { id: 'v10', institution: 'mku',    name: 'Alumni Hall',     capacity: 400, location: 'Thika Main',      floor: 1, amenities: ['Sound System'] },
];

export const MOCK_USERS = [
  { id: 'u1', name: 'Dr. James Mwangi', email: 'james@campus.edu',  role: 'LECTURER',  institution: 'jkuat' },
  { id: 'u2', name: 'Sarah Chen',       email: 'sarah@student.edu', role: 'CLASS_REP', institution: 'jkuat' },
  { id: 'u3', name: 'Admin Root',       email: 'admin@campus.edu',  role: 'ADMIN',     institution: 'jkuat' },
  { id: 'u4', name: 'Mark Otieno',      email: 'mark@student.edu',  role: 'STUDENT',   institution: 'jkuat' },
];
