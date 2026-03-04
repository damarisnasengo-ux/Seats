// ─── COLORS ───────────────────────────────────────────────────────────────────
export const COLORS = {
  primary:  '#043C5C',
  accent:   '#E1D4B7',
  bg:       '#FFFFD0',
  darkBg:   '#021019',
  white:    '#FFFFFF',
  slate400: '#94A3B8',
  slate200: '#E2E8F0',
  slate100: '#F1F5F9',
  slate50:  '#F8FAFC',
  emerald:  '#10B981',
  orange:   '#FB923C',
  red:      '#EF4444',
  purple:   '#A78BFA',
};

export const ROLE_COLORS = {
  STUDENT:   '#2DD4BF',
  CLASS_REP: '#FB923C',
  LECTURER:  '#4ADE80',
  ADMIN:     '#A78BFA',
};

export const STATUS_COLORS = {
  CONFIRMED: '#10B981',
  PENDING:   '#FB923C',
  CANCELLED: '#EF4444',
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
export const INSTITUTIONS = [
  { id: 'jkuat',  name: 'JKUAT',  fullName: 'Jomo Kenyatta University of Agriculture and Technology' },
  { id: 'uon',    name: 'UON',    fullName: 'University of Nairobi' },
  { id: 'uoe',    name: 'UOE',    fullName: 'University of Eldoret' },
  { id: 'moi',    name: 'MOI',    fullName: 'Moi University' },
  { id: 'ku',     name: 'KU',     fullName: 'Kenyatta University' },
  { id: 'maseno', name: 'Maseno', fullName: 'Maseno University' },
  { id: 'mku',    name: 'MKU',    fullName: 'Mount Kenya University' },
];

export const MOCK_USERS = [
  { id: 'u1', name: 'Dr. James Mwangi', email: 'james@campus.edu',  role: 'LECTURER'  },
  { id: 'u2', name: 'Sarah Chen',       email: 'sarah@student.edu', role: 'CLASS_REP' },
  { id: 'u3', name: 'Admin Root',       email: 'admin@campus.edu',  role: 'ADMIN'     },
  { id: 'u4', name: 'Mark Otieno',      email: 'mark@student.edu',  role: 'STUDENT'   },
];

export const VENUES = [
  { id: 'v1', institution: 'jkuat', name: 'Juja Hall A1',     capacity: 120, location: 'Science Block',    floor: 1, amenities: ['Projector','AC'] },
  { id: 'v2', institution: 'jkuat', name: 'CLB Room 3',       capacity: 80,  location: 'Central Complex',  floor: 2, amenities: ['Smart Board'] },
  { id: 'v3', institution: 'uon',   name: 'Taifa Hall',       capacity: 500, location: 'Main Campus',      floor: 1, amenities: ['Stage','PA'] },
  { id: 'v4', institution: 'uon',   name: 'Tower Rm 2',       capacity: 30,  location: 'UoN Towers',       floor: 5, amenities: ['Whiteboard'] },
  { id: 'v5', institution: 'moi',   name: 'Library Hall',     capacity: 200, location: 'Main Campus',      floor: 1, amenities: ['Wi-Fi'] },
  { id: 'v6', institution: 'uoe',   name: 'Main Auditorium',  capacity: 300, location: 'Main Hall',        floor: 1, amenities: ['AC','PA'] },
  { id: 'v7', institution: 'ku',    name: 'KU Lecture Hall 1',capacity: 150, location: 'Main Block',       floor: 2, amenities: ['Projector'] },
  { id: 'v8', institution: 'maseno',name: 'Maseno Seminar Rm',capacity: 60,  location: 'Arts Complex',     floor: 1, amenities: ['Whiteboard','Wi-Fi'] },
];

const TODAY = new Date().toISOString().split('T')[0];

export const INITIAL_BOOKINGS = [
  { id: 'b1', userId: 'u1', venueId: 'v1', purpose: 'Advanced Algorithms',       date: TODAY, startTime: '09:00', endTime: '11:00', status: 'CONFIRMED', institution: 'jkuat' },
  { id: 'b2', userId: 'u2', venueId: 'v2', purpose: 'Data Science Project Group', date: TODAY, startTime: '14:00', endTime: '16:00', status: 'PENDING',   institution: 'jkuat' },
  { id: 'b3', userId: 'u1', venueId: 'v1', purpose: 'Operating Systems Tutorial', date: TODAY, startTime: '13:00', endTime: '14:00', status: 'CONFIRMED', institution: 'jkuat' },
];

export const INITIAL_MESSAGES = [
  { id: 'm1', senderId: 'u3', receiverId: 'u1', text: 'Dr. James, the lecture hall for tomorrow is confirmed.',    timestamp: '10:30 AM' },
  { id: 'm2', senderId: 'u1', receiverId: 'u3', text: 'Thank you for the update.',                                  timestamp: '10:35 AM' },
  { id: 'm3', senderId: 'u2', receiverId: 'u1', text: 'Good morning Dr. James, can we reschedule our session?',    timestamp: '09:00 AM' },
  { id: 'm4', senderId: 'u1', receiverId: 'u2', text: 'Yes, let\'s move it to Thursday at 3pm. Hall B is free.',   timestamp: '09:15 AM' },
];

export const TIERS = [
  { id: 'starter',   name: 'Department Pilot',       price: 80000,  months: 3, features: ['1 Department','Up to 5 Venues','Standard Support'] },
  { id: 'core',      name: 'Faculty Core',            price: 250000, months: 4, features: ['1 Full Faculty','Up to 20 Venues','Priority Support'], popular: true },
  { id: 'blueprint', name: 'Institutional Blueprint', price: 400000, months: 6, features: ['Whole Campus','Unlimited Venues','24/7 Support','AI Exam Allocation'] },
];
