export const TIME_SLOT_START_HOUR = 6;
export const TIME_SLOT_END_HOUR = 22;
export const TIME_SLOT_COUNT =
  TIME_SLOT_END_HOUR - TIME_SLOT_START_HOUR + 1;

export const DAY_LABELS = ["月", "火", "水", "木", "金", "土", "日"] as const;

export const CELL_COLORS = {
  default: "#1e1e1e",
  own: "#3b82f6",
  all: "#22c55e",
} as const;
