"use client";

import { useCallback, useEffect, useMemo } from "react";
import useSWR from "swr";
import { createClient } from "@/lib/supabase/client";
import { fetchScheduleData } from "@/lib/schedule";
import type { Schedule, ScheduleData } from "@/lib/types";

type UseScheduleOptions = {
  userId: string;
  initialData: ScheduleData;
};

export function useSchedule({ userId, initialData }: UseScheduleOptions) {
  const supabase = useMemo(() => createClient(), []);
  const swrKey = ["schedules", initialData.weekStart] as const;

  const { data, mutate } = useSWR(
    swrKey,
    async () => {
      const result = await fetchScheduleData(supabase, initialData.weekStart);
      return result;
    },
    {
      fallbackData: initialData,
      revalidateOnFocus: false,
    }
  );

  const schedules = data?.schedules ?? [];
  const profiles = data?.profiles ?? [];
  const weekStart = data?.weekStart ?? initialData.weekStart;
  const totalUsers = profiles.length;

  useEffect(() => {
    const channel = supabase
      .channel(`schedules-${weekStart}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "schedules",
          filter: `week_start=eq.${weekStart}`,
        },
        () => {
          void mutate();
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, weekStart, mutate]);

  const toggleSlot = useCallback(
    async (dayOfWeek: number, timeSlot: number) => {
      const existing = schedules.find(
        (s) =>
          s.user_id === userId &&
          s.day_of_week === dayOfWeek &&
          s.time_slot === timeSlot
      );

      const optimisticSchedules: Schedule[] = existing
        ? schedules.filter((s) => s.id !== existing.id)
        : [
            ...schedules,
            {
              id: `optimistic-${dayOfWeek}-${timeSlot}`,
              user_id: userId,
              week_start: weekStart,
              day_of_week: dayOfWeek,
              time_slot: timeSlot,
              created_at: new Date().toISOString(),
            },
          ];

      await mutate(
        { schedules: optimisticSchedules, profiles, weekStart },
        { revalidate: false }
      );

      try {
        if (existing) {
          if (!existing.id.startsWith("optimistic-")) {
            const { error } = await supabase
              .from("schedules")
              .delete()
              .eq("id", existing.id);

            if (error) throw error;
          }
        } else {
          const { error } = await supabase.from("schedules").insert({
            user_id: userId,
            week_start: weekStart,
            day_of_week: dayOfWeek,
            time_slot: timeSlot,
          });

          if (error) throw error;
        }

        await mutate();
      } catch {
        await mutate();
      }
    },
    [schedules, profiles, weekStart, userId, supabase, mutate]
  );

  return {
    schedules,
    profiles,
    weekStart,
    totalUsers,
    toggleSlot,
  };
}
