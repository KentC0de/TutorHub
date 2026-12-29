import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '@/theme/color';

type Props = { label: string; onPress: () => void; disabled?: boolean; loading?: boolean };

export function PrimaryButton({ label, onPress, disabled, loading }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [styles.button, (disabled || loading) && styles.disabled, pressed && styles.pressed]}
    >
      {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.text}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, borderRadius: 12, padding: 15, alignItems: 'center' },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.85 },
  text: { color: colors.white, fontWeight: '700' },
});
