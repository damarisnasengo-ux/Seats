import React, { useState, useMemo, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, VENUES } from '../constants';
import { Card, Badge, EmptyState } from '../components';

const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function getWeek() {
  const n    = new Date();
  const jsDay= n.getDay(); // 0=Sun
  const diff = jsDay === 0 ? -6 : 1 - jsDay;
  const mon  = new Date(n); mon.setDate(n.getDate() + diff);
  return DAY_LABELS.map((lbl, i) => {
    const d = new Date(mon); d.setDate(mon.getDate() + i);
    return {
      lbl,
      num: d.getDate(),
      iso: d.toISOString().split('T')[0],
      today: d.toDateString() === n.toDateString(),
    };
  });
}

export default function ScheduleScreen({ user, bookings }) {
  const rc    = ROLE_COLORS[user.role] || COLORS.primary;
  const week  = useMemo(() => getWeek(), []);
  const todayIdx = week.findIndex(d => d.today);
  const [dayIdx, setDayIdx] = useState(todayIdx >= 0 ? todayIdx : 0);
  const [now,    setNow]    = useState(new Date());

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(iv);
  }, []);

  const daily = useMemo(() =>
    bookings
      .filter(b => b.date === week[dayIdx].iso && b.status === 'CONFIRMED')
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [bookings, dayIdx, week]
  );

  const venueMap = {};
  VENUES.forEach(v => { venueMap[v.id] = v; });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.pageTitle}>Campus Schedule</Text>
            <Text style={styles.pageSub}>Academic venue timetable</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.clockLabel}>Current Time</Text>
            <Text style={[styles.clock, { color: rc }]}>
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Text>
          </View>
        </View>

        {/* Day picker */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
          {week.map((d, i) => (
            <TouchableOpacity
              key={d.lbl}
              onPress={() => setDayIdx(i)}
              style={[
                styles.dayBtn,
                i === dayIdx
                  ? [styles.dayBtnActive, { backgroundColor: rc, shadowColor: rc }]
                  : styles.dayBtnInactive,
              ]}
            >
              {d.today && (
                <View style={[styles.todayPill, { backgroundColor: COLORS.accent }]}>
                  <Text style={[styles.todayText, { color: COLORS.primary }]}>Today</Text>
                </View>
              )}
              <Text style={[styles.dayLabel, i === dayIdx ? { color: '#FFF' } : { color: COLORS.slate400 }]}>{d.lbl}</Text>
              <Text style={[styles.dayNum,   i === dayIdx ? { color: '#FFF' } : { color: COLORS.primary }]}>{d.num}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Timeline */}
        {daily.length > 0 ? (
          <View style={styles.timeline}>
            <View style={[styles.timelineLine, { backgroundColor: COLORS.slate200 }]} />
            {daily.map(b => (
              <View key={b.id} style={styles.timelineItem}>
                <View style={[styles.timelineDot, { backgroundColor: rc }]} />
                <Card style={{ flex: 1, marginLeft: 16, marginBottom: 0 }} accentColor={rc}>
                  <Text style={[styles.timeSlot, { color: rc }]}>{b.startTime} – {b.endTime}</Text>
                  <Text style={styles.bookingTitle}>{b.purpose}</Text>
                  <Text style={styles.venueName}>{venueMap[b.venueId]?.name}</Text>
                </Card>
              </View>
            ))}
          </View>
        ) : (
          <EmptyState message={`No bookings for ${week[dayIdx].lbl}`} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  content:      { padding: 20, paddingBottom: 40 },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 },
  pageTitle:    { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:      { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3 },
  clockLabel:   { fontSize: 8, fontWeight: '900', color: COLORS.slate400, letterSpacing: 1.5, textTransform: 'uppercase' },
  clock:        { fontSize: 20, fontWeight: '900', marginTop: 3, letterSpacing: 1 },
  dayScroll:    { marginBottom: 24 },
  dayBtn: {
    width: 64, height: 80, borderRadius: 18, alignItems: 'center',
    justifyContent: 'center', marginRight: 10, position: 'relative',
  },
  dayBtnActive:   { shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6 },
  dayBtnInactive: { backgroundColor: '#FFF', borderWidth: 1, borderColor: COLORS.slate200 },
  todayPill: {
    position: 'absolute', top: -8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10,
  },
  todayText:    { fontSize: 7, fontWeight: '900', textTransform: 'uppercase' },
  dayLabel:     { fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  dayNum:       { fontSize: 22, fontWeight: '900', marginTop: 2 },
  timeline:     { position: 'relative', paddingLeft: 16 },
  timelineLine: { position: 'absolute', left: 22, top: 0, bottom: 0, width: 2 },
  timelineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  timelineDot:  { width: 16, height: 16, borderRadius: 8, borderWidth: 3, borderColor: '#FFF', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  timeSlot:     { fontSize: 10, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  bookingTitle: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  venueName:    { fontSize: 11, color: COLORS.slate400, fontWeight: '600', marginTop: 2 },
});
