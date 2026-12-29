import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cancelBooking, checkInBooking, createBooking, fetchBookings } from '@/services/bookingsApi';

export const bookingKeys = { all: ['bookings'] as const };

export function useBookings() {
  return useQuery({ queryKey: bookingKeys.all, queryFn: fetchBookings, staleTime: 30_000 });
}

export function useBookSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingKeys.all }),
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelBooking,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingKeys.all }),
  });
}

export function useCheckIn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: checkInBooking,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingKeys.all }),
  });
}
