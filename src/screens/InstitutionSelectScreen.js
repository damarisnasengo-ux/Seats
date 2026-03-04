import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';
import { COLORS, INSTITUTIONS } from '../constants';

export default function InstitutionSelectScreen({ onSelect }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Institutional{'\n'}Portal</Text>
          <Text style={styles.sub}>Select your university node to continue</Text>
        </View>

        <FlatList
          data={INSTITUTIONS}
          numColumns={2}
          keyExtractor={i => i.id}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ paddingBottom: 32 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => onSelect(item.id)}
              activeOpacity={0.8}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.slice(0, 2)}</Text>
              </View>
              <Text style={styles.instName}>{item.name}</Text>
              <Text style={styles.instFull} numberOfLines={2}>{item.fullName}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: COLORS.bg },
  container: { flex: 1, paddingHorizontal: 20 },
  header:    { paddingTop: 32, paddingBottom: 28 },
  title:     { fontSize: 34, fontWeight: '900', color: COLORS.primary, lineHeight: 38 },
  sub:       { fontSize: 11, color: COLORS.slate400, fontWeight: '700', letterSpacing: 0.5, marginTop: 6 },
  row:       { justifyContent: 'space-between', marginBottom: 12 },
  card: {
    width: '48%', backgroundColor: '#FFF', borderRadius: 22,
    padding: 18, borderWidth: 1, borderColor: '#E2E8F0',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  avatar: {
    width: 48, height: 48, borderRadius: 14, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  avatarText: { color: '#FFF', fontWeight: '900', fontSize: 14 },
  instName:   { fontWeight: '900', fontSize: 17, color: COLORS.primary },
  instFull:   { fontSize: 9, color: COLORS.slate400, fontWeight: '700', letterSpacing: 0.3, marginTop: 4, textTransform: 'uppercase' },
});
