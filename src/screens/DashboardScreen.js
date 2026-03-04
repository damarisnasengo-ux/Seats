import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, VENUES } from '../constants';
import { Badge, Card, StatCard, SectionHeader, EmptyState } from '../components';
import { updateBookingStatus } from '../services/store';

export default function DashboardScreen({ user, bookings, venues, onRefresh }) {
  const rc        = ROLE_COLORS[user.role] || COLORS.primary;
  const confirmed = bookings.filter(b => b.status === 'CONFIRMED');
  const pending   = bookings.filter(b => b.status === 'PENDING');
  const cancelled = bookings.filter(b => b.status === 'CANCELLED');

  function approve(id) { updateBookingStatus(id, 'CONFIRMED'); onRefresh(); }
  function reject(id)  { updateBookingStatus(id, 'CANCELLED'); onRefresh(); }

  const venueMap = {};
  VENUES.forEach(v => { venueMap[v.id] = v; });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={false} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>
            Welcome back,{' '}
            <Text style={{ color: rc }}>{user.name.split(' ')[0]}</Text>
          </Text>
          <Text style={styles.greetingSub}>Here's your campus overview for today.</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard label="Venues"    value={venues.length}     color={rc}            sub="In institution" />
          <StatCard label="Confirmed" value={confirmed.length}  color={COLORS.emerald} sub="Active"  />
        </View>
        <View style={styles.statsRow}>
          <StatCard label="Pending"   value={pending.length}    color={COLORS.orange}  sub="Awaiting"    />
          <StatCard label="Cancelled" value={cancelled.length}  color={COLORS.red}     sub="This period" />
        </View>

        {/* Live sessions */}
        <SectionHeader title="Live Sessions" />
        {confirmed.length > 0 ? confirmed.map(b => (
          <Card key={b.id} accentColor={rc}>
            <View style={styles.cardRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{b.purpose}</Text>
                <Text style={styles.cardMeta}>{venueMap[b.venueId]?.name}</Text>
                <Text style={styles.cardMeta}>{b.date} · {b.startTime}–{b.endTime}</Text>
              </View>
              <Badge status="CONFIRMED" />
            </View>
          </Card>
        )) : <EmptyState message="No active sessions" />}

        {/* Pending */}
        <SectionHeader title="Pending Approvals" />
        {pending.length > 0 ? pending.map(b => (
          <Card key={b.id} accentColor={COLORS.orange}>
            <View style={styles.cardRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{b.purpose}</Text>
                <Text style={styles.cardMeta}>{venueMap[b.venueId]?.name}</Text>
                <Text style={styles.cardMeta}>{b.date} · {b.startTime}–{b.endTime}</Text>
              </View>
              <Badge status="PENDING" />
            </View>
            {user.role === 'ADMIN' && (
              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => approve(b.id)} style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}>
                  <Text style={[styles.actionBtnText, { color: '#FFF' }]}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => reject(b.id)} style={[styles.actionBtn, { borderWidth: 1.5, borderColor: COLORS.red }]}>
                  <Text style={[styles.actionBtnText, { color: COLORS.red }]}>Reject</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>
        )) : <EmptyState message="No pending requests" />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: COLORS.bg },
  scroll:     { flex: 1 },
  content:    { padding: 20, paddingBottom: 40 },
  greeting:   { marginBottom: 20 },
  greetingText:{ fontSize: 26, fontWeight: '900', color: COLORS.primary },
  greetingSub: { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3 },
  statsRow:   { flexDirection: 'row', marginBottom: 0 },
  cardRow:    { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  cardTitle:  { fontWeight: '700', fontSize: 14, color: COLORS.primary },
  cardMeta:   { fontSize: 11, color: COLORS.slate400, fontWeight: '600', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.3 },
  actionRow:  { flexDirection: 'row', gap: 10, marginTop: 12 },
  actionBtn:  { flex: 1, paddingVertical: 9, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionBtnText: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8, textTransform: 'uppercase' },
});
