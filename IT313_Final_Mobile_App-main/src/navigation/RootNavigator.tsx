import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/context/AuthContext';
import { LoginScreen } from '@/screens/LoginScreen';
import { RegisterScreen } from '@/screens/RegisterScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import SessionDetailsScreen from '@/screens/SessionDetailsScreen';
import MainTabNavigator from '@/navigation/MainTabNavigator';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme/color';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { session, loading } = useAuth();
  if (loading) return <SplashScreen />;
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.primary }, headerTintColor: colors.white }}>
      {session ? (
        <>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} options={({ route }) => ({ title: `Session ${route.params.sessionId}` })} />
          <Stack.Screen name="BookSession" component={BookSessionScreen} options={{ presentation: 'modal', title: 'Book Session' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
