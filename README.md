# SeatSync Mobile

Campus venue booking app built with **React Native + Expo**, running the same logic and UI style as the web version.

---

## Quick Start (Localhost Testing on Your Phone)

### Prerequisites

- Node.js 18+
- npm or yarn
- The **Expo Go** app on your phone (iOS App Store / Google Play)

### 1. Install dependencies

```bash
cd seatsync-mobile
npm install
```

### 2. Start the dev server

```bash
npm start
```

This opens the Expo Dev Tools in your browser and shows a **QR code**.

### 3. Open on your phone

- **iOS**: Open the Camera app → scan the QR code → tap the banner to open in Expo Go
- **Android**: Open the Expo Go app → tap "Scan QR code" → scan the QR code

> ⚠️ **Your phone and computer must be on the same Wi-Fi network.**

### If Wi-Fi doesn't work (different networks / mobile data)

```bash
npm run tunnel
```

This creates an ngrok tunnel. Scan the tunnel QR code from anywhere.

---

## Project Structure

```
seatsync-mobile/
├── App.js                    ← Root app, navigation, auth flow
├── app.json                  ← Expo config
├── babel.config.js
├── package.json
├── assets/                   ← Icons and splash screen
└── src/
    ├── constants/
    │   └── index.js          ← Colors, mock data, institutions, venues, tiers
    ├── services/
    │   └── store.js          ← In-memory data store (bookings, messages)
    ├── components/
    │   └── index.js          ← Shared UI: Badge, Btn, Card, StatCard, EmptyState
    └── screens/
        ├── SplashScreen.js           ← Animated boot screen
        ├── InstitutionSelectScreen.js← Pick university node
        ├── LoginScreen.js            ← Role simulation login
        ├── DashboardScreen.js        ← Home: stats, sessions, approvals
        ├── BookScreen.js             ← Reserve a venue with conflict detection
        ├── ScheduleScreen.js         ← Weekly timetable with live clock
        ├── MyBookingsScreen.js       ← User's bookings with cancel
        ├── ChatScreen.js             ← Role-to-role messaging
        ├── ApprovalsScreen.js        ← Admin approval queue
        ├── BillingScreen.js          ← KES subscription management
        └── ProfileScreen.js          ← User profile + sign out
```

---

## Dev Role Simulation

Use the Login screen's quick-switch buttons to test each role:

| Role       | Email                   | Access                                          |
|------------|-------------------------|-------------------------------------------------|
| Admin      | admin@campus.edu        | All screens including Approvals & Billing        |
| Lecturer   | james@campus.edu        | Dashboard, Reserve, Schedule, Bookings, Messages |
| Class Rep  | sarah@student.edu       | Same as Lecturer (bookings go to PENDING)        |
| Student    | mark@student.edu        | Can view but cannot make bookings               |

---

## App Flow

```
Splash → Institution Select → Login → Main App (Tab Nav)
                                        ├── Dashboard
                                        ├── Reserve
                                        ├── Schedule
                                        ├── My Bookings
                                        ├── Messages
                                        ├── Approvals (Admin)
                                        ├── Billing (Admin)
                                        └── Profile
```

---

## Connecting to the Real Backend

The app currently uses an in-memory store (`src/services/store.js`). To connect to the MERN backend from the ERP integration session:

1. Replace `store.js` calls with `fetch()` calls to `http://YOUR_LAN_IP:5000/api/...`
2. Use `AsyncStorage` (already installed) to persist the JWT token
3. All API routes are already documented in the backend session

### Example: Real API booking

```js
// src/services/api.js
const BASE = 'http://192.168.1.XX:5000/api'; // your LAN IP

export async function createBooking(data, token) {
  const res = await fetch(`${BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  return res.json();
}
```

---

## UI Style Reference

| Token          | Value       |
|----------------|-------------|
| Primary        | `#043C5C`   |
| Accent (cream) | `#E1D4B7`   |
| Background     | `#FFFFD0`   |
| Student        | `#2DD4BF`   |
| Class Rep      | `#FB923C`   |
| Lecturer       | `#4ADE80`   |
| Admin          | `#A78BFA`   |
