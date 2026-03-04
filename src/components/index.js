import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator
} from 'react-native';
import { COLORS, ROLE_COLORS, STATUS_COLORS } from '../constants';

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ label, type = 'info', role, status }) {
  let bg, fg;
  if (role) {
    const c = ROLE_COLORS[role] || COLORS.primary;
    bg = c + '22'; fg = c;
  } else if (status) {
    const c = STATUS_COLORS[status] || COLORS.slate400;
    bg = c + '18'; fg = c;
  } else {
    const MAP = {
      success: [COLORS.emerald + '18', COLORS.emerald],
      warning: [COLORS.orange  + '18', COLORS.orange],
      danger:  [COLORS.red     + '18', COLORS.red],
      info:    ['#BAE6FD22',           '#0284C7'],
    };
    [bg, fg] = MAP[type] || MAP.info;
  }
  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: fg + '44' }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{label || role || status}</Text>
    </View>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Btn({ label, onPress, variant = 'primary', disabled, loading, style }) {
  const base  = styles.btn;
  const vMap  = {
    primary: { bg: COLORS.primary, color: '#FFF', border: 'transparent' },
    outline: { bg: 'transparent',  color: COLORS.primary, border: COLORS.primary },
    danger:  { bg: 'transparent',  color: COLORS.red,     border: COLORS.red },
    ghost:   { bg: COLORS.accent + '33', color: COLORS.primary, border: 'transparent' },
  };
  const v = vMap[variant] || vMap.primary;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[base, { backgroundColor: v.bg, borderColor: v.border, borderWidth: variant === 'outline' || variant === 'danger' ? 1.5 : 0, opacity: disabled ? 0.5 : 1 }, style]}
    >
      {loading
        ? <ActivityIndicator color={v.color} size="small" />
        : <Text style={[styles.btnText, { color: v.color }]}>{label}</Text>
      }
    </TouchableOpacity>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style, accentColor }) {
  return (
    <View style={[
      styles.card,
      accentColor ? { borderLeftColor: accentColor, borderLeftWidth: 3 } : {},
      style,
    ]}>
      {children}
    </View>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
export function SectionHeader({ title }) {
  return (
    <Text style={styles.sectionHeader}>{title.toUpperCase()}</Text>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
export function EmptyState({ message }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{message || 'Nothing here yet'}</Text>
    </View>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function Divider() {
  return <View style={styles.divider} />;
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
export function StatCard({ label, value, color, sub }) {
  return (
    <View style={[styles.statCard, { backgroundColor: color + '14', borderColor: color + '28' }]}>
      <Text style={[styles.statLabel, { color }]}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      {sub ? <Text style={[styles.statSub, { color }]}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  btn: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionHeader: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
    color: COLORS.slate400,
    marginBottom: 10,
    marginTop: 4,
  },
  empty: {
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  emptyText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#CBD5E1',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    margin: 4,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '900',
    marginTop: 4,
  },
  statSub: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.5,
    marginTop: 2,
  },
});
