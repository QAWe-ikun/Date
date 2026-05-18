export interface DayPlan {
  math: string[];
  challenge: string[];
  graphics: string[];
  physics: string[];
  ml: string[];
}

export interface WeekPlan {
  week: string;
  date: string;
  stage: number;
  days: DayPlan[];
}

// Sub-task level completion: weekId -> dayIndex -> branch -> taskIndex -> boolean
export type CompletionState = Record<string, Record<number, Record<string, boolean[]>>>;

// Sub-task level edits: weekId -> dayIndex -> branch -> taskIndex -> string
export type EditState = Record<string, Record<number, Record<string, string[]>>>;

export const BRANCH_LABELS = {
  math: "数学/理论",
  challenge: "课题挑战学习",
  graphics: "图形学学习",
  physics: "物理仿真",
  ml: "机器学习 / AIGC",
  extra: "刷题 / 其他",
} as const;

export type BranchKey = keyof typeof BRANCH_LABELS;

export const STAGE_NAMES: Record<number, string> = {
  1: "筑基期",
  2: "核心深化期",
  3: "综合复习期",
  4: "面试冲刺期",
};

export const STAGE_COLORS: Record<number, string> = {
  1: "bg-emerald-500",
  2: "bg-sky-500",
  3: "bg-amber-500",
  4: "bg-violet-500",
};

export const BRANCH_COLORS: Record<BranchKey, string> = {
  math: "border-l-rose-500",
  challenge: "border-l-blue-500",
  graphics: "border-l-emerald-500",
  physics: "border-l-amber-500",
  ml: "border-l-purple-500",
  extra: "border-l-pink-500",
};

export const BRANCH_BG_COLORS: Record<BranchKey, string> = {
  math: "bg-rose-50 dark:bg-rose-950/20",
  challenge: "bg-blue-50 dark:bg-blue-950/20",
  graphics: "bg-emerald-50 dark:bg-emerald-950/20",
  physics: "bg-amber-50 dark:bg-amber-950/20",
  ml: "bg-purple-50 dark:bg-purple-950/20",
  extra: "bg-pink-50 dark:bg-pink-950/20",
};

export function getWeekById(_weekId: string): WeekPlan | undefined {
  return undefined; // Will be replaced by data module
}
