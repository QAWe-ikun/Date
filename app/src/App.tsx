import { useState, useCallback } from "react";
import { WEEKS_DATA } from "@/data/plan";
import { STAGE_NAMES, STAGE_COLORS } from "@/types/plan";
import { BRANCH_COLORS, FIXED_BRANCHES, type CustomBranch } from "@/types/colors";
import { usePlanApi } from "@/hooks/usePlanApi";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Shapes,
  Atom,
  Cpu,
  Trophy,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Pencil,
  Save,
  X,
  Plus,
  Trash2,
  RefreshCw,
  BarChart3,
  Target,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  LayoutList,
  Star,
  Settings,
  Tag,
  Cloud,
} from "lucide-react";
import SyncDialog from "@/components/SyncDialog";
import {
  getMonthCalendar,
  getMonthName,
  DAY_NAMES_SHORT,
  formatDate,
  planIndexToDate,
} from "@/utils/dateMap";

const DAYS = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

// Fixed branch icon map
const FIXED_ICONS: Record<string, React.ReactNode> = {
  math: <Brain className="w-4 h-4" />,
  challenge: <Target className="w-4 h-4" />,
  graphics: <Shapes className="w-4 h-4" />,
  physics: <Atom className="w-4 h-4" />,
  ml: <Cpu className="w-4 h-4" />,
};

/* ═══════════════  Mini Components  ═══════════════ */

function RoundCheck({ checked, onClick }: { checked: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`mt-0.5 shrink-0 w-4 h-4 md:w-5 md:h-5 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer ${
        checked ? "border-stone-800 bg-stone-800 text-white" : "border-stone-300 bg-white hover:border-stone-500"
      }`}
    >
      {checked && (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1.5 4L4 6.5L8.5 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

function MiniBar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="flex-1 h-[3px] bg-stone-100 rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${value}%`, backgroundColor: color ?? "#44403c" }} />
    </div>
  );
}

function BranchDot({ colorIndex, size = 6 }: { colorIndex: number; size?: number }) {
  const c = BRANCH_COLORS[colorIndex % BRANCH_COLORS.length];
  return <div className="rounded-full shrink-0" style={{ width: size, height: size, backgroundColor: c.accent }} />;
}

/* ═══════════════  Branch Manager Dialog  ═══════════════ */

function BranchManager({
  open,
  onClose,
  customBranches,
  onAdd,
  onRename,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  customBranches: CustomBranch[];
  onAdd: (name: string) => boolean;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="bg-white border border-stone-100 max-w-md rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-stone-800 text-base font-semibold">
            <Settings className="w-4 h-4 text-stone-400" />
            分支管理
n          </DialogTitle>
          <DialogDescription className="text-stone-400 text-xs">
            最多 10 个分支（已用 {FIXED_BRANCHES.length + customBranches.length}/10）
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          {/* Fixed branches (read-only) */}
          <div>
            <h4 className="text-xs font-semibold text-stone-500 mb-2">固定分支</h4>
            <div className="space-y-1.5">
              {FIXED_BRANCHES.map(fb => (
                <div key={fb.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-stone-50">
                  <BranchDot colorIndex={fb.colorIndex} size={8} />
                  <span className="text-sm text-stone-600">{fb.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Custom branches */}
          {customBranches.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-stone-500 mb-2">自定义分支</h4>
              <div className="space-y-1.5">
                {customBranches.map(cb => (
                  <div key={cb.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-stone-50 group">
                    <BranchDot colorIndex={cb.colorIndex} size={8} />
                    {editingId === cb.id ? (
                      <>
                        <input
                          value={editValue}
                          onChange={e => setEditValue(e.target.value)}
                          className="flex-1 bg-white border border-stone-200 rounded-md px-2 py-1 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-200"
                          autoFocus
                        />
                        <button onClick={() => { onRename(cb.id, editValue); setEditingId(null); }} className="p-1 rounded text-stone-400 hover:text-emerald-600">
                          <Save className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-1 rounded text-stone-400 hover:text-stone-600">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="flex-1 text-sm text-stone-600">{cb.name}</span>
                        <button onClick={() => { setEditingId(cb.id); setEditValue(cb.name); }} className="p-1 rounded text-stone-300 hover:text-stone-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onDelete(cb.id)} className="p-1 rounded text-stone-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add new branch */}
          {FIXED_BRANCHES.length + customBranches.length < 10 ? (
            <div className="flex gap-2">
              <input
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="输入新分支名称..."
                className="flex-1 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-200"
                onKeyDown={e => { if (e.key === "Enter" && newName.trim()) { onAdd(newName.trim()); setNewName(""); } }}
              />
              <Button
                size="sm"
                disabled={!newName.trim()}
                onClick={() => { if (newName.trim()) { onAdd(newName.trim()); setNewName(""); } }}
                className="bg-stone-800 hover:bg-stone-700 text-white rounded-xl text-sm h-9 disabled:opacity-30"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <p className="text-xs text-stone-400 text-center">已达最大分支数（10个）</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ═══════════════  CalendarView  ═══════════════ */

function CalendarView({
  onSelectDate,
  api,
}: {
  onSelectDate: (weekIdx: number, dayIdx: number) => void;
  api: ReturnType<typeof usePlanApi>;
}) {
  const months: { year: number; month: number }[] = [];
  for (let m = 4; m <= 10; m++) months.push({ year: 2026, month: m });

  return (
    <div className="space-y-8">
      {months.map(({ year, month }) => {
        const calendarDays = getMonthCalendar(year, month);
        const weeks: typeof calendarDays[] = [];
        for (let i = 0; i < calendarDays.length; i += 7) weeks.push(calendarDays.slice(i, i + 7));
        const allBranchIds = [...FIXED_BRANCHES.map(f => f.id), ...api.customBranches.map(c => c.id)];

        return (
          <div key={month}>
            <h3 className="text-base md:text-lg font-semibold text-stone-800 mb-2 md:mb-3 sticky top-0 bg-[#fafaf8] py-1.5 md:py-2 z-10">
              {year}年 {getMonthName(month)}
            </h3>
            <div className="grid grid-cols-7 gap-[2px] md:gap-1 mb-1">
              {DAY_NAMES_SHORT.map(d => (
                <div key={d} className="text-center text-xs md:text-sm font-medium text-stone-400 py-1">周{d}</div>
              ))}
            </div>
            <div className="space-y-[2px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="grid grid-cols-7 gap-[2px]">
                  {week.map((day, di) => {
                    const { date, weekIdx, dayIdx, isCurrentMonth } = day;
                    const hasPlan = weekIdx !== null && dayIdx !== null;
                    const bp: Record<string, number> = {};
                    if (hasPlan && weekIdx !== null && dayIdx !== null) {
                      const wd = WEEKS_DATA[weekIdx];
                      if (wd) allBranchIds.forEach(b => { bp[b] = api.getBranchProgress(wd.week, dayIdx, b); });
                    }
                    const dotSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 4 : 6;

                    return (
                      <button
                        key={di}
                        onClick={() => { if (hasPlan && weekIdx !== null && dayIdx !== null) onSelectDate(weekIdx, dayIdx); }}
                        disabled={!hasPlan}
                        className={`relative rounded-lg md:rounded-xl flex flex-col items-center justify-between py-1.5 md:py-2 px-0.5 md:px-1 transition-all min-h-[52px] md:min-h-[64px] ${
                          !isCurrentMonth ? "opacity-20 bg-transparent" : hasPlan ? "bg-white border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 cursor-pointer" : "bg-transparent cursor-default"
                        }`}
                      >
                        <span className={`text-sm md:text-base font-semibold leading-none mt-0.5 ${!isCurrentMonth ? "text-stone-300" : hasPlan ? "text-stone-700" : "text-stone-400"}`}>
                          {date.getDate()}
                        </span>
                        {hasPlan && isCurrentMonth && (
                          <div className="flex items-center gap-[2px] md:gap-[3px] mt-0.5 flex-wrap justify-center">
                            {allBranchIds.filter(b => {
                              const fb = FIXED_BRANCHES.find(f => f.id === b);
                              return fb || api.isBranchActive(`W${(weekIdx ?? 0) + 1}`, dayIdx ?? 0, b);
                            }).map(b => {
                              const p = bp[b] ?? 0;
                              const cb = api.customBranches.find(c => c.id === b);
                              const fb = FIXED_BRANCHES.find(f => f.id === b);
                              const ci = fb?.colorIndex ?? cb?.colorIndex ?? 0;
                              return <div key={b} className="rounded-full shrink-0" style={{ width: dotSize, height: dotSize, backgroundColor: p === 100 ? BRANCH_COLORS[ci % 10].accent : p > 0 ? BRANCH_COLORS[ci % 10].accent + "50" : "#d6d3d1" }} title={`${fb?.name ?? cb?.name ?? b}: ${p}%`} />;
                            })}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-400 py-4">
        {FIXED_BRANCHES.map(fb => (
          <div key={fb.id} className="flex items-center gap-1.5">
            <BranchDot colorIndex={fb.colorIndex} size={8} />
            <span>{fb.name}</span>
          </div>
        ))}
        {api.customBranches.map(cb => (
          <div key={cb.id} className="flex items-center gap-1.5">
            <BranchDot colorIndex={cb.colorIndex} size={8} />
            <span>{cb.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════  DayView  ═══════════════ */

function DayView({ weekId, dayIdx, tasksApi }: { weekId: string; dayIdx: number; tasksApi: ReturnType<typeof usePlanApi> }) {
  const { toggleTask, isTaskCompleted, getTasks, getBranchProgress, getDayProgress, updateTaskEdit, deleteTask, addTask, setKimiUrl, clearKimiUrl, getKimiUrl, customBranches, isBranchActive, activateBranch, deactivateBranch } = tasksApi;

  const allBranchIds = [...FIXED_BRANCHES.map(f => f.id), ...customBranches.map(c => c.id)];
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    allBranchIds.forEach(b => { init[b] = true; });
    return init;
  });
  const [editingTask, setEditingTask] = useState<{ branchId: string; taskIdx: number; value: string } | null>(null);
  const [addingTask, setAddingTask] = useState<{ branchId: string; value: string } | null>(null);
  const [kimiDialog, setKimiDialog] = useState<{ branchId: string; taskIdx: number; value: string } | null>(null);
  const [showBranchSelect, setShowBranchSelect] = useState(false);
  const [branchSelectMode, setBranchSelectMode] = useState<"global" | "branch">("global");

  const toggleBranch = useCallback((id: string) => setExpanded(p => ({ ...p, [id]: !p[id] })), []);
  const startEdit = useCallback((branchId: string, idx: number, val: string) => setEditingTask({ branchId, taskIdx: idx, value: val }), []);
  const saveEdit = useCallback(() => { if (editingTask) { updateTaskEdit(weekId, dayIdx, editingTask.branchId, editingTask.taskIdx, editingTask.value); setEditingTask(null); } }, [editingTask, updateTaskEdit, weekId, dayIdx]);
  const cancelEdit = useCallback(() => setEditingTask(null), []);

  const copyToClipboard = useCallback((text: string): boolean => {
    try { const t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0;"; document.body.appendChild(t); t.select(); const ok = document.execCommand("copy"); document.body.removeChild(t); return ok; } catch { return false; }
  }, []);

  const openKimi = useCallback((branchId: string, taskIdx: number, task: string) => {
    const saved = getKimiUrl(weekId, dayIdx, branchId, taskIdx);
    if (saved) { window.open(saved, "_blank"); }
    else { copyToClipboard("帮我详细讲解：" + task); window.open("https://www.kimi.com/?chat_enter_method=new_chat", "_blank"); setKimiDialog({ branchId, taskIdx, value: "" }); }
  }, [getKimiUrl, weekId, dayIdx, copyToClipboard]);

  const reloadKimi = useCallback((branchId: string, taskIdx: number, task: string) => {
    clearKimiUrl(weekId, dayIdx, branchId, taskIdx);
    copyToClipboard("帮我详细讲解：" + task);
    window.open("https://www.kimi.com/?chat_enter_method=new_chat", "_blank");
    setKimiDialog({ branchId, taskIdx, value: "" });
  }, [clearKimiUrl, weekId, dayIdx, copyToClipboard]);

  const saveKimiUrl = useCallback(() => {
    if (kimiDialog?.value.trim()) { setKimiUrl(weekId, dayIdx, kimiDialog.branchId, kimiDialog.taskIdx, kimiDialog.value.trim()); setKimiDialog(null); }
  }, [kimiDialog, setKimiUrl, weekId, dayIdx]);

  const dayProgress = getDayProgress(weekId, dayIdx);
  const dateStr = formatDate(planIndexToDate(parseInt(weekId.replace("W", "")) - 1, dayIdx));

  // Start add: show branch selector for branches not yet active today
  const startAdd = useCallback(() => { setBranchSelectMode("global"); setShowBranchSelect(true); }, []);
  const selectBranchForAdd = useCallback((branchId: string) => {
    activateBranch(weekId, dayIdx, branchId);
    setAddingTask({ branchId, value: "" });
    setShowBranchSelect(false);
  }, [activateBranch, weekId, dayIdx]);

  const saveAdd = useCallback(() => {
    if (addingTask?.value.trim()) { addTask(weekId, dayIdx, addingTask.branchId, addingTask.value.trim()); setAddingTask(null); }
  }, [addingTask, addTask, weekId, dayIdx]);
  const cancelAdd = useCallback(() => setAddingTask(null), []);

  return (
    <div>
      {/* Day header */}
      <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 px-1">
        <div className={`w-9 h-9 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center text-base md:text-lg font-semibold ${dayProgress === 100 ? "bg-emerald-50 text-emerald-600" : dayProgress > 0 ? "bg-stone-100 text-stone-600" : "bg-stone-50 text-stone-400"}`}>
          {dayProgress === 100 ? <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" /> : DAYS[dayIdx].charAt(0)}
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-stone-800">{DAYS[dayIdx]}</h3>
          <p className="text-xs md:text-sm text-stone-400">{dateStr} · 第 {dayIdx + 1} 天</p>
        </div>
        <MiniBar value={dayProgress} />
        <span className={`text-xs md:text-sm font-medium tabular-nums min-w-[36px] md:min-w-[40px] text-right ${dayProgress === 100 ? "text-emerald-500" : "text-stone-400"}`}>{dayProgress}%</span>
        {dayProgress === 100 && <Trophy className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />}
      </div>

      {/* Branch cards */}
      <div className="space-y-3">
        {allBranchIds.filter(b => {
          const fb = FIXED_BRANCHES.find(f => f.id === b);
          return fb || isBranchActive(weekId, dayIdx, b);
        }).map(branchId => {
          const tasks = getTasks(weekId, dayIdx, branchId);
          const isOpen = expanded[branchId] ?? true;
          const bProg = getBranchProgress(weekId, dayIdx, branchId);
          const bDone = tasks.filter((_, i) => isTaskCompleted(weekId, dayIdx, branchId, i)).length;
          const fb = FIXED_BRANCHES.find(f => f.id === branchId);
          const cb = tasksApi.customBranches.find(c => c.id === branchId);
          const ci = fb?.colorIndex ?? cb?.colorIndex ?? 0;
          const c = BRANCH_COLORS[ci % BRANCH_COLORS.length];
          const name = fb?.name ?? cb?.name ?? branchId;
          const icon = fb ? FIXED_ICONS[fb.id] : <Star className="w-4 h-4" />;

          return (
            <div key={branchId} className="rounded-xl md:rounded-2xl border border-stone-100 overflow-hidden bg-white shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              <div className={`flex items-center gap-0 border-l-[3px] ${c.borderL} ${c.bg} hover:brightness-[0.97] transition-all group/header`}>
                <button onClick={() => toggleBranch(branchId)} className="flex-1 flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2.5 md:py-3 text-left">
                  <span style={{ color: c.accent }}>{icon}</span>
                  <span className="text-xs md:text-sm font-semibold tracking-wide" style={{ color: c.accent }}>{name}</span>
                  <MiniBar value={bProg} color={c.accent + "50"} />
                  <span className="text-[10px] md:text-xs text-stone-400 tabular-nums">{bDone}/{tasks.length}</span>
                  {bProg === 100 && <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500" />}
                  {isOpen ? <ChevronUp className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-300" /> : <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-300" />}
                </button>
                {/* Delete branch button (custom only) */}
                {cb && (
                  <button
                    onClick={(e) => { e.stopPropagation(); deactivateBranch(weekId, dayIdx, branchId); }}
                    className="shrink-0 px-2 md:px-3 py-2.5 md:py-3 text-stone-300 hover:text-red-500 transition-all cursor-pointer"
                    title="从当天移除该分支"
                  >
                    <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                )}
              </div>

              {isOpen && (
                <div className="px-2.5 md:px-4 py-2 md:py-3 space-y-0.5 md:space-y-1">
                  {tasks.map((task, taskIdx) => {
                    const done = isTaskCompleted(weekId, dayIdx, branchId, taskIdx);
                    const editing = editingTask?.branchId === branchId && editingTask?.taskIdx === taskIdx;
                    return (
                      <div key={taskIdx} className={`group flex items-start gap-2 md:gap-3 rounded-lg md:rounded-xl px-2.5 md:px-3 py-2 md:py-2.5 transition-all bg-[#fefcf6] ${done ? "" : "hover:bg-[#fdf9ed]"}`}>
                        <RoundCheck checked={done} onClick={() => toggleTask(weekId, dayIdx, branchId, taskIdx)} />
                        <div className="flex-1 min-w-0">
                          {editing ? (
                            <div className="space-y-2">
                              <textarea value={editingTask.value} onChange={e => setEditingTask({ ...editingTask, value: e.target.value })} className="w-full bg-[#fdf9ed] border border-stone-200 rounded-xl p-3 text-sm md:text-base text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none min-h-[60px] leading-relaxed" autoFocus />
                              <div className="flex gap-1.5 md:gap-2">
                                <Button size="sm" onClick={saveEdit} className="bg-stone-800 hover:bg-stone-700 text-white h-7 md:h-8 text-xs md:text-sm rounded-lg"><Save className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />保存</Button>
                                <Button size="sm" variant="ghost" onClick={cancelEdit} className="text-stone-400 hover:text-stone-600 h-7 md:h-8 text-xs md:text-sm rounded-lg"><X className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />取消</Button>
                                <Button size="sm" variant="ghost" onClick={() => { deleteTask(weekId, dayIdx, branchId, taskIdx); setEditingTask(null); }} className="text-red-300 hover:text-red-600 hover:bg-red-50 h-7 md:h-8 text-xs md:text-sm rounded-lg"><Trash2 className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />删除</Button>
                              </div>
                            </div>
                          ) : (
                            <button onClick={() => openKimi(branchId, taskIdx, task)} className={`block text-left text-sm md:text-base leading-relaxed cursor-pointer hover:underline hover:decoration-stone-300 hover:underline-offset-2 transition-all ${done ? "line-through text-stone-500" : "text-stone-600 hover:text-stone-800"}`} title={getKimiUrl(weekId, dayIdx, branchId, taskIdx) ? "跳转到 Kimi 会话" : "打开 Kimi 新会话"}>
                              {task}
                            </button>
                          )}
                        </div>
                        {!editing && (
                          <div className="flex items-center gap-0.5">
                            <button onClick={() => openKimi(branchId, taskIdx, task)} className={`shrink-0 p-1.5 rounded-lg transition-all cursor-pointer ${getKimiUrl(weekId, dayIdx, branchId, taskIdx) ? "text-sky-500 hover:text-sky-700 hover:bg-sky-50" : "text-stone-300 hover:text-sky-600 hover:bg-sky-50"}`} title={getKimiUrl(weekId, dayIdx, branchId, taskIdx) ? "跳转到 Kimi 会话" : "在 Kimi 中学习"}><Brain className="w-3 h-3 md:w-3.5 md:h-3.5" /></button>
                            <button onClick={() => reloadKimi(branchId, taskIdx, task)} className="shrink-0 p-1.5 rounded-lg text-stone-300 hover:text-amber-600 hover:bg-amber-50 transition-all cursor-pointer" title="重新创建 Kimi 会话"><RefreshCw className="w-3 h-3 md:w-3.5 md:h-3.5" /></button>
                            <button onClick={() => startEdit(branchId, taskIdx, task)} className="shrink-0 p-1.5 rounded-lg text-stone-400 hover:text-stone-500 hover:bg-stone-100 transition-all cursor-pointer" title="编辑"><Pencil className="w-3 h-3 md:w-3.5 md:h-3.5" /></button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {addingTask?.branchId === branchId ? (
                    <div className="rounded-xl px-2.5 md:px-3 py-3 space-y-2 mt-1 bg-[#fefcf6]">
                      <textarea value={addingTask.value} onChange={e => setAddingTask({ ...addingTask, value: e.target.value })} placeholder="输入新待办事项..." className="w-full bg-[#fdf9ed] border border-stone-200 rounded-xl p-3 text-sm md:text-base text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none min-h-[60px] leading-relaxed" autoFocus />
                      <div className="flex gap-1.5 md:gap-2">
                        <Button size="sm" onClick={saveAdd} className="bg-stone-800 hover:bg-stone-700 text-white h-7 md:h-8 text-xs md:text-sm rounded-lg"><Plus className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />添加</Button>
                        <Button size="sm" variant="ghost" onClick={cancelAdd} className="text-stone-400 hover:text-stone-600 h-7 md:h-8 text-xs md:text-sm rounded-lg"><X className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 md:mr-1.5" />取消</Button>
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => selectBranchForAdd(branchId)} className="w-full flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-2 md:py-2.5 rounded-lg md:rounded-xl text-stone-300 hover:text-stone-500 hover:bg-[#fdf9ed] transition-all cursor-pointer text-xs md:text-sm bg-[#fefcf6] mt-1"><Plus className="w-3.5 h-3.5 md:w-4 md:h-4" /><span>添加待办</span></button>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Global add button if no branch selected */}
        <button onClick={startAdd} className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-dashed border-stone-200 text-stone-400 hover:text-stone-600 hover:border-stone-300 hover:bg-white transition-all cursor-pointer text-sm"><Plus className="w-4 h-4" /><span>添加分支</span></button>
      </div>

      {/* Branch Select Dialog */}
      {showBranchSelect && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setShowBranchSelect(false)}>
          <div className="bg-white rounded-2xl border border-stone-100 shadow-2xl p-6 w-[90vw] max-w-sm" onClick={e => e.stopPropagation()}>
            <h4 className="text-base font-semibold text-stone-800 mb-4">选择分支</h4>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
              {(branchSelectMode === "global"
                ? allBranchIds.filter(b => getTasks(weekId, dayIdx, b).length === 0)
                : allBranchIds
              ).map(branchId => {
                const fb = FIXED_BRANCHES.find(f => f.id === branchId);
                const cb = tasksApi.customBranches.find(c => c.id === branchId);
                const ci = fb?.colorIndex ?? cb?.colorIndex ?? 0;
                const name = fb?.name ?? cb?.name ?? branchId;
                return (
                  <button key={branchId} onClick={() => selectBranchForAdd(branchId)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-l-[3px] ${BRANCH_COLORS[ci % 10].borderL} ${BRANCH_COLORS[ci % 10].bg} hover:brightness-[0.97] transition-all text-left`}>
                    <BranchDot colorIndex={ci} size={10} />
                    <span className="text-sm font-medium" style={{ color: BRANCH_COLORS[ci % 10].accent }}>{name}</span>
                  </button>
                );
              })}
            </div>
            <Button size="sm" variant="ghost" onClick={() => setShowBranchSelect(false)} className="mt-4 text-stone-400 hover:text-stone-600 rounded-lg w-full">取消</Button>
          </div>
        </div>
      )}

      {/* Kimi URL dialog */}
      {kimiDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setKimiDialog(null)}>
          <div className="bg-white rounded-2xl border border-stone-100 shadow-2xl p-6 w-[90vw] max-w-md" onClick={e => e.stopPropagation()}>
            <h4 className="text-base font-semibold text-stone-800 mb-2">保存 Kimi 会话</h4>
            <p className="text-sm text-stone-500 mb-4">请将 Kimi 会话的 URL 粘贴到下方，后续点击该任务会直接跳转到此会话。</p>
            <input type="text" value={kimiDialog.value} onChange={e => setKimiDialog({ ...kimiDialog, value: e.target.value })} placeholder="https://www.kimi.com/chat/..." className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-200 mb-4" autoFocus />
            <div className="flex gap-2 justify-end">
              <Button size="sm" variant="ghost" onClick={() => setKimiDialog(null)} className="text-stone-400 hover:text-stone-600 rounded-lg text-sm">稍后再说</Button>
              <Button size="sm" onClick={saveKimiUrl} className="bg-stone-800 hover:bg-stone-700 text-white rounded-lg text-sm"><Save className="w-3.5 h-3.5 mr-1.5" />保存</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════  App  ═══════════════ */

export default function App() {
  const [currentWeekIdx, setCurrentWeekIdx] = useState(0);
  const [currentDayIdx, setCurrentDayIdx] = useState(0);
  const [view, setView] = useState<"day" | "calendar">("day");
  const [showStats, setShowStats] = useState(false);
  const [showBranchMgr, setShowBranchMgr] = useState(false);
  const [showSync, setShowSync] = useState(false);

  const api = usePlanApi(WEEKS_DATA);
  const { weeks, getWeekProgress, getTotalProgress, resetAll, customBranches, addCustomBranch, renameCustomBranch, deleteCustomBranch, syncToken, lastSyncTime, registerDevice, syncAll } = api;

  const currentWeek = weeks[currentWeekIdx] ?? WEEKS_DATA[currentWeekIdx];
  const weekProgress = getWeekProgress(currentWeek.week);
  const totalProgress = getTotalProgress();

  const prevDay = useCallback(() => {
    setCurrentDayIdx(p => { if (p > 0) return p - 1; if (currentWeekIdx > 0) { setCurrentWeekIdx(w => w - 1); return 6; } return p; });
  }, [currentWeekIdx]);
  const nextDay = useCallback(() => {
    setCurrentDayIdx(p => { if (p < 6) return p + 1; if (currentWeekIdx < WEEKS_DATA.length - 1) { setCurrentWeekIdx(w => w + 1); return 0; } return p; });
  }, [currentWeekIdx]);
  const goToWeek = useCallback((idx: number) => { setCurrentWeekIdx(idx); setCurrentDayIdx(0); }, []);
  const handleSelectDate = useCallback((weekIdx: number, dayIdx: number) => { setCurrentWeekIdx(weekIdx); setCurrentDayIdx(dayIdx); setView("day"); }, []);

  return (
    <div className="min-h-screen bg-[#fafaf8] text-stone-700">
      <header className="sticky top-0 z-50 bg-[#fafaf8]/85 backdrop-blur-xl border-b border-stone-200/60">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-2.5 md:py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LayoutList className="w-[18px] h-[18px] md:w-5 md:h-5 text-stone-800" strokeWidth={1.8} />
            <h1 className="text-base md:text-lg font-semibold text-stone-800 tracking-tight">学习计划</h1>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex items-center gap-0.5 md:gap-1 bg-white rounded-lg md:rounded-xl border border-stone-200/80 p-0.5 shadow-sm">
              <button onClick={() => setView("day")} className={`px-2.5 md:px-3 py-1.5 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all ${view === "day" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}>列表</button>
              <button onClick={() => setView("calendar")} className={`px-2.5 md:px-3 py-1.5 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all ${view === "calendar" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}>日历</button>
            </div>
            <button onClick={() => setShowBranchMgr(true)} className="flex items-center gap-1 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl bg-white border border-stone-200/80 text-stone-500 hover:text-stone-700 hover:border-stone-300 transition-all shadow-sm text-xs md:text-sm font-medium"><Tag className="w-3.5 h-3.5" /><span className="hidden md:inline">分支</span></button>
            <button onClick={() => setShowStats(true)} className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl bg-white border border-stone-200/80 shadow-sm transition-all">
              <BarChart3 className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
              <span className="hidden sm:inline text-xs font-medium text-stone-500 tabular-nums">{totalProgress}%</span>
            </button>
            <button onClick={() => setShowSync(true)} className="relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl bg-white border border-stone-200/80 shadow-sm transition-all" title="云同步">
              <Cloud className={`w-3.5 h-3.5 md:w-4 md:h-4 ${syncToken ? "text-emerald-500" : "text-stone-400"}`} />
              {syncToken && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400" />}
            </button>
            <button onClick={resetAll} className="p-1.5 md:p-2 rounded-lg md:rounded-xl text-stone-300 hover:text-red-400 hover:bg-red-50/50 transition-all" title="重置"><RotateCcw className="w-3.5 h-3.5 md:w-4 md:h-4" /></button>
          </div>
        </div>
      </header>

      <div className={`mx-auto px-3 md:px-8 py-4 md:py-8 flex gap-8 ${view === "calendar" ? "max-w-4xl" : "max-w-6xl"}`}>
        {view === "day" && (
          <aside className="hidden md:block w-52 shrink-0">
            <ScrollArea className="h-[calc(100vh-96px)]">
              <div className="space-y-[2px] pr-1">
                {WEEKS_DATA.map((week, idx) => {
                  const p = getWeekProgress(week.week);
                  const active = idx === currentWeekIdx;
                  const startD = planIndexToDate(idx, 0);
                  const endD = planIndexToDate(idx, 6);
                  return (
                    <button key={week.week} onClick={() => { goToWeek(idx); setView("day"); }} className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-150 ${active ? "bg-stone-800 text-white shadow-sm" : "hover:bg-white text-stone-500"}`}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${STAGE_COLORS[week.stage]}`} />
                          <span className={`text-sm font-medium shrink-0 ${active ? "text-white" : "text-stone-700"}`}>{week.week}</span>
                        </div>
                        <span className="text-xs shrink-0 ml-2 text-stone-400">{formatDate(startD)}-{formatDate(endD)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs ${active ? "text-stone-500" : "text-stone-400"}`}>{STAGE_NAMES[week.stage]}</span>
                        <span className={`text-xs font-medium tabular-nums ${p === 100 ? "text-emerald-400" : active ? "text-stone-300" : "text-stone-400"}`}>{p}%</span>
                      </div>
                      {p > 0 && <div className="mt-1.5"><MiniBar value={p} color={active ? "#a8a29e" : "#d6d3d1"} /></div>}
                    </button>
                  );
                })}
              </div>
            </ScrollArea>
          </aside>
        )}

        <main className="flex-1 min-w-0 w-full">
          {view === "calendar" ? (
            <CalendarView onSelectDate={handleSelectDate} api={api} />
          ) : (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentWeekIdx(p => Math.max(0, p - 1))} disabled={currentWeekIdx === 0} className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-lg md:rounded-xl border border-stone-200 bg-white hover:border-stone-300 transition-all disabled:opacity-25 shadow-sm">
                      <ChevronLeft className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
                    </button>
                    <h2 className="text-base md:text-xl font-semibold text-stone-800 tracking-tight flex items-center gap-2 md:gap-3 ml-1">
                      {currentWeek.week}
                      <span className="text-xs md:text-sm font-normal text-stone-300">{formatDate(planIndexToDate(currentWeekIdx, 0))}-{formatDate(planIndexToDate(currentWeekIdx, 6))}</span>
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium border tracking-wide" style={{ borderColor: currentWeek.stage === 1 ? "#a7f3d0" : currentWeek.stage === 2 ? "#bae6fd" : currentWeek.stage === 3 ? "#fde68a" : "#ddd6fe", color: currentWeek.stage === 1 ? "#059669" : currentWeek.stage === 2 ? "#0369a1" : currentWeek.stage === 3 ? "#b45309" : "#6d28d9", backgroundColor: currentWeek.stage === 1 ? "#ecfdf5" : currentWeek.stage === 2 ? "#f0f9ff" : currentWeek.stage === 3 ? "#fffbeb" : "#f5f3ff" }}>{STAGE_NAMES[currentWeek.stage]}</span>
                    </h2>
                    <button onClick={() => setCurrentWeekIdx(p => Math.min(WEEKS_DATA.length - 1, p + 1))} disabled={currentWeekIdx === WEEKS_DATA.length - 1} className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-lg md:rounded-xl border border-stone-200 bg-white hover:border-stone-300 transition-all disabled:opacity-25 shadow-sm">
                      <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-stone-200/80 shadow-sm">
                      <Calendar className="w-4 h-4 text-stone-300" />
                      <MiniBar value={weekProgress} />
                      <span className="text-xs font-medium text-stone-400 tabular-nums">{weekProgress}%</span>
                    </div>
                    {weekProgress === 100 && <Trophy className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />}
                  </div>
                </div>
                <Separator className="bg-stone-100" />
              </div>

              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <button onClick={prevDay} disabled={currentWeekIdx === 0 && currentDayIdx === 0} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg md:rounded-xl border border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm">
                  <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-stone-500" />
                </button>
                <div className="flex-1 flex items-center gap-0.5 md:gap-1 bg-white rounded-lg md:rounded-xl border border-stone-100 p-0.5 md:p-1 shadow-sm">
                  {DAYS.map((day, idx) => {
                    const isActive = idx === currentDayIdx;
                    return <button key={idx} onClick={() => setCurrentDayIdx(idx)} className={`flex-1 py-1.5 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all ${isActive ? "bg-stone-800 text-white shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}>{day}</button>;
                  })}
                </div>
                <button onClick={nextDay} disabled={currentWeekIdx === WEEKS_DATA.length - 1 && currentDayIdx === 6} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg md:rounded-xl border border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm">
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-stone-500" />
                </button>
              </div>

              <DayView weekId={currentWeek.week} dayIdx={currentDayIdx} tasksApi={api} />
            </>
          )}
        </main>
      </div>

      {/* Stats Dialog */}
      <Dialog open={showStats} onOpenChange={setShowStats}>
        <DialogContent className="bg-white border border-stone-100 max-w-md rounded-2xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-stone-800 text-base font-semibold">
              <BarChart3 className="w-4 h-4 text-stone-400" />
              学习进度
            </DialogTitle>
            <DialogDescription className="text-stone-400 text-xs">26周 · {5 + customBranches.length}方向 · 子任务级追踪</DialogDescription>
          </DialogHeader>
          <div className="space-y-5 mt-2">
            <div className="text-center p-5 rounded-2xl bg-stone-50">
              <div className="text-3xl font-semibold text-stone-800 tabular-nums mb-0.5">{totalProgress}%</div>
              <div className="text-xs text-stone-400">总体完成度</div>
            </div>
            {[1, 2, 3, 4].map(stage => {
              const sw = WEEKS_DATA.filter(w => w.stage === stage);
              const sc = sw.reduce((a, w) => a + getWeekProgress(w.week), 0);
              const avg = sw.length ? Math.round(sc / sw.length) : 0;
              return <div key={stage}><div className="flex items-center justify-between mb-1"><span className="text-sm text-stone-600">{STAGE_NAMES[stage]}</span><span className="text-xs text-stone-400 tabular-nums">{avg}%</span></div><MiniBar value={avg} /></div>;
            })}
            <Separator className="bg-stone-100" />
            <div>
              <h4 className="text-sm font-semibold text-stone-700 mb-3">各方向进度</h4>
              <div className="space-y-2.5">
                {FIXED_BRANCHES.map(fb => {
                  let tot = 0, comp = 0;
                  weeks.forEach(week => { week.days.forEach((_, dIdx) => { const t = api.getTasks(week.week, dIdx, fb.id); tot += t.length; t.forEach((_, i) => { if (api.isTaskCompleted(week.week, dIdx, fb.id, i)) comp++; }); }); });
                  const pct = tot ? Math.round((comp / tot) * 100) : 0;
                  return <div key={fb.id} className="flex items-center gap-3"><span className="text-xs w-24 text-stone-500">{fb.name}</span><div className="flex-1 h-[3px] bg-stone-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: BRANCH_COLORS[fb.colorIndex].accent + "70" }} /></div><span className="text-xs w-8 text-right text-stone-400 tabular-nums">{pct}%</span></div>;
                })}
                {customBranches.map(cb => {
                  let tot = 0, comp = 0;
                  weeks.forEach(week => { week.days.forEach((_, dIdx) => { const t = api.getTasks(week.week, dIdx, cb.id); tot += t.length; t.forEach((_, i) => { if (api.isTaskCompleted(week.week, dIdx, cb.id, i)) comp++; }); }); });
                  const pct = tot ? Math.round((comp / tot) * 100) : 0;
                  return <div key={cb.id} className="flex items-center gap-3"><span className="text-xs w-24 text-stone-500">{cb.name}</span><div className="flex-1 h-[3px] bg-stone-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: BRANCH_COLORS[cb.colorIndex % 10].accent + "70" }} /></div><span className="text-xs w-8 text-right text-stone-400 tabular-nums">{pct}%</span></div>;
                })}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Branch Manager */}
      <BranchManager open={showBranchMgr} onClose={() => setShowBranchMgr(false)} customBranches={customBranches} onAdd={addCustomBranch} onRename={renameCustomBranch} onDelete={deleteCustomBranch} />

      {/* Cloud Sync */}
      <SyncDialog
        open={showSync}
        onClose={() => setShowSync(false)}
        syncToken={syncToken}
        onRegister={async () => { await registerDevice(); }}
        onSync={async () => await syncAll()}
        lastSyncTime={lastSyncTime}
      />
    </div>
  );
}
