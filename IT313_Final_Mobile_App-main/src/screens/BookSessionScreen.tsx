import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings, useBookSession } from '@/hooks/useBookings';
import { useSession } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { hasConflict } from '@/utils/hasConflict';
import { colors } from '@/theme/color';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const sessionId = route.params.sessionId;
  const { data: session } = useSession(sessionId);
  const { data: bookings = [] } = useBookings();
  const mutation = useBookSession();
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});
  const [override, setOverride] = useState(false);
  const conflict = useMemo(
    () => session ? hasConflict(session, bookings.map((booking) => booking.session)) : null,
    [session, bookings],
  );

  async function submit() {
    const nextErrors = {
      studentId: /^\d{10}$/.test(studentId) ? undefined : 'Student ID must be exactly 10 digits.',
      topic: topic.trim().length >= 5 ? undefined : 'Topic must have at least 5 characters.',
    };
    setErrors(nextErrors);
    if (nextErrors.studentId || nextErrors.topic || !session) return;
    if (conflict && !override) {
      setOverride(true);
      return;
    }
    try {
      await mutation.mutateAsync({ session_id: session.id, student_id: studentId, topic: topic.trim() });
      Alert.alert('Booked', 'Your tutoring session has been booked.');
      navigation.popTo('MainTabs');
    } catch (e) {
      Alert.alert('Booking failed', e instanceof Error ? e.message : 'Please try again.');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Book {session?.subject ?? 'session'}</Text>
        {conflict ? (
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              Conflict with {conflict.subject} ({conflict.start_time}-{conflict.end_time})
            </Text>
          </View>
        ) : null}
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId} keyboardType="number-pad" error={errors.studentId} />
        <FormField label="Topic" value={topic} onChangeText={setTopic} error={errors.topic} />
        <PrimaryButton label={conflict && !override ? 'Book anyway' : 'Confirm booking'} onPress={submit} loading={mutation.isPending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 18 },
  warning: { backgroundColor: '#FFF7ED', borderRadius: 10, padding: 12, marginBottom: 14 },
  warningText: { color: '#9A3412', fontWeight: '600' },
});
