// Study plan starts on 2026-05-19 (Monday of W1)
const START_YEAR = 2026;
const START_MONTH = 4; // 0-indexed: May
const START_DAY = 19;

const START_DATE = new Date(START_YEAR, START_MONTH, START_DAY);

// Get week and day indices for a given date
export function dateToPlanIndex(date: Date): { weekIdx: number; dayIdx: number } | null {
  const diffMs = date.getTime() - START_DATE.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0 || diffDays >= 26 * 7) return null;
  
  const weekIdx = Math.floor(diffDays / 7);
  const dayIdx = diffDays % 7;
  return { weekIdx, dayIdx };
}

// Get date string for a given week and day
export function planIndexToDate(weekIdx: number, dayIdx: number): Date {
  const d = new Date(START_DATE);
  d.setDate(d.getDate() + weekIdx * 7 + dayIdx);
  return d;
}

// Format date as M.D (e.g. "5.19")
export function formatDate(date: Date): string {
  return `${date.getMonth() + 1}.${date.getDate()}`;
}

// Get week range string (e.g. "5.19-5.25")
export function getWeekRange(weekIdx: number): string {
  const start = planIndexToDate(weekIdx, 0);
  const end = planIndexToDate(weekIdx, 6);
  return `${formatDate(start)}-${formatDate(end)}`;
}

// Generate calendar grid for a given month
export function getMonthCalendar(year: number, month: number): {
  date: Date;
  weekIdx: number | null;
  dayIdx: number | null;
  isCurrentMonth: boolean;
}[] {
  const firstDayOfMonth = new Date(year, month, 1);
  
  // Start from the Monday of the week containing the 1st
  const startDay = firstDayOfMonth.getDay(); // 0=Sun, 1=Mon, ...
  const daysFromMonday = startDay === 0 ? 6 : startDay - 1;
  const gridStart = new Date(firstDayOfMonth);
  gridStart.setDate(gridStart.getDate() - daysFromMonday);
  
  const days: ReturnType<typeof getMonthCalendar> = [];
  const current = new Date(gridStart);
  
  // Generate 6 weeks (42 days) to cover all cases
  for (let i = 0; i < 42; i++) {
    const idx = dateToPlanIndex(current);
    days.push({
      date: new Date(current),
      weekIdx: idx?.weekIdx ?? null,
      dayIdx: idx?.dayIdx ?? null,
      isCurrentMonth: current.getMonth() === month,
    });
    current.setDate(current.getDate() + 1);
  }
  
  return days;
}

// Get month name
export function getMonthName(month: number): string {
  return [
    "一月", "二月", "三月", "四月", "五月", "六月",
    "七月", "八月", "九月", "十月", "十一月", "十二月",
  ][month];
}

// Get day name short
export const DAY_NAMES_SHORT = ["一", "二", "三", "四", "五", "六", "日"];
