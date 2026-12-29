
export type SessionCategory =
  | 'Programming'
  | 'Math'
  | 'Science'
  | 'Languages'
  | 'Business';

export type SessionDay =
  | 'Mon'
  | 'Tue'
  | 'Wed'
  | 'Thu'
  | 'Fri'
  | 'Sat';

export type TutorSession = {
  id: number;
  subject: string;
  tutor: string;
  category: SessionCategory;
  description: string;
  day: SessionDay;
  start_time: string;
  end_time: string;
  room: string;
  lat: number;
  lng: number;
  seats: number;
  color: string;
};
