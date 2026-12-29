import type { TutorSession } from '@/types/tutoring';

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[],
): TutorSession | null {
  return bookedSessions.find((session) =>
    session.day === candidate.day &&
    candidate.start_time < session.end_time &&
    candidate.end_time > session.start_time,
  ) ?? null;
}
