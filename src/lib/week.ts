const JST_TIMEZONE = "Asia/Tokyo";

function getJstDateParts(date: Date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: JST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  });

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: get("weekday"),
  };
}

const WEEKDAY_TO_OFFSET: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

export function getWeekStart(date: Date = new Date()): string {
  const { year, month, day, weekday } = getJstDateParts(date);
  const offset = WEEKDAY_TO_OFFSET[weekday] ?? 0;

  const jstDate = new Date(Date.UTC(year, month - 1, day));
  jstDate.setUTCDate(jstDate.getUTCDate() - offset);

  const y = jstDate.getUTCFullYear();
  const m = String(jstDate.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jstDate.getUTCDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
}

export function formatHourFromSlot(timeSlot: number): string {
  const hour = timeSlot + 6;
  return `${hour}:00`;
}
