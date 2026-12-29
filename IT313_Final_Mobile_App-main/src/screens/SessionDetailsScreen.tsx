import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useSession } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme/color';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export default function SessionDetailsScreen({ route, navigation }: Props) {
  const query = useSession(route.params.sessionId);
  if (query.isLoading) return <StatusView loading />;
  if (query.isError || !query.data) return <StatusView error={query.error} onRetry={() => query.refetch()} />;
  const session = query.data;
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.hero, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject[0]}</Text>
      </View>
      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.tutor}>{session.tutor}</Text>
      <Text style={styles.info}>{session.category} · {session.day} {session.start_time}-{session.end_time}</Text>
      <Text style={styles.info}>{session.room} · {session.seats} seats</Text>
      <Text style={styles.description}>{session.description}</Text>
      <PrimaryButton label="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  hero: { height: 150, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.white, fontSize: 64, fontWeight: '800' },
  title: { color: colors.text, fontSize: 26, fontWeight: '800', marginTop: 18 },
  tutor: { color: colors.textSecondary, fontSize: 16, marginTop: 5 },
  info: { color: colors.text, marginTop: 12 },
  description: { color: colors.textSecondary, lineHeight: 22, marginVertical: 20 },
});
