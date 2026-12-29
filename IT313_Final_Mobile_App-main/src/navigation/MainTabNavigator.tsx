import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SessionsScreen from '@/screens/SessionsScreen';
import MyBookingsScreen from '@/screens/MyBookingsScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import { useBookings } from '@/hooks/useBookings';
import type { MainTabParamList } from '@/navigation/types';
import { colors } from '@/theme/color';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  const { data: bookings = [] } = useBookings();
  return (
    <Tab.Navigator screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textSecondary,
      tabBarStyle: { height: 68, paddingBottom: 8, paddingTop: 8 },
    }}>
      <Tab.Screen name="Sessions" component={SessionsScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>●</Text> }} />
      <Tab.Screen name="MyBookings" component={MyBookingsScreen} options={{
        tabBarLabel: 'My Bookings',
        tabBarBadge: bookings.length || undefined,
        tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>◆</Text>,
      }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>▲</Text> }} />
    </Tab.Navigator>
  );
}
