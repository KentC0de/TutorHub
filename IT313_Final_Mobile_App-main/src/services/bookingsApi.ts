import { supabase } from '@/services/supabase';
import type { Booking, BookingWithSession } from '@/types/tutoring';

export async function fetchBookings(): Promise<BookingWithSession[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, session:sessions(*)')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as BookingWithSession[];
}

export async function createBooking(input: {
  session_id: number;
  student_id: string;
  topic: string;
}): Promise<Booking> {
  const { data, error } = await supabase.from('bookings').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data as Booking;
}

export async function cancelBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function checkInBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', id);
  if (error) throw new Error(error.message);
}
