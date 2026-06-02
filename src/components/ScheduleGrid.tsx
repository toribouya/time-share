"use client";

import {
  DAY_LABELS,
  TIME_SLOT_COUNT,
} from "@/lib/constants";
import { formatHourFromSlot } from "@/lib/week";
import type { Schedule } from "@/lib/types";
import TimeSlot from "./TimeSlot";

type ScheduleGridProps = {
  schedules: Schedule[];
  userId: string;
  totalUsers: number;
  onToggle: (dayOfWeek: number, timeSlot: number) => void;
};

export default function ScheduleGrid({
  schedules,
  userId,
  totalUsers,
  onToggle,
}: ScheduleGridProps) {
  const timeSlots = Array.from({ length: TIME_SLOT_COUNT }, (_, i) => i);

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: `56px repeat(${DAY_LABELS.length}, minmax(44px, 1fr))`,
          }}
        >
          <div />
          {DAY_LABELS.map((label) => (
            <div
              key={label}
              className="flex h-8 items-center justify-center text-sm font-medium text-zinc-400"
            >
              {label}
            </div>
          ))}

          {timeSlots.map((timeSlot) => (
            <div key={timeSlot} className="contents">
              <div className="flex h-10 items-center justify-end pr-2 text-xs text-zinc-500 sm:h-11 sm:text-sm">
                {formatHourFromSlot(timeSlot)}
              </div>
              {DAY_LABELS.map((_, dayOfWeek) => (
                <TimeSlot
                  key={`${dayOfWeek}-${timeSlot}`}
                  dayOfWeek={dayOfWeek}
                  timeSlot={timeSlot}
                  schedules={schedules}
                  userId={userId}
                  totalUsers={totalUsers}
                  onToggle={onToggle}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
