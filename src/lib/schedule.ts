import type { Profile, Schedule, ScheduleData } from "@/lib/types";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getWeekStart } from "@/lib/week";

export async function fetchScheduleData(
  supabase: SupabaseClient,
  weekStart?: string
): Promise<ScheduleData> {
  const resolvedWeekStart = weekStart ?? getWeekStart();

  const [schedulesResult, profilesResult] = await Promise.all([
    supabase
      .from("schedules")
      .select("*")
      .eq("week_start", resolvedWeekStart),
    supabase.from("profiles").select("*").order("created_at", { ascending: true }),
  ]);

  if (schedulesResult.error) throw schedulesResult.error;
  if (profilesResult.error) throw profilesResult.error;

  return {
    schedules: (schedulesResult.data ?? []) as Schedule[],
    profiles: (profilesResult.data ?? []) as Profile[],
    weekStart: resolvedWeekStart,
  };
}

export function getCellSchedules(
  schedules: Schedule[],
  dayOfWeek: number,
  timeSlot: number
): Schedule[] {
  return schedules.filter(
    (s) => s.day_of_week === dayOfWeek && s.time_slot === timeSlot
  );
}

export function getCellState(
  cellSchedules: Schedule[],
  userId: string,
  totalUsers: number
) {
  const hasOwnCheck = cellSchedules.some((s) => s.user_id === userId);
  const checkedCount = new Set(cellSchedules.map((s) => s.user_id)).size;
  const allChecked = totalUsers > 0 && checkedCount === totalUsers;

  return { hasOwnCheck, allChecked };
}
