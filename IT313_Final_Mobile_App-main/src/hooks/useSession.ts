
import { useQuery } from '@tanstack/react-query';
import { sessionService } from '../services/sessionServices';

export const useSession = (sessionId: number) => {
  return useQuery({
    queryKey: ['sessions', sessionId],
    queryFn: () => sessionService.getSessionById(sessionId),
    enabled: Number.isFinite(sessionId) && sessionId > 0,
    staleTime: 1000 * 60 * 5,
  });
};
