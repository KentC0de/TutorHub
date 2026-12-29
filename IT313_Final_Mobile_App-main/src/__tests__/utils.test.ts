import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';
import { distanceM } from '@/utils/distance';
import type { TutorSession } from '@/types/tutoring';

const base: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Test', day: 'Mon', start_time: '15:00', end_time: '16:30',
  room: 'Lab', lat: 8.4542, lng: 124.6319, seats: 5, color: '#2563EB',
};

test('filters subject and tutor case-insensitively', () => {
  expect(filterSessions([base], 'ANA', 'All')).toEqual([base]);
});
test('combines category and search', () => {
  expect(filterSessions([base], 'data', 'Math')).toEqual([]);
});
test('detects overlap', () => {
  expect(hasConflict({ ...base, start_time: '15:30', end_time: '17:00' }, [base])).toBe(base);
});
test('allows touching times', () => {
  expect(hasConflict({ ...base, start_time: '16:30', end_time: '18:00' }, [base])).toBeNull();
});
test('allows different days', () => {
  expect(hasConflict({ ...base, day: 'Tue' }, [base])).toBeNull();
});
test('empty booking list has no conflict', () => {
  expect(hasConflict(base, [])).toBeNull();
});
test('distanceM is zero for the same point', () => {
  expect(distanceM(8.45, 124.63, 8.45, 124.63)).toBeCloseTo(0);
});
test('distanceM measures a known nearby distance', () => {
  expect(distanceM(8.4542, 124.6319, 8.4549, 124.6325)).toBeGreaterThan(0);
});
