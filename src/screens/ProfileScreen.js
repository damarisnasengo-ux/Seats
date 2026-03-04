import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, INSTITUTIONS } from '../constants';
import { Btn, Badge, Divider } from '../components';

export default function ProfileScreen({ user, onLogout }) {
  const rc   = ROLE_COLORS[user.role] || COLORS.primary;
  const inst = INSTITUTIONS.find(i => i.id === user.institution);
  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const fields = [
    ['Institution', inst?.fullName],
    ['Node',        inst?.name],
    ['Email',       user.email],
    ['Role',        null],
    ['Status',      null],
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>Profile</Text>
        <Text style={styles.pageSub}>Your account information</Text>

        {/* Avatar */}
        <View style={[styles.avatarBox, { backgroundColor: rc }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Badge role={user.role} label={user.role} style={{ alignSelf: 'center', marginBottom: 24 }} />

        {/* Info card */}
        <View style={styles.infoCard}>
          {fields.map(([key, val], i) => (
            <View key={key}>
              <View style={styles.infoRow}>
                <Text style={styles.infoKey}>{key}</Text>
                {key === 'Role'   ? <Badge role={user.role} label={user.role} /> :
                 key === 'Status' ? <Badge label="Active" type="success" /> :
                 <Text style={styles.infoVal} numberOfLines={1}>{val}</Text>}
              </View>
              {i < fields.length - 1 && <Divider />}
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Btn label="Security Settings" variant="outline" style={{ flex: 1 }} onPress={() => {}} />
          <Btn label="Sign Out" variant="danger" style={{ flex: 1 }} onPress={onLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: COLORS.bg },
  content:   { padding: 20, paddingBottom: 48, alignItems: 'stretch' },
  pageTitle: { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:   { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3, marginBottom: 24 },
  avatarBox: {
    width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
    alignSelf: 'center', marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 14, elevation: 6,
  },
  avatarText: { color: '#FFF', fontSize: 28, fontWeight: '900' },
  name:       { fontSize: 22, fontWeight: '900', color: COLORS.primary, textAlign: 'center', marginBottom: 4 },
  email:      { fontSize: 13, color: COLORS.slate400, fontWeight: '500', textAlign: 'center', marginBottom: 12 },
  infoCard: {
    backgroundColor: '#FFF', borderRadius: 18, padding: 4,
    marginBottom: 20, borderWidth: 1, borderColor: '#F1F5F9',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  infoRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  infoKey:  { fontSize: 10, fontWeight: '900', color: COLORS.slate400, letterSpacing: 1.5, textTransform: 'uppercase' },
  infoVal:  { fontWeight: '700', fontSize: 13, color: COLORS.primary, maxWidth: '55%', textAlign: 'right' },
  actions:  { flexDirection: 'row', gap: 12 },
});
