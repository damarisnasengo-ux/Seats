import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, TIERS } from '../constants';
import { Btn, Badge, Divider } from '../components';

export default function BillingScreen() {
  const [sub, setSub] = useState({ tierId: 'blueprint', expiry: '2025-10-26', paid: 400000 });
  const [selected, setSelected] = useState('blueprint');
  const [history, setHistory] = useState([
    { id: 'PAY-8821', date: '2024-10-26', amount: 400000, name: 'Institutional Blueprint' },
    { id: 'PAY-1102', date: '2023-04-26', amount: 80000,  name: 'Department Pilot' },
  ]);

  const current  = TIERS.find(t => t.id === sub.tierId);
  const daysLeft = Math.max(0, Math.ceil((new Date(sub.expiry) - new Date()) / 86400000));
  const progress = Math.min(1, daysLeft / 730);

  function renew() {
    const tier   = TIERS.find(t => t.id === selected);
    const expiry = new Date(); expiry.setMonth(expiry.getMonth() + tier.months);
    setSub({ tierId: tier.id, expiry: expiry.toISOString().split('T')[0], paid: tier.price });
    setHistory(h => [{
      id:     `PAY-${Math.floor(Math.random() * 9000) + 1000}`,
      date:   new Date().toISOString().split('T')[0],
      amount: tier.price,
      name:   tier.name,
    }, ...h]);
    Alert.alert('Renewed!', `${tier.name} is now active.`);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>Billing & Licensing</Text>
        <Text style={styles.pageSub}>Manage your institutional subscription</Text>

        {/* Active tier card */}
        <View style={[styles.tierCard, { backgroundColor: COLORS.primary }]}>
          <View style={styles.tierCardTop}>
            <View>
              <Text style={styles.tierCardSub}>Active Tier</Text>
              <Text style={[styles.tierCardName, { color: COLORS.accent }]}>{current?.name}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.tierCardPrice}>KES {current?.price.toLocaleString()}</Text>
              <Text style={styles.tierCardMonths}>{current?.months} months</Text>
            </View>
          </View>

          {/* Progress bar */}
          <View style={styles.progressBox}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Service Expiry</Text>
              <Text style={[styles.progressValue, { color: COLORS.accent }]}>{daysLeft} days remaining</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: COLORS.accent }]} />
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresBox}>
          <Text style={styles.sectionLabel}>Included Features</Text>
          {current?.features.map(f => (
            <View key={f} style={styles.featureRow}>
              <View style={styles.featureCheck}><Text style={{ color: COLORS.emerald, fontSize: 12 }}>✓</Text></View>
              <Text style={styles.featureText}>{f}</Text>
            </View>
          ))}
        </View>

        {/* Renewal options */}
        <Text style={styles.sectionLabel}>Renewal Options</Text>
        {TIERS.map(tier => (
          <TouchableOpacity
            key={tier.id}
            onPress={() => setSelected(tier.id)}
            style={[
              styles.tierOption,
              selected === tier.id ? styles.tierOptionActive : styles.tierOptionInactive,
            ]}
            activeOpacity={0.8}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={styles.tierOptionName}>{tier.name}</Text>
                <Text style={styles.tierOptionSub}>{tier.months} months</Text>
              </View>
              <Text style={styles.tierOptionPrice}>KES {tier.price.toLocaleString()}</Text>
            </View>
            {selected === tier.id && (
              <Btn label="Activate Renewal" onPress={renew} style={{ marginTop: 14 }} />
            )}
          </TouchableOpacity>
        ))}

        {/* Ledger */}
        <Text style={[styles.sectionLabel, { marginTop: 10 }]}>Payment Ledger</Text>
        <View style={styles.ledger}>
          {history.map((r, i) => (
            <View key={r.id}>
              <View style={styles.ledgerRow}>
                <View>
                  <Text style={styles.ledgerName}>{r.name}</Text>
                  <Text style={styles.ledgerMeta}>{r.date} · {r.id}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  <Text style={styles.ledgerAmount}>KES {r.amount.toLocaleString()}</Text>
                  <Badge label="PAID" type="success" />
                </View>
              </View>
              {i < history.length - 1 && <Divider />}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: COLORS.bg },
  content:        { padding: 20, paddingBottom: 48 },
  pageTitle:      { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:        { fontSize: 13, color: COLORS.slate400, fontWeight: '500', marginTop: 3, marginBottom: 20 },
  sectionLabel:   { fontSize: 9, fontWeight: '900', color: COLORS.slate400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 },
  tierCard:       { borderRadius: 22, padding: 22, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 16, elevation: 6 },
  tierCardTop:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  tierCardSub:    { fontSize: 9, fontWeight: '900', color: '#ffffff55', letterSpacing: 2, textTransform: 'uppercase' },
  tierCardName:   { fontSize: 24, fontWeight: '900', marginTop: 4 },
  tierCardPrice:  { fontSize: 22, fontWeight: '900', color: '#FFF' },
  tierCardMonths: { fontSize: 10, fontWeight: '700', color: '#ffffff55', marginTop: 3, textTransform: 'uppercase' },
  progressBox:    { backgroundColor: '#ffffff10', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#ffffff15' },
  progressLabelRow:{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel:  { fontSize: 9, fontWeight: '900', color: '#ffffff55', letterSpacing: 1.5, textTransform: 'uppercase' },
  progressValue:  { fontSize: 12, fontWeight: '900' },
  progressTrack:  { height: 8, backgroundColor: '#ffffff18', borderRadius: 4, overflow: 'hidden' },
  progressFill:   { height: '100%', borderRadius: 4 },
  featuresBox:    { backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: '#F1F5F9' },
  featureRow:     { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 },
  featureCheck:   { width: 22, height: 22, borderRadius: 11, backgroundColor: '#F0FFF4', alignItems: 'center', justifyContent: 'center' },
  featureText:    { fontSize: 14, color: '#334155', fontWeight: '500' },
  tierOption:     { borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 2 },
  tierOptionActive:  { borderColor: COLORS.primary, backgroundColor: '#FFF', shadowColor: COLORS.primary, shadowOpacity: 0.12, shadowRadius: 10, elevation: 3 },
  tierOptionInactive:{ borderColor: COLORS.slate200, backgroundColor: '#FFF', opacity: 0.65 },
  tierOptionName: { fontWeight: '900', fontSize: 15, color: COLORS.primary },
  tierOptionSub:  { fontSize: 10, fontWeight: '700', color: COLORS.slate400, textTransform: 'uppercase', marginTop: 2 },
  tierOptionPrice:{ fontWeight: '900', fontSize: 16, color: COLORS.primary },
  ledger:         { backgroundColor: '#FFF', borderRadius: 16, padding: 4, borderWidth: 1, borderColor: '#F1F5F9' },
  ledgerRow:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12 },
  ledgerName:     { fontWeight: '700', fontSize: 14, color: COLORS.primary },
  ledgerMeta:     { fontSize: 10, color: COLORS.slate400, fontWeight: '600', letterSpacing: 0.3, marginTop: 2, textTransform: 'uppercase' },
  ledgerAmount:   { fontWeight: '900', fontSize: 14, color: COLORS.primary },
});
