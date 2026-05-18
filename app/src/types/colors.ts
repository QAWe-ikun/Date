// 10 fixed colors for up to 10 branches (5 fixed + 5 custom max)
export interface BranchColor {
  accent: string;
  bg: string;
  border: string;
  borderL: string;
  label: string;
}

export const BRANCH_COLORS: BranchColor[] = [
  { accent: "#e11d48", bg: "bg-rose-50/70",       border: "border-rose-100",       borderL: "border-l-rose-300",       label: "text-rose-600" },       // 0 玫瑰红
  { accent: "#0284c7", bg: "bg-sky-50/70",        border: "border-sky-100",        borderL: "border-l-sky-300",        label: "text-sky-600" },        // 1 天蓝
  { accent: "#059669", bg: "bg-emerald-50/70",    border: "border-emerald-100",    borderL: "border-l-emerald-300",    label: "text-emerald-600" },    // 2 翠绿
  { accent: "#d97706", bg: "bg-amber-50/70",      border: "border-amber-100",      borderL: "border-l-amber-300",      label: "text-amber-600" },      // 3 琥珀
  { accent: "#7c3aed", bg: "bg-violet-50/70",     border: "border-violet-100",     borderL: "border-l-violet-300",     label: "text-violet-600" },     // 4 紫罗兰
  { accent: "#0d9488", bg: "bg-teal-50/70",       border: "border-teal-100",       borderL: "border-l-teal-300",       label: "text-teal-600" },       // 5 青色
  { accent: "#c2410c", bg: "bg-orange-50/70",     border: "border-orange-100",     borderL: "border-l-orange-300",     label: "text-orange-600" },     // 6 橙红
  { accent: "#0891b2", bg: "bg-cyan-50/70",       border: "border-cyan-100",       borderL: "border-l-cyan-300",       label: "text-cyan-600" },       // 7 青色
  { accent: "#65a30d", bg: "bg-lime-50/70",       border: "border-lime-100",       borderL: "border-l-lime-300",       label: "text-lime-600" },       // 8 青柠
  { accent: "#db2777", bg: "bg-pink-50/70",       border: "border-pink-100",       borderL: "border-l-pink-300",       label: "text-pink-600" },       // 9 粉红
];

export const FIXED_BRANCH_IDS = ["math", "challenge", "graphics", "physics", "ml"] as const;
export type FixedBranchId = typeof FIXED_BRANCH_IDS[number];

export interface FixedBranchDef {
  id: FixedBranchId;
  name: string;
  icon: string; // lucide icon name
  colorIndex: number;
}

export const FIXED_BRANCHES: FixedBranchDef[] = [
  { id: "math",      name: "数学 / 理论",   icon: "Brain",   colorIndex: 0 },
  { id: "challenge", name: "课题挑战",      icon: "Target",  colorIndex: 1 },
  { id: "graphics",  name: "图形学",        icon: "Shapes",  colorIndex: 2 },
  { id: "physics",   name: "物理仿真",      icon: "Atom",    colorIndex: 3 },
  { id: "ml",        name: "ML / AIGC",     icon: "Cpu",     colorIndex: 4 },
];

// Custom branch (user-defined, up to 10 total including fixed 5)
export interface CustomBranch {
  id: string;        // e.g. "custom-0"
  name: string;      // user-defined name
  colorIndex: number; // 0-5 cycles
}

// Unified branch identifier: either fixed ID or custom ID
export type BranchId = FixedBranchId | string;

// Get color for any branch (fixed or custom)
export function getBranchColor(branchId: BranchId, customBranches: CustomBranch[]): BranchColor {
  const fixed = FIXED_BRANCHES.find(f => f.id === branchId);
  if (fixed) return BRANCH_COLORS[fixed.colorIndex];
  const custom = customBranches.find(c => c.id === branchId);
  if (custom) return BRANCH_COLORS[custom.colorIndex % BRANCH_COLORS.length];
  return BRANCH_COLORS[0];
}

// Get display name for any branch
export function getBranchName(branchId: BranchId, customBranches: CustomBranch[]): string {
  const fixed = FIXED_BRANCHES.find(f => f.id === branchId);
  if (fixed) return fixed.name;
  const custom = customBranches.find(c => c.id === branchId);
  if (custom) return custom.name;
  return branchId;
}

// Get all branch IDs (fixed + custom)
export function getAllBranchIds(customBranches: CustomBranch[]): BranchId[] {
  return [...FIXED_BRANCH_IDS, ...customBranches.map(c => c.id)];
}
