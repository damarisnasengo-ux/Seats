import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, Alert, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, INSTITUTIONS, VENUES } from '../constants';
import { Btn, Card, Badge } from '../components';
import { createBooking, checkConflict } from '../services/store';

const TODAY = new Date().toISOString().split('T')[0];

export default function BookScreen({ user, onBooked }) {
  const [filterInst, setFilterInst] = useState(user.institution);
  const [venueId,    setVenueId]    = useState('');
  const [date,       setDate]       = useState(TODAY);
  const [start,      setStart]      = useState('09:00');
  const [end,        setEnd]        = useState('11:00');
  const [purpose,    setPurpose]    = useState('');
  const [loading,    setLoading]    = useState(false);
  const [success,    setSuccess]    = useState(false);

  const filteredVenues = VENUES.filter(v => v.institution === filterInst);
  const selected       = filteredVenues.find(v => v.id === venueId);

  function submit() {
    if (!venueId)   { Alert.alert('Required', 'Please select a venue.'); return; }
    if (!purpose.trim()) { Alert.alert('Required', 'Please enter the purpose.'); return; }
    if (user.role === 'STUDENT') { Alert.alert('Not Authorised', 'Students cannot make bookings.'); return; }
    if (start >= end) { Alert.alert('Invalid', 'End time must be after start time.'); return; }

    setLoading(true);
    setTimeout(() => {
      const conflict = checkConflict(venueId, date, start, end);
      if (conflict) {
        Alert.alert('Booking Conflict', 'This venue is already booked for that time slot.');
        setLoading(false);
        return;
      }
      createBooking({
        userId:      user.id,
        venueId,
        purpose:     purpose.trim(),
        date,
        startTime:   start,
        endTime:     end,
        status:      user.role === 'ADMIN' ? 'CONFIRMED' : 'PENDING',
        institution: user.institution,
      });
      setLoading(false);
      setSuccess(true);
      onBooked();
      setTimeout(() => setSuccess(false), 2500);
      setPurpose(''); setVenueId('');
    }, 800);
  }

  if (success) return (
    <SafeAreaView style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]} edges={['top']}>
      <View style={styles.successBox}>
        <Text style={styles.successIcon}>✓</Text>
        <Text style={styles.successTitle}>Booking Submitted!</Text>
        <Text style={styles.successSub}>
          {user.role === 'ADMIN' ? 'Confirmed immediately.' : 'Awaiting admin approval.'}
        </Text>
      </View>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.pageTitle}>Reserve a Venue</Text>
        <Text style={styles.pageSub}>Search and book available campus spaces</Text>

        {/* Institution picker */}
        <Text style={styles.fieldLabel}>Institution</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
          {INSTITUTIONS.map(inst => (
            <TouchableOpacity
              key={inst.id}
              onPress={() => { setFilterInst(inst.id); setVenueId(''); }}
              style={[styles.instChip, filterInst === inst.id && styles.instChipActive]}
            >
              <Text style={[styles.instChipText, filterInst === inst.id && { color: '#FFF' }]}>{inst.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Venue picker */}
        <Text style={styles.fieldLabel}>Venue</Text>
        <View style={styles.venueGrid}>
          {filteredVenues.map(v => (
            <TouchableOpacity
              key={v.id}
              onPress={() => setVenueId(v.id)}
              style={[styles.venueChip, venueId === v.id && styles.venueChipActive]}
            >
              <Text style={[styles.venueChipTitle, venueId === v.id && { color: '#FFF' }]}>{v.name}</Text>
              <Text style={[styles.venueChipCap, venueId === v.id && { color: '#ffffff99' }]}>{v.capacity} seats</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Selected venue detail */}
        {selected && (
          <Card style={styles.venueDetail}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={styles.venueDetailName}>{selected.name}</Text>
              <Badge label="Selected" type="success" />
            </View>
            <Text style={styles.venueDetailMeta}>{selected.location} · Floor {selected.floor}</Text>
            <Text style={styles.venueDetailMeta}>{selected.capacity} seats</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {selected.amenities.map(a => (
                <View key={a} style={styles.amenityChip}>
                  <Text style={styles.amenityText}>{a}</Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Date */}
        <Text style={styles.fieldLabel}>Date</Text>
        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={COLORS.slate400}
        />

        {/* Times */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>Start Time</Text>
            <TextInput
              style={styles.input}
              value={start}
              onChangeText={setStart}
              placeholder="HH:MM"
              placeholderTextColor={COLORS.slate400}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>End Time</Text>
            <TextInput
              style={styles.input}
              value={end}
              onChangeText={setEnd}
              placeholder="HH:MM"
              placeholderTextColor={COLORS.slate400}
            />
          </View>
        </View>

        {/* Purpose */}
        <Text style={styles.fieldLabel}>Purpose</Text>
        <TextInput
          style={[styles.input, { height: 70, textAlignVertical: 'top' }]}
          value={purpose}
          onChangeText={setPurpose}
          placeholder="e.g. CCS 412 Tutorial Session"
          placeholderTextColor={COLORS.slate400}
          multiline
        />

        <Btn label="Confirm Booking" onPress={submit} loading={loading} style={{ marginTop: 8, paddingVertical: 15 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  content:      { padding: 20, paddingBottom: 48 },
  pageTitle:    { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:      { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 4, marginBottom: 20 },
  fieldLabel:   { fontSize: 9, fontWeight: '900', color: COLORS.slate400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
  input: {
    backgroundColor: '#FFF', borderWidth: 1.5, borderColor: COLORS.slate200,
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
    fontSize: 14, color: COLORS.primary, marginBottom: 16,
  },
  instChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#FFF', borderWidth: 1.5, borderColor: COLORS.slate200, marginRight: 8,
  },
  instChipActive:  { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  instChipText:    { fontWeight: '800', fontSize: 12, color: COLORS.primary },
  venueGrid:       { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  venueChip: {
    width: '48%', backgroundColor: '#FFF', borderRadius: 14,
    padding: 14, borderWidth: 1.5, borderColor: COLORS.slate200,
  },
  venueChipActive:  { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  venueChipTitle:   { fontWeight: '800', fontSize: 13, color: COLORS.primary },
  venueChipCap:     { fontSize: 10, color: COLORS.slate400, fontWeight: '600', marginTop: 3 },
  venueDetail:      { marginBottom: 16 },
  venueDetailName:  { fontWeight: '900', fontSize: 16, color: COLORS.primary },
  venueDetailMeta:  { fontSize: 11, color: COLORS.slate400, fontWeight: '600', marginTop: 2 },
  amenityChip:      { backgroundColor: COLORS.primary + '12', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  amenityText:      { fontSize: 10, fontWeight: '700', color: COLORS.primary, textTransform: 'uppercase' },
  successBox: {
    backgroundColor: '#F0FFF4', borderRadius: 24, padding: 48,
    alignItems: 'center', borderWidth: 2, borderColor: '#BBF7D0', width: '85%',
  },
  successIcon:  { fontSize: 56, color: COLORS.emerald, marginBottom: 12 },
  successTitle: { fontSize: 24, fontWeight: '900', color: COLORS.primary, textAlign: 'center' },
  successSub:   { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 8, textAlign: 'center' },
});
