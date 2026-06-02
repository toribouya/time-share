export type Profile = {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
  created_at: string;
};

export type Schedule = {
  id: string;
  user_id: string;
  week_start: string;
  day_of_week: number;
  time_slot: number;
  created_at: string;
};

export type ScheduleData = {
  schedules: Schedule[];
  profiles: Profile[];
  weekStart: string;
};
