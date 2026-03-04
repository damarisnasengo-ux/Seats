import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { NavigationContainer }         from '@react-navigation/native';
import { createBottomTabNavigator }    from '@react-navigation/bottom-tabs';
import { SafeAreaProvider }            from 'react-native-safe-area-context';
import { GestureHandlerRootView }      from 'react-native-gesture-handler';
import { Ionicons }                    from '@expo/vector-icons';

import { COLORS, ROLE_COLORS, VENUES, INSTITUTIONS } from './src/constants';
import { getBookings }                 from './src/services/store';

import SplashScreen           from './src/screens/SplashScreen';
import InstitutionSelectScreen from './src/screens/InstitutionSelectScreen';
import LoginScreen            from './src/screens/LoginScreen';
import DashboardScreen        from './src/screens/DashboardScreen';
import BookScreen             from './src/screens/BookScreen';
import ScheduleScreen         from './src/screens/ScheduleScreen';
import MyBookingsScreen       from './src/screens/MyBookingsScreen';
import ChatScreen             from './src/screens/ChatScreen';
import ApprovalsScreen        from './src/screens/ApprovalsScreen';
import BillingScreen          from './src/screens/BillingScreen';
import ProfileScreen          from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// ─── Tab bar config per role ──────────────────────────────────────────────────
const NAV_CONFIG = [
  { name: 'Dashboard', icon: 'home',        roles: ['ALL'],   comp: DashboardScreen  },
  { name: 'Reserve',   icon: 'add-circle',  roles: ['ALL'],   comp: BookScreen       },
  { name: 'Schedule',  icon: 'calendar',    roles: ['ALL'],   comp: ScheduleScreen   },
  { name: 'Bookings',  icon: 'list',        roles: ['ALL'],   comp: MyBookingsScreen },
  { name: 'Messages',  icon: 'chatbubble',  roles: ['ALL'],   comp: ChatScreen       },
  { name: 'Approvals', icon: 'checkmark-circle', roles: ['ADMIN'], comp: ApprovalsScreen },
  { name: 'Billing',   icon: 'card',        roles: ['ADMIN'], comp: BillingScreen    },
  { name: 'Profile',   icon: 'person',      roles: ['ALL'],   comp: ProfileScreen    },
];

// ─── Top Header ───────────────────────────────────────────────────────────────
function AppHeader({ user, institutionId }) {
  const rc   = ROLE_COLORS[user.role] || COLORS.primary;
  const inst = INSTITUTIONS.find(i => i.id === institutionId);
  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <View style={headerStyles.container}>
      <View style={headerStyles.left}>
        <View style={headerStyles.logo}>
          <Text style={headerStyles.logoText}>⊞</Text>
        </View>
        <View>
          <Text style={headerStyles.brand}>SEATSYNC</Text>
          <View style={headerStyles.nodePill}>
            <View style={headerStyles.nodeDot} />
            <Text style={headerStyles.nodeText}>{inst?.name} Node</Text>
          </View>
        </View>
      </View>
      <View style={[headerStyles.avatar, { backgroundColor: rc }]}>
        <Text style={headerStyles.avatarText}>{initials}</Text>
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: 18, paddingVertical: 10 },
  left:       { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo:       { width: 34, height: 34, backgroundColor: COLORS.accent, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  logoText:   { fontSize: 18, color: COLORS.primary },
  brand:      { color: '#FFF', fontWeight: '900', fontSize: 15, letterSpacing: 2 },
  nodePill:   { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  nodeDot:    { width: 5, height: 5, borderRadius: 3, backgroundColor: '#34D399' },
  nodeText:   { color: '#ffffff55', fontSize: 9, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
  avatar:     { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFF', fontWeight: '900', fontSize: 13 },
});

// ─── Main Navigator ───────────────────────────────────────────────────────────
function MainNavigator({ user, institutionId, bookings, onRefresh, onLogout }) {
  const rc      = ROLE_COLORS[user.role] || COLORS.primary;
  const venues  = VENUES.filter(v => v.institution === institutionId);
  const tabs    = NAV_CONFIG.filter(n => n.roles.includes('ALL') || n.roles.includes(user.role));

  function screenProps(name) {
    const base = { user, bookings, venues, onRefresh, onLogout };
    if (name === 'Dashboard') return { ...base, onRefresh };
    if (name === 'Reserve')   return { user, onBooked: onRefresh };
    if (name === 'Schedule')  return { user, bookings };
    if (name === 'Bookings')  return { user, bookings, onRefresh };
    if (name === 'Messages')  return { user };
    if (name === 'Approvals') return { bookings, onRefresh };
    if (name === 'Billing')   return {};
    if (name === 'Profile')   return { user, onLogout };
    return base;
  }

  return (
    <View style={{ flex: 1 }}>
      <AppHeader user={user} institutionId={institutionId} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: COLORS.primary,
              borderTopWidth: 0,
              paddingTop: 6,
              paddingBottom: Platform.OS === 'ios' ? 28 : 10,
              height:         Platform.OS === 'ios' ? 82 : 64,
            },
            tabBarActiveTintColor:   COLORS.accent,
            tabBarInactiveTintColor: '#ffffff44',
            tabBarLabelStyle: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5, marginTop: 2 },
            tabBarIcon: ({ color, size, focused }) => {
              const cfg  = tabs.find(t => t.name === route.name);
              const icon = cfg?.icon || 'home';
              return (
                <View style={focused ? [{ backgroundColor: COLORS.accent + '28', borderRadius: 10, padding: 4 }] : {}}>
                  <Ionicons name={focused ? icon : icon + '-outline'} size={focused ? size + 1 : size} color={color} />
                </View>
              );
            },
          })}
        >
          {tabs.map(tab => (
            <Tab.Screen
              key={tab.name}
              name={tab.name}
              children={() => <tab.comp {...screenProps(tab.name)} />}
            />
          ))}
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [phase,   setPhase]   = useState('splash');   // splash | institution | login | main
  const [instId,  setInstId]  = useState(null);
  const [user,    setUser]    = useState(null);
  const [bookings,setBookings]= useState(getBookings());

  const refresh = useCallback(() => setBookings(getBookings()), []);

  function logout() {
    setUser(null); setInstId(null); setPhase('institution');
    setBookings(getBookings());
  }

  if (phase === 'splash') {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <SplashScreen onFinish={() => setPhase('institution')} />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (phase === 'institution') {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <InstitutionSelectScreen onSelect={id => { setInstId(id); setPhase('login'); }} />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (phase === 'login') {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <LoginScreen
            institutionId={instId}
            onLogin={u => { setUser(u); setPhase('main'); }}
            onBack={() => setPhase('institution')}
          />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <MainNavigator
          user={user}
          institutionId={instId}
          bookings={bookings}
          onRefresh={refresh}
          onLogout={logout}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
