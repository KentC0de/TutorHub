import React, { useCallback, useMemo } from 'react';
import { FlatList, Pressable, Text, TextInput, View, StyleSheet } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import SessionCard from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { MainTabParamList, RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';
import { colors } from '@/theme/color';
import type { Category } from '@/types/tutoring';

type Props = CompositeScreenProps<BottomTabScreenProps<MainTabParamList, 'Sessions'>, NativeStackScreenProps<RootStackParamList>>;
const categories: ('All' | Category)[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export default function SessionsScreen({ navigation }: Props) {
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();
  const sessions = sessionsQuery.data ?? [];
  const bookings = bookingsQuery.data ?? [];
  const filtered = useMemo(() => filterSessions(sessions, query, category), [sessions, query, category]);
  const open = useCallback((id: number) => navigation.navigate('SessionDetails', { sessionId: id }), [navigation]);

  if (sessionsQuery.isLoading) return <StatusView loading />;
  if (sessionsQuery.isError) return <StatusView error={sessionsQuery.error} onRetry={() => sessionsQuery.refetch()} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TutorHub</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search subject or tutor" style={styles.search} />
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Pressable onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.active]}>
            <Text style={[styles.chipText, category === item && styles.activeText]}>{item}</Text>
          </Pressable>
        )}
        style={styles.chips}
      />
      <Pressable onPress={clear}><Text style={styles.clear}>Clear filters</Text></Pressable>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => {
          const booked = bookings.some((booking) => booking.session_id === item.id);
          const conflict = hasConflict(item, bookings.map((booking) => booking.session)) !== null;
          return <SessionCard session={item} booked={booked} conflict={conflict} onPress={() => open(item.id)} />;
        }}
        contentContainerStyle={styles.list}
        refreshing={sessionsQuery.isRefetching}
        onRefresh={() => sessionsQuery.refetch()}
        ListHeaderComponent={<Text style={styles.count}>{filtered.length} sessions available</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No sessions match your search.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 54 },
  title: { color: colors.primary, fontSize: 28, fontWeight: '800', marginHorizontal: 20 },
  search: { backgroundColor: colors.surface, borderRadius: 10, borderWidth: 1, borderColor: colors.border, margin: 20, marginBottom: 12, padding: 14 },
  chips: { maxHeight: 48, paddingLeft: 20 },
  chip: { backgroundColor: colors.surface, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 9, marginRight: 8, borderWidth: 1, borderColor: colors.border },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textSecondary, fontWeight: '600' },
  activeText: { color: colors.white },
  clear: { color: colors.primary, textAlign: 'right', marginRight: 20, marginBottom: 8 },
  list: { paddingHorizontal: 20, paddingBottom: 30 },
  count: { color: colors.textSecondary, marginBottom: 10 },
  empty: { color: colors.textSecondary, textAlign: 'center', marginTop: 40 },
});
