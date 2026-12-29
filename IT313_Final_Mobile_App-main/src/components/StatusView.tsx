import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/theme/color';

export function StatusView({ loading, error, onRetry }: {
  loading?: boolean;
  error?: Error | null;
  onRetry?: () => void;
}) {
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Unable to load TutorHub</Text>
      <Text style={styles.message}>{error?.message ?? 'Something went wrong.'}</Text>
      {onRetry ? <PrimaryButton label="Retry" onPress={onRetry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  message: { color: colors.textSecondary, textAlign: 'center', marginVertical: 12 },
});
