import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import SessionCard from '@/components/SessionCard';
import type { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Test description', day: 'Mon', start_time: '15:00', end_time: '16:30',
  room: 'Lab', lat: 8.45, lng: 124.63, seats: 5, color: '#2563EB',
};

test('renders session details and booked badge', async () => {
  await render(<SessionCard session={session} booked onPress={() => undefined} />);
  expect(screen.getByText('Data Structures')).toBeTruthy();
  expect(screen.getByText('Booked')).toBeTruthy();
});

test('calls onPress', async () => {
  const onPress = jest.fn();
  await render(<SessionCard session={session} onPress={onPress} />);
  fireEvent.press(screen.getByText('Data Structures'));
  expect(onPress).toHaveBeenCalled();
});
