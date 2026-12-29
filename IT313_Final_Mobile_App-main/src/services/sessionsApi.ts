import { supabase } from '@/services/supabase';
import type { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase.from('sessions').select('*').order('id');
  if (error) throw new Error(error.message);
  return (data ?? []) as TutorSession[];
}

export async function fetchSession(id: number): Promise<TutorSession> {
  const { data, error } = await supabase.from('sessions').select('*').eq('id', id).single();
  if (error) throw new Error(error.message);
  return data as TutorSession;
}
