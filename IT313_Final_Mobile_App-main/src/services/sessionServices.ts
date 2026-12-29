
import { supabase } from './supabase';
import type { TutorSession } from '../types/session';

export const sessionService = {
  async getSessions(): Promise<TutorSession[]> {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []) as TutorSession[];
  },

  async getSessionById(id: number): Promise<TutorSession> {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data as TutorSession;
  },
};
