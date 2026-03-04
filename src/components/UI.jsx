import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, ROLE_COLORS } from '../constants/theme';

// ── Card ──────────────────────────────────────────────────────────
export function Card({ children, style, dark = false }) {
  return (
    <View style={[styles.card, dark && styles.cardDark, style]}>
      {children}
    </View>
  );
}

// ── Button ────────────────────────────────────────────────────────
export function Button({ onPress, children, variant = 'primary', disabled = false, style }) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.button,
        isPrimary ? styles.buttonPrimary : styles.buttonOutline,
        disabled && styles.buttonDisabled,
        style,
      ]}
    >
      {disabled ? (
        <ActivityIndicator color={isPrimary ? '#fff' : COLORS.primary} size="small" />
      ) : (
        <Text style={[styles.buttonText, !isPrimary && styles.buttonTextOutline]}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
}

// ── Badge ─────────────────────────────────────────────────────────
const BADGE_STYLES = {
  success: { bg: '#D1FAE5', text: '#065F46' },
  warning: { bg: '#FEF3C7', text: '#92400E' },
  danger:  { bg: '#FEE2E2', text: '#991B1B' },
  info:    { bg: '#E0F2FE', text: '#0C4A6E' },
};

export function Badge({ type = 'info', role, children, style }) {
  let bg, textColor;
  if (role) {
    const rc = ROLE_COLORS[role] || COLORS.primary;
    bg = `${rc}20`; textColor = rc;
  } else {
    const s = BADGE_STYLES[type] || BADGE_STYLES.info;
    bg = s.bg; textColor = s.text;
  }
  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.badgeText, { color: textColor }]}>{children}</Text>
    </View>
  );
}

// ── Input ─────────────────────────────────────────────────────────
export function Input({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, dark = false, style }) {
  return (
    <View style={[styles.inputWrapper, style]}>
      {label ? <Text style={[styles.inputLabel, dark && styles.inputLabelDark]}>{label.toUpperCase()}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={dark ? '#4a6380' : '#94A3B8'}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        style={[styles.input, dark && styles.inputDark]}
      />
    </View>
  );
}

// ── Avatar circle with role-colour ring ───────────────────────────
export function Avatar({ name = '?', role, size = 44, dark = false }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const rc = ROLE_COLORS[role] || COLORS.primary;
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, borderColor: rc, backgroundColor: dark ? `${rc}22` : `${rc}18` }]}>
      <Text style={[styles.avatarText, { color: rc, fontSize: size * 0.36 }]}>{initials}</Text>
    </View>
  );
}

// ── Section header ────────────────────────────────────────────────
export function SectionHeader({ children, dark = false }) {
  return (
    <Text style={[styles.sectionHeader, dark && styles.sectionHeaderDark]}>{children}</Text>
  );
}

// ── Divider ───────────────────────────────────────────────────────
export function Divider({ dark = false }) {
  return <View style={[styles.divider, dark && styles.dividerDark]} />;
}

// ── Empty state ───────────────────────────────────────────────────
export function EmptyState({ message, dark = false }) {
  return (
    <View style={[styles.emptyState, dark && styles.emptyStateDark]}>
      <Text style={[styles.emptyStateText, dark && styles.emptyStateTextDark]}>{message}</Text>
    </View>
  );
}

// ── Stat card (used on Home dashboard) ───────────────────────────
export function StatCard({ label, value, color, sub, dark = false }) {
  return (
    <View style={[styles.statCard, { backgroundColor: `${color}15`, borderColor: `${color}30` }, dark && styles.statCardDark]}>
      <Text style={[styles.statLabel, { color }]}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // Card
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: '#E2E8F0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  cardDark: { backgroundColor: '#0d1b2a', borderColor: '#1a3245' },

  // Button
  button: { borderRadius: 14, paddingVertical: 14, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  buttonPrimary: { backgroundColor: COLORS.primary },
  buttonOutline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: COLORS.primary },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' },
  buttonTextOutline: { color: COLORS.primary },

  // Badge
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, alignSelf: 'flex-start' },
  badgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' },

  // Input
  inputWrapper: { gap: 6 },
  inputLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 1.5, color: '#64748B', textTransform: 'uppercase' },
  inputLabelDark: { color: '#4a6380' },
  input: {
    backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
    fontSize: 14, color: '#1E293B', fontWeight: '500',
  },
  inputDark: { backgroundColor: '#0d1b2a', borderColor: '#1a3245', color: '#F1F5F9' },

  // Avatar
  avatar: { borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '800' },

  // Section header
  sectionHeader: { fontSize: 10, fontWeight: '800', letterSpacing: 2, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 12 },
  sectionHeaderDark: { color: '#2a4a62' },

  // Divider
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 12 },
  dividerDark: { backgroundColor: '#1a3245' },

  // Empty state
  emptyState: {
    paddingVertical: 40, alignItems: 'center', justifyContent: 'center',
    borderRadius: 20, borderWidth: 1.5, borderColor: '#E2E8F0', borderStyle: 'dashed', backgroundColor: '#FAFAFA',
  },
  emptyStateDark: { backgroundColor: '#0a1620', borderColor: '#1a3245' },
  emptyStateText: { fontSize: 10, fontWeight: '800', letterSpacing: 2, color: '#CBD5E1', textTransform: 'uppercase' },
  emptyStateTextDark: { color: '#2a4a62' },

  // Stat card
  statCard: { flex: 1, borderRadius: 20, padding: 16, borderWidth: 1, gap: 4, minWidth: 0 },
  statCardDark: {},
  statLabel: { fontSize: 8, fontWeight: '800', letterSpacing: 1.2, textTransform: 'uppercase', opacity: 0.7 },
  statValue: { fontSize: 28, fontWeight: '900' },
  statSub: { fontSize: 9, color: '#94A3B8', fontWeight: '600' },
});
