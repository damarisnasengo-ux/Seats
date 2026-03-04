// ─── In-memory store (replaces DB) ───────────────────────────────────────────
import { INITIAL_BOOKINGS, INITIAL_MESSAGES } from '../constants';

let _bookings = [...INITIAL_BOOKINGS];
let _messages = [...INITIAL_MESSAGES];

// ─── Bookings ─────────────────────────────────────────────────────────────────
export function getBookings() { return [..._bookings]; }

export function createBooking(booking) {
  const newB = { ...booking, id: `b${Date.now()}` };
  _bookings = [..._bookings, newB];
  return newB;
}

export function updateBookingStatus(id, status) {
  _bookings = _bookings.map(b => b.id === id ? { ...b, status } : b);
}

export function checkConflict(venueId, date, startTime, endTime) {
  const reqStart = new Date(`${date}T${startTime}`);
  const reqEnd   = new Date(`${date}T${endTime}`);
  return _bookings.some(b => {
    if (b.venueId !== venueId || b.date !== date || b.status === 'CANCELLED') return false;
    const bStart = new Date(`${date}T${b.startTime}`);
    const bEnd   = new Date(`${date}T${b.endTime}`);
    return reqStart < bEnd && reqEnd > bStart;
  });
}

// ─── Messages ─────────────────────────────────────────────────────────────────
export function getMessages() { return [..._messages]; }

export function sendMessage(msg) {
  const newM = { ...msg, id: `m${Date.now()}` };
  _messages = [..._messages, newM];
  return newM;
}

export function getConversation(userId, contactId) {
  return _messages.filter(m =>
    (m.senderId === userId && m.receiverId === contactId) ||
    (m.senderId === contactId && m.receiverId === userId)
  );
}
