import React, { useState } from 'react';
import { Alert, SectionList, Text, View, StyleSheet } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useBookings, useCancelBooking, useCheckIn } from '@/hooks/useBookings';
import { cancelReminder, currentPosition, scheduleReminder } from '@/services/device';
import { distanceM } from '@/utils/distance';
import { colors } from '@/theme/color';

export default function MyBookingsScreen() {
  const query = useBookings();
  const cancel = useCancelBooking();
  const checkIn = useCheckIn();
  const [reminderId, setReminderId] = useState<string | null>(null);
  const sections = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => ({
    title: day,
    data: (query.data ?? []).filter((booking) => booking.session.day === day),
  })).filter((section) => section.data.length > 0);
  if (query.isLoading) return <StatusView loading />;
  if (query.isError) return <StatusView error={query.error} onRetry={() => query.refetch()} />;

  async function handleCheckIn(bookingId: number, lat: number, lng: number) {
    try {
      const position = await currentPosition();
      const distance = distanceM(position.coords.latitude, position.coords.longitude, lat, lng);
      if (distance > 200) {
        Alert.alert('Too far away', `You are ${Math.round(distance)} meters from the room.`);
        return;
      }
      await checkIn.mutateAsync(bookingId);
      Alert.alert('Checked in', 'You are at the tutoring room.');
    } catch (e) {
      Alert.alert('Check-in unavailable', e instanceof Error ? e.message : 'Please try again.');
    }
  }

  async function handleReminder(subject: string, room: string) {
    try {
      if (reminderId) {
        await cancelReminder(reminderId);
        setReminderId(null);
      } else {
        setReminderId(await scheduleReminder(subject, room));
      }
    } catch (e) {
      Alert.alert('Reminder unavailable', e instanceof Error ? e.message : 'Please try again.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>
      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No bookings yet.</Text>}
        renderSectionHeader={({ section }) => <Text style={styles.day}>{section.title}</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.subject}>{item.session.subject}</Text>
            <Text style={styles.info}>{item.session.day} · {item.session.start_time}-{item.session.end_time}</Text>
            <Text style={styles.info}>{item.session.room}</Text>
            {item.checked_in ? <Text style={styles.checked}>Checked in</Text> : null}
            <PrimaryButton label="Check in" onPress={() => handleCheckIn(item.id, item.session.lat, item.session.lng)} loading={checkIn.isPending} />
            <View style={styles.spacer} />
            <PrimaryButton label={reminderId ? 'Cancel reminder' : 'Remind me'} onPress={() => handleReminder(item.session.subject, item.session.room)} />
            <View style={styles.spacer} />
            <PrimaryButton label="Cancel booking" onPress={() => Alert.alert('Cancel booking?', 'This cannot be undone.', [
              { text: 'Keep' },
              { text: 'Cancel', style: 'destructive', onPress: () => cancel.mutate(item.id) },
            ])} loading={cancel.isPending} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 54 },
  title: { color: colors.text, fontSize: 28, fontWeight: '800', marginHorizontal: 20, marginBottom: 14 },
  list: { paddingHorizontal: 20, paddingBottom: 30 },
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, marginBottom: 14 },
  subject: { color: colors.text, fontSize: 18, fontWeight: '700' },
  info: { color: colors.textSecondary, marginTop: 6 },
  checked: { color: '#15803D', fontWeight: '700', marginVertical: 10 },
  spacer: { height: 8 },
  empty: { color: colors.textSecondary, textAlign: 'center', marginTop: 40 },
  day: { color: colors.primary, fontWeight: '800', marginBottom: 8 },
});
