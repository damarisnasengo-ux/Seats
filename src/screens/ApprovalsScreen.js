import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, VENUES } from '../constants';
import { Card, Badge, EmptyState } from '../components';
import { updateBookingStatus } from '../services/store';

export default function ApprovalsScreen({ bookings, onRefresh }) {
  const pending = bookings.filter(b => b.status === 'PENDING');

  const venueMap = {};
  VENUES.forEach(v => { venueMap[v.id] = v; });

  function approve(id) { updateBookingStatus(id, 'CONFIRMED'); onRefresh(); }
  function reject(id)  { updateBookingStatus(id, 'CANCELLED'); onRefresh(); }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>Approval Queue</Text>
        <Text style={styles.pageSub}>
          {pending.length} booking{pending.length !== 1 ? 's' : ''} awaiting review
        </Text>

        {pending.length === 0 ? (
          <View style={styles.allClear}>
            <Text style={styles.allClearIcon}>✓</Text>
            <Text style={styles.allClearText}>All clear — no pending requests</Text>
          </View>
        ) : pending.map(b => (
          <Card key={b.id} accentColor="#A78BFA">
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{b.purpose}</Text>
                <Text style={styles.venueName}>{venueMap[b.venueId]?.name}</Text>
                <Text style={styles.meta}>{b.date} · {b.startTime}–{b.endTime}</Text>
              </View>
              <Badge label="PENDING" type="warning" />
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => approve(b.id)} style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}>
                <Text style={[styles.actionBtnText, { color: '#FFF' }]}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => reject(b.id)} style={[styles.actionBtn, { borderWidth: 1.5, borderColor: COLORS.red }]}>
                <Text style={[styles.actionBtnText, { color: COLORS.red }]}>Reject</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  content:      { padding: 20, paddingBottom: 48 },
  pageTitle:    { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:      { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3, marginBottom: 20 },
  cardHeader:   { flexDirection: 'row', gap: 10, marginBottom: 12 },
  cardTitle:    { fontWeight: '700', fontSize: 14, color: COLORS.primary },
  venueName:    { fontSize: 11, color: COLORS.slate400, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, marginTop: 3 },
  meta:         { fontSize: 11, color: COLORS.slate400, fontWeight: '500', marginTop: 2 },
  actionRow:    { flexDirection: 'row', gap: 10 },
  actionBtn:    { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionBtnText:{ fontSize: 11, fontWeight: '900', letterSpacing: 0.8, textTransform: 'uppercase' },
  allClear: {
    paddingVertical: 60, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#F0FFF4', borderRadius: 20, borderWidth: 2, borderColor: '#BBF7D0',
  },
  allClearIcon: { fontSize: 48, color: COLORS.emerald, marginBottom: 12 },
  allClearText: { fontSize: 11, fontWeight: '900', color: COLORS.slate400, letterSpacing: 1.2, textTransform: 'uppercase' },
});
