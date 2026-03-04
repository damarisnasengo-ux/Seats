import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { COLORS, ROLE_COLORS, MOCK_USERS, INSTITUTIONS } from '../constants';
import { Btn } from '../components';

export default function LoginScreen({ institutionId, onLogin, onBack }) {
  const [email, setEmail]       = useState('james@campus.edu');
  const [password, setPassword] = useState('password');

  const inst = INSTITUTIONS.find(i => i.id === institutionId);

  const DEV_ROLES = [
    ['admin@campus.edu',  'Admin',     'ADMIN'],
    ['james@campus.edu',  'Lecturer',  'LECTURER'],
    ['sarah@student.edu', 'Class Rep', 'CLASS_REP'],
    ['mark@student.edu',  'Student',   'STUDENT'],
  ];

  function handleLogin() {
    const found = MOCK_USERS.find(u => u.email === email.trim().toLowerCase());
    if (!found) { Alert.alert('Login Failed', 'Credentials not recognised.'); return; }
    onLogin({ ...found, institution: institutionId });
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Header band */}
          <View style={styles.band}>
            <TouchableOpacity onPress={onBack} style={styles.back}>
              <Text style={styles.backText}>← Change Node</Text>
            </TouchableOpacity>
            <View style={styles.nodeBadge}>
              <Text style={styles.nodeBadgeText}>{inst?.name} Node</Text>
            </View>
            <Text style={styles.brandLarge}>SEATSYNC</Text>
            <Text style={styles.tagline}>Venue booking,{'\n'}reimagined for{'\n'}Kenyan campuses.</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.formTitle}>Node{' '}<Text style={{ color: COLORS.accent }}>Access</Text></Text>
            <Text style={styles.formSub}>Sign in with your institutional credentials</Text>

            <Text style={styles.fieldLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />

            <Text style={styles.fieldLabel}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Btn label={`Enter ${inst?.name} Node`} onPress={handleLogin} style={styles.loginBtn} />

            {/* Dev role switcher */}
            <View style={styles.devBox}>
              <Text style={styles.devTitle}>Dev Role Simulation</Text>
              <View style={styles.devGrid}>
                {DEV_ROLES.map(([em, lbl, role]) => (
                  <TouchableOpacity
                    key={em}
                    onPress={() => setEmail(em)}
                    style={[styles.devChip, {
                      borderColor:     ROLE_COLORS[role],
                      backgroundColor: ROLE_COLORS[role] + '18',
                    }]}
                  >
                    <Text style={[styles.devChipText, { color: ROLE_COLORS[role] }]}>{lbl}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:    { flex: 1, backgroundColor: COLORS.bg },
  scroll:  { flexGrow: 1 },
  band: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24, paddingTop: 28, paddingBottom: 40,
  },
  back:          { marginBottom: 16 },
  backText:      { color: '#ffffff70', fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  nodeBadge: {
    alignSelf: 'flex-start', borderWidth: 1, borderColor: '#ffffff30',
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginBottom: 16,
  },
  nodeBadgeText: { color: COLORS.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
  brandLarge:    { color: '#FFF', fontSize: 28, fontWeight: '900', letterSpacing: 4 },
  tagline:       { color: '#ffffff55', fontSize: 15, fontWeight: '700', lineHeight: 22, marginTop: 12 },
  form:          { flex: 1, padding: 24 },
  formTitle:     { fontSize: 28, fontWeight: '900', color: COLORS.primary, marginTop: 8 },
  formSub:       { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginBottom: 24, marginTop: 4 },
  fieldLabel:    { fontSize: 9, fontWeight: '900', color: COLORS.slate400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 },
  input: {
    backgroundColor: '#FFF', borderWidth: 1.5, borderColor: COLORS.slate200,
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
    fontSize: 14, fontWeight: '500', color: COLORS.primary, marginBottom: 16,
  },
  loginBtn: { marginTop: 4, paddingVertical: 15 },
  devBox: {
    marginTop: 24, backgroundColor: '#FFF', borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: '#F1F5F9',
  },
  devTitle:     { fontSize: 9, fontWeight: '900', color: COLORS.slate400, letterSpacing: 2, textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 },
  devGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  devChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, borderWidth: 1.5,
  },
  devChipText:  { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
});
