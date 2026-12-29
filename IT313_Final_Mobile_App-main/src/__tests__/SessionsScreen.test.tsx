import React from 'react';
import { render, screen } from '@testing-library/react-native';
import SessionsScreen from '@/screens/SessionsScreen';
import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import type { TutorSession } from '@/types/tutoring';

jest.mock('@/hooks/useSessions', () => ({ useSessions: jest.fn() }));
jest.mock('@/hooks/useBookings', () => ({ useBookings: jest.fn() }));
jest.mock('@/store/useFilterStore', () => ({
  useFilterStore: (selector: (state: object) => unknown) => selector({
    query: '',
    category: 'All',
    setQuery: jest.fn(),
    setCategory: jest.fn(),
    clear: jest.fn(),
  }),
}));

const session: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Test', day: 'Mon', start_time: '15:00', end_time: '16:30',
  room: 'Lab', lat: 8.45, lng: 124.63, seats: 5, color: '#2563EB',
};

const props = {
  navigation: { navigate: jest.fn() },
} as unknown as React.ComponentProps<typeof SessionsScreen>;

test('shows mocked session data', async () => {
  jest.mocked(useSessions).mockReturnValue({
    data: [session], isLoading: false, isError: false, error: null,
    isRefetching: false, refetch: jest.fn(),
  } as never);
  jest.mocked(useBookings).mockReturnValue({ data: [] } as never);
  await render(<SessionsScreen {...props} />);
  expect(screen.getByText('Data Structures')).toBeTruthy();
});

test('shows error view when the mocked service fails', async () => {
  jest.mocked(useSessions).mockReturnValue({
    data: undefined, isLoading: false, isError: true,
    error: new Error('Offline'), isRefetching: false, refetch: jest.fn(),
  } as never);
  jest.mocked(useBookings).mockReturnValue({ data: [] } as never);
  await render(<SessionsScreen {...props} />);
  expect(screen.getByText('Offline')).toBeTruthy();
});
