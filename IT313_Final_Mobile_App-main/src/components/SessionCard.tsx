import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutorSession } from '@/types/tutoring';
import { colors } from '@/theme/color';

type Props = {
  session: TutorSession;
  booked?: boolean;
  conflict?: boolean;
  onPress: () => void;
};

function SessionCard({ session, booked, conflict, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.row}>
        <View style={[styles.initial, { backgroundColor: session.color }]}>
          <Text style={styles.initialText}>{session.subject[0]}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.subject}>{session.subject}</Text>
          <Text style={styles.tutor}>{session.tutor}</Text>
        </View>
        {booked ? <Text style={styles.booked}>Booked</Text> : null}
        {conflict ? <Text style={styles.conflict}>Conflict</Text> : null}
      </View>
      <Text style={styles.category}>{session.category}</Text>
      <Text style={styles.schedule}>{session.day} · {session.start_time}-{session.end_time} · {session.room}</Text>
      <Text numberOfLines={2} style={styles.description}>{session.description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, marginBottom: 12, ...Platform.select({ ios: { shadowOpacity: 0.12, shadowRadius: 6 }, android: { elevation: 3 }, default: {} }) },
  pressed: { opacity: 0.85 },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex: { flex: 1, marginLeft: 12 },
  initial: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  initialText: { color: colors.white, fontSize: 20, fontWeight: '800' },
  subject: { color: colors.text, fontWeight: '700', fontSize: 16 },
  tutor: { color: colors.textSecondary, marginTop: 3 },
  booked: { color: '#15803D', backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 11 },
  conflict: { color: '#9A3412', backgroundColor: '#FFEDD5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 11, marginLeft: 4 },
  category: { color: colors.primary, fontWeight: '700', marginTop: 12 },
  schedule: { color: colors.textSecondary, marginTop: 6 },
  description: { color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
});

export default React.memo(SessionCard);
