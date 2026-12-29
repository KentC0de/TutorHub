import React from 'react';
import { Text, TextInput, StyleSheet, View, type TextInputProps } from 'react-native';
import { colors } from '@/theme/color';

type Props = TextInputProps & { label: string; error?: string };

export function FormField({ label, error, ...props }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, error && styles.inputError]} {...props} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { color: colors.text, fontWeight: '700', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 14, color: colors.text },
  inputError: { borderColor: colors.danger },
  error: { color: colors.danger, marginTop: 5, fontSize: 12 },
});
