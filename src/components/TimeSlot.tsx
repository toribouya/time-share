"use client";

import { CELL_COLORS } from "@/lib/constants";
import { getCellSchedules, getCellState } from "@/lib/schedule";
import type { Schedule } from "@/lib/types";

type TimeSlotProps = {
  dayOfWeek: number;
  timeSlot: number;
  schedules: Schedule[];
  userId: string;
  totalUsers: number;
  onToggle: (dayOfWeek: number, timeSlot: number) => void;
};

export default function TimeSlot({
  dayOfWeek,
  timeSlot,
  schedules,
  userId,
  totalUsers,
  onToggle,
}: TimeSlotProps) {
  const cellSchedules = getCellSchedules(schedules, dayOfWeek, timeSlot);
  const { hasOwnCheck, allChecked } = getCellState(
    cellSchedules,
    userId,
    totalUsers
  );

  const backgroundColor = allChecked
    ? CELL_COLORS.all
    : hasOwnCheck
      ? CELL_COLORS.own
      : CELL_COLORS.default;

  const label = allChecked ? "◯" : hasOwnCheck ? "✅" : "";

  return (
    <button
      type="button"
      onClick={() => onToggle(dayOfWeek, timeSlot)}
      className="flex h-10 min-w-[44px] items-center justify-center rounded-md border border-[#2a2a2a] text-sm transition-opacity hover:opacity-80 active:scale-95 sm:h-11 sm:min-w-[52px]"
      style={{ backgroundColor }}
      aria-label={`${dayOfWeek}曜 ${timeSlot + 6}時`}
    >
      <span className="text-base leading-none">{label}</span>
    </button>
  );
}
