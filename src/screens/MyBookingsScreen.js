import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, VENUES } from '../constants';
import { Badge, Card, EmptyState, SectionHeader } from '../components';
import { updateBookingStatus } from '../services/store';

export default function MyBookingsScreen({ user, bookings, onRefresh }) {
  const rc   = ROLE_COLORS[user.role] || COLORS.primary;
  const mine = [...bookings.filter(b => b.userId === user.id)].reverse();

  const venueMap = {};
  VENUES.forEach(v => { venueMap[v.id] = v; });

  function cancelBooking(id) {
    Alert.alert('Cancel Booking', 'Are you sure you want to cancel this booking?', [
      { text: 'Keep', style: 'cancel' },
      { text: 'Cancel Booking', style: 'destructive', onPress: () => { updateBookingStatus(id, 'CANCELLED'); onRefresh(); } },
    ]);
  }

  const statusTypeMap = { CONFIRMED: 'success', PENDING: 'warning', CANCELLED: 'danger' };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>My Bookings</Text>
        <Text style={styles.pageSub}>All your venue reservations</Text>

        {mine.length > 0 ? mine.map(b => {
          const venue  = venueMap[b.venueId];
          const sColor = { CONFIRMED: COLORS.emerald, PENDING: COLORS.orange, CANCELLED: COLORS.red }[b.status];
          return (
            <Card key={b.id} accentColor={rc}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle} numberOfLines={1}>{b.purpose}</Text>
                <Badge label={b.status} type={statusTypeMap[b.status] || 'info'} />
              </View>
              <Text style={styles.venueName}>{venue?.name}</Text>
              <Text style={styles.meta}>{b.date}</Text>
              <Text style={styles.meta}>{b.startTime} – {b.endTime}</Text>
              {b.status !== 'CANCELLED' && (
                <TouchableOpacity onPress={() => cancelBooking(b.id)} style={styles.cancelBtn}>
                  <Text style={styles.cancelText}>✕  Cancel Booking</Text>
                </TouchableOpacity>
              )}
            </Card>
          );
        }) : <EmptyState message="No bookings found" />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: COLORS.bg },
  content:    { padding: 20, paddingBottom: 48 },
  pageTitle:  { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:    { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3, marginBottom: 20 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  cardTitle:  { flex: 1, fontWeight: '700', fontSize: 14, color: COLORS.primary },
  venueName:  { fontSize: 11, color: COLORS.slate400, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4 },
  meta:       { fontSize: 11, color: COLORS.slate400, fontWeight: '500', marginTop: 2 },
  cancelBtn:  { marginTop: 12, paddingVertical: 8, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelText: { fontSize: 11, fontWeight: '900', color: COLORS.red, letterSpacing: 0.8, textTransform: 'uppercase' },
});
