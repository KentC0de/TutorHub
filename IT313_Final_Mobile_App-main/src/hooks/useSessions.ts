
import { useQuery } from '@tanstack/react-query';
import { fetchSession, fetchSessions } from '@/services/sessionsApi';

export const sessionKeys = {
  all: ['sessions'] as const,
  detail: (id: number) => ['sessions', id] as const,
};

export function useSessions() {
  return useQuery({
    queryKey: sessionKeys.all,
    queryFn: fetchSessions,
    staleTime: 300_000,
  });
}

export function useSession(id: number) {
  return useQuery({
    queryKey: sessionKeys.detail(id),
    queryFn: () => fetchSession(id),
    enabled: id > 0,
    staleTime: 300_000,
  });
}
