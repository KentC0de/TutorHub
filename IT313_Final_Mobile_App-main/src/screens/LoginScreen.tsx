import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme/color';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
    } catch (e) {
      setError(e instanceof Error ? 'Email or password is incorrect.' : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TutorHub</Text>
      <Text style={styles.subtitle}>Sign in to your campus tutoring account</Text>
      <FormField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <PrimaryButton label="Log in" onPress={submit} loading={busy} />
      <Text style={styles.link} onPress={() => navigation.navigate('Register')}>Create an account</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  title: { color: colors.primary, fontSize: 34, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: colors.textSecondary, textAlign: 'center', marginBottom: 28, marginTop: 8 },
  error: { color: colors.danger, marginBottom: 12 },
  link: { color: colors.primary, textAlign: 'center', marginTop: 18, fontWeight: '700' },
});
