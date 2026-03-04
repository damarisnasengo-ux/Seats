import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../constants';

export default function SplashScreen({ onFinish }) {
  const scale  = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale,  { toValue: 1, useNativeDriver: true, tension: 60, friction: 7 }),
      Animated.timing(opacity,{ toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(onFinish, 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoBox, { transform: [{ scale }], opacity }]}>
        <Text style={styles.logoIcon}>⊞</Text>
      </Animated.View>
      <Animated.View style={[{ alignItems: 'center' }, { opacity }]}>
        <Text style={styles.title}>SEATSYNC</Text>
        <Text style={styles.sub}>Institutional Platform</Text>
      </Animated.View>
      <Animated.View style={[styles.footer, { opacity }]}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotActive]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', gap: 16,
  },
  logoBox: {
    width: 88, height: 88, backgroundColor: COLORS.accent,
    borderRadius: 28, alignItems: 'center', justifyContent: 'center',
    marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.35,
    shadowRadius: 20, elevation: 12,
  },
  logoIcon:  { fontSize: 40, color: COLORS.primary },
  title:     { color: '#fff', fontSize: 32, fontWeight: '900', letterSpacing: 10, textAlign: 'center' },
  sub:       { color: COLORS.accent + '99', fontSize: 10, fontWeight: '700', letterSpacing: 4, textTransform: 'uppercase', textAlign: 'center', marginTop: 6 },
  footer:    { flexDirection: 'row', gap: 6, position: 'absolute', bottom: 60 },
  dot:       { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff30' },
  dotActive: { backgroundColor: COLORS.accent, width: 20 },
});
