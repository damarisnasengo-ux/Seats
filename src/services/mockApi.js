// SeatSync Mock API — vanilla JS port of mockApi.ts
// All business logic preserved: conflict detection, role-based status, in-memory DB

import { INITIAL_VENUES, MOCK_USERS } from '../constants/theme';

const TODAY = new Date().toISOString().split('T')[0];

// ── In-memory database ────────────────────────────────────────────
let dbBookings = [
  { id: 'b1', userId: 'u1', venueId: 'v1', purpose: 'Advanced Algorithms',      date: TODAY, startTime: '09:00', endTime: '11:00', status: 'CONFIRMED', institution: 'jkuat' },
  { id: 'b2', userId: 'u2', venueId: 'v2', purpose: 'Data Science Project',     date: TODAY, startTime: '14:00', endTime: '16:00', status: 'PENDING',   institution: 'jkuat' },
  { id: 'b3', userId: 'u1', venueId: 'v1', purpose: 'Operating Systems Lab',    date: TODAY, startTime: '13:00', endTime: '14:00', status: 'CONFIRMED', institution: 'jkuat' },
];

let dbMessages = [
  { id: 'm1', senderId: 'u3', receiverId: 'u1', text: 'Dr. James, the lecture hall for tomorrow is confirmed.',    timestamp: '10:30 AM' },
  { id: 'm2', senderId: 'u1', receiverId: 'u3', text: 'Thank you for the update.',                                  timestamp: '10:35 AM' },
  { id: 'm3', senderId: 'u2', receiverId: 'u1', text: 'Good morning Dr. James, can we reschedule to 3pm?',         timestamp: '09:00 AM' },
];

export const mockApi = {

  fetchVenues: () =>
    new Promise(resolve => setTimeout(() => resolve([...INITIAL_VENUES]), 600)),

  fetchBookings: () =>
    new Promise(resolve => setTimeout(() => resolve([...dbBookings]), 800)),

  // Same conflict algorithm as the web app
  checkConflict: (venueId, date, start, end) => {
    const reqStart = new Date(`${date}T${start}`);
    const reqEnd   = new Date(`${date}T${end}`);
    return dbBookings.some(b => {
      if (b.venueId !== venueId || b.date !== date || b.status === 'CANCELLED') return false;
      const bStart = new Date(`${date}T${b.startTime}`);
      const bEnd   = new Date(`${date}T${b.endTime}`);
      return reqStart < bEnd && reqEnd > bStart;
    });
  },

  createBooking: async (data, role) => {
    await new Promise(r => setTimeout(r, 1000));
    if (role === 'STUDENT') throw new Error('Students are not authorized to book venues.');
    if (mockApi.checkConflict(data.venueId, data.date, data.startTime, data.endTime))
      throw new Error('Venue is already booked for this time slot.');
    const booking = { ...data, id: `b${Date.now()}`, status: role === 'ADMIN' ? 'CONFIRMED' : 'PENDING' };
    dbBookings.push(booking);
    return booking;
  },

  updateBookingStatus: async (id, status) => {
    await new Promise(r => setTimeout(r, 500));
    dbBookings = dbBookings.map(b => b.id === id ? { ...b, status } : b);
  },

  fetchMessages: (userId, otherId) =>
    new Promise(resolve => setTimeout(() => {
      resolve(dbMessages.filter(m =>
        (m.senderId === userId && m.receiverId === otherId) ||
        (m.senderId === otherId && m.receiverId === userId)
      ));
    }, 400)),

  sendMessage: (senderId, receiverId, text) =>
    new Promise(resolve => setTimeout(() => {
      const msg = {
        id: `m${Date.now()}`, senderId, receiverId, text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      dbMessages.push(msg);
      resolve(msg);
    }, 300)),

  getContacts: userId => MOCK_USERS.filter(u => u.id !== userId),
};
