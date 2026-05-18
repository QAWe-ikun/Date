import { useState, useEffect, useCallback, useRef } from "react";
import type { CompletionState, EditState, WeekPlan } from "@/types/plan";
import type { CustomBranch, BranchId } from "@/types/colors";
import { FIXED_BRANCH_IDS } from "@/types/colors";

// ─── Storage keys (shared by API and localStorage modes) ───
const SK = {
  comp: "study-plan-completions-v2",
  edits: "study-plan-edits-v2",
  tasks: "study-plan-custom-tasks-v2",
  kimi: "study-plan-kimi-urls-v2",
  branches: "study-plan-custom-branches-v2",
  active: "study-plan-active-branches-v2",
  syncToken: "study-plan-sync-token",
  lastSyncTime: "study-plan-last-sync-time",
};

function loadJson<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); if (raw) return JSON.parse(raw); } catch { /* ignore */ }
  return fallback;
}
function saveJson(key: string, data: unknown) { localStorage.setItem(key, JSON.stringify(data)); }

function makeKey(weekId: string, dayIndex: number, branchId: string, taskIndex: number): string {
  return `${weekId}-${dayIndex}-${branchId}-${taskIndex}`;
}
function nextId(existing: CustomBranch[]): string {
  let i = 0; while (existing.some(c => c.id === `custom-${i}`)) i++;
  return `custom-${i}`;
}

// ─── API helpers ───
const API_BASE = "http://localhost:3001/api";
let apiAvailable: boolean | null = null;

function getAuthHeaders(): Record<string, string> | undefined {
  const token = localStorage.getItem(SK.syncToken);
  return token ? { Authorization: `Bearer ${token}` } : undefined;
}

async function apiGet(path: string): Promise<unknown> {
  const headers = getAuthHeaders();
  const res = await fetch(`${API_BASE}${path}`, { signal: AbortSignal.timeout(3000), headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
async function apiPost(path: string, body: unknown): Promise<void> {
  const headers = { "Content-Type": "application/json", ...getAuthHeaders() };
  await fetch(`${API_BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
}
async function apiDel(path: string, body?: unknown): Promise<void> {
  const headers = { "Content-Type": "application/json", ...getAuthHeaders() };
  await fetch(`${API_BASE}${path}`, { method: "DELETE", headers, body: body ? JSON.stringify(body) : undefined });
}

// ─── Hook ───
export function usePlanApi(weeksData: WeekPlan[]) {
  const [weeks] = useState<WeekPlan[]>(weeksData);
  const [completion, setCompletion] = useState<CompletionState>({});
  const [edits, setEdits] = useState<EditState>({});
  const [customTasks, setCustomTasks] = useState<Record<string, Record<number, Record<string, string[]>>>>({});
  const [kimiUrls, setKimiUrls] = useState<Record<string, string>>({});
  const [customBranches, setCustomBranches] = useState<CustomBranch[]>([]);
  const [activeBranches, setActiveBranches] = useState<Record<string, Record<number, string[]>>>({});
  const [loaded, setLoaded] = useState(false);
  const loadedRef = useRef(false);

  // Load from API (preferred) or localStorage (fallback)
  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const loadFromLocal = () => {
      setCompletion(loadJson(SK.comp, {}));
      setEdits(loadJson(SK.edits, {}));
      setCustomTasks(loadJson(SK.tasks, {}));
      setKimiUrls(loadJson(SK.kimi, {}));
      setCustomBranches(loadJson(SK.branches, []));
      setActiveBranches(loadJson(SK.active, {}));
      apiAvailable = false;
      setLoaded(true);
    };

    Promise.all([
      apiGet("/completions"),
      apiGet("/edits"),
      apiGet("/custom-tasks"),
      apiGet("/kimi-urls"),
      apiGet("/custom-branches"),
      apiGet("/active-branches"),
    ]).then(([comp, ed, ct, ku, cb, ab]) => {
      setCompletion((comp || {}) as CompletionState);
      setEdits((ed || {}) as EditState);
      setCustomTasks((ct || {}) as Record<string, Record<number, Record<string, string[]>>>);
      setKimiUrls((ku || {}) as Record<string, string>);
      setCustomBranches(((cb || []) as { id: string; name: string; colorIndex: number }[]).map(c => ({ id: c.id, name: c.name, colorIndex: c.colorIndex })));
      setActiveBranches((ab || {}) as Record<string, Record<number, string[]>>);
      apiAvailable = true;
      // Also sync to localStorage as backup
      saveJson(SK.comp, comp || {});
      saveJson(SK.edits, ed || {});
      saveJson(SK.tasks, ct || {});
      saveJson(SK.kimi, ku || {});
      saveJson(SK.branches, cb || []);
      saveJson(SK.active, ab || {});
      setLoaded(true);
    }).catch(() => {
      // API unavailable → use localStorage
      loadFromLocal();
    });
  }, []);

  // Helper: sync to both API and localStorage
  const sync = useCallback((key: string, data: unknown, apiPath: string, apiBody?: unknown, method?: string) => {
    saveJson(key, data);
    if (apiAvailable) {
      if (method === "DELETE" && apiBody) apiDel(apiPath, apiBody).catch(() => {});
      else if (apiBody) apiPost(apiPath, apiBody).catch(() => {});
      else apiGet(apiPath).catch(() => {});
    }
  }, []);

  const getTasks = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId): string[] => {
      const b = branchId as string;
      const week = weeks.find((w) => w.week === weekId);
      const day = week?.days?.[dayIndex];
      const baseTasks = day ? (((day as unknown as Record<string, unknown>)[b] as string[]) ?? []) : [];
      const editedTasks = edits[weekId]?.[dayIndex]?.[b];
      const hasEdits = editedTasks && editedTasks.length === baseTasks.length;
      const sourceTasks = hasEdits ? editedTasks : baseTasks;
      const customs = customTasks[weekId]?.[dayIndex]?.[b] ?? [];
      return customs.length === 0 ? sourceTasks : [...sourceTasks, ...customs];
    },
    [edits, customTasks, weeks]
  );

  const toggleTask = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIndex: number) => {
      const b = branchId as string;
      setCompletion((prev) => {
        const weekData = { ...prev[weekId] };
        const dayData = { ...weekData[dayIndex] };
        const branchComp = [...(dayData[b] || [])];
        branchComp[taskIndex] = !branchComp[taskIndex];
        dayData[b] = branchComp;
        weekData[dayIndex] = dayData;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.comp, next, "/completions/toggle", { weekId, dayIndex, branch: b, taskIndex });
        return next;
      });
    },
    [sync]
  );

  const isTaskCompleted = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIndex: number): boolean => {
      return completion[weekId]?.[dayIndex]?.[branchId as string]?.[taskIndex] ?? false;
    },
    [completion]
  );

  const addTask = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, content: string) => {
      const b = branchId as string;
      setCustomTasks((prev) => {
        const weekData = { ...prev[weekId] };
        const dayData = { ...weekData[dayIndex] };
        const arr = [...(dayData[b] || [])];
        arr.push(content);
        dayData[b] = arr;
        weekData[dayIndex] = dayData;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.tasks, next, "/custom-tasks", { weekId, dayIndex, branch: b, content });
        return next;
      });
    },
    [sync]
  );

  const addCustomBranch = useCallback((name: string) => {
    if (FIXED_BRANCH_IDS.length + customBranches.length >= 10) return false;
    const nb: CustomBranch = { id: nextId(customBranches), name, colorIndex: (customBranches.length + 5) % 10 };
    setCustomBranches(prev => {
      const next = [...prev, nb];
      sync(SK.branches, next, "/custom-branches", nb);
      return next;
    });
    return true;
  }, [customBranches, sync]);

  const renameCustomBranch = useCallback((branchId: string, newName: string) => {
    setCustomBranches(prev => {
      const next = prev.map(c => c.id === branchId ? { ...c, name: newName } : c);
      sync(SK.branches, next, `/custom-branches/${branchId}`, { name: newName });
      return next;
    });
  }, [sync]);

  const deleteCustomBranch = useCallback((branchId: string) => {
    setCustomBranches(prev => {
      const next = prev.filter(c => c.id !== branchId);
      sync(SK.branches, next, `/custom-branches/${branchId}`, undefined, "DELETE");
      return next;
    });
  }, [sync]);

  const getKimiUrl = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIndex: number): string | null => {
      return kimiUrls[makeKey(weekId, dayIndex, branchId as string, taskIndex)] ?? null;
    },
    [kimiUrls]
  );

  const setKimiUrl = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIdx: number, url: string) => {
      const k = makeKey(weekId, dayIndex, branchId as string, taskIdx);
      setKimiUrls(prev => {
        const next = { ...prev, [k]: url };
        sync(SK.kimi, next, "/kimi-urls", { taskKey: k, url });
        return next;
      });
    },
    [sync]
  );

  const clearKimiUrl = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIdx: number) => {
      const k = makeKey(weekId, dayIndex, branchId as string, taskIdx);
      setKimiUrls(prev => { const n = { ...prev }; delete n[k]; sync(SK.kimi, n, `/kimi-urls/${k}`, undefined, "DELETE"); return n; });
    },
    [sync]
  );

  const isBranchActive = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId): boolean => {
      if (FIXED_BRANCH_IDS.includes(branchId as typeof FIXED_BRANCH_IDS[number])) return true;
      return activeBranches[weekId]?.[dayIndex]?.includes(branchId as string) ?? false;
    },
    [activeBranches]
  );

  const activateBranch = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId) => {
      const b = branchId as string;
      setActiveBranches(prev => {
        const weekData = { ...prev[weekId] };
        const dayList = [...(weekData[dayIndex] || [])];
        if (dayList.includes(b)) return prev;
        dayList.push(b);
        weekData[dayIndex] = dayList;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.active, next, "/active-branches", { weekId, dayIndex, branch: b });
        return next;
      });
    },
    [sync]
  );

  const deactivateBranch = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId) => {
      const b = branchId as string;
      setActiveBranches(prev => {
        const weekData = { ...prev[weekId] };
        const dayList = (weekData[dayIndex] || []).filter((x: string) => x !== b);
        weekData[dayIndex] = dayList;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.active, next, "/active-branches", { weekId, dayIndex, branch: b }, "DELETE");
        return next;
      });
    },
    [sync]
  );

  const getBranchProgress = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId): number => {
      const tasks = getTasks(weekId, dayIndex, branchId);
      if (tasks.length === 0) return 0;
      const done = tasks.filter((_, i) => isTaskCompleted(weekId, dayIndex, branchId, i)).length;
      return Math.round((done / tasks.length) * 100);
    },
    [getTasks, isTaskCompleted]
  );

  const getDayProgress = useCallback(
    (weekId: string, dayIndex: number): number => {
      const ids = [...FIXED_BRANCH_IDS, ...customBranches.map(c => c.id)];
      let total = 0, done = 0;
      ids.forEach(b => {
        const tasks = getTasks(weekId, dayIndex, b);
        total += tasks.length;
        tasks.forEach((_, i) => { if (isTaskCompleted(weekId, dayIndex, b, i)) done++; });
      });
      return total === 0 ? 0 : Math.round((done / total) * 100);
    },
    [getTasks, isTaskCompleted, customBranches]
  );

  const getWeekProgress = useCallback(
    (weekId: string): number => {
      const week = weeks.find((w) => w.week === weekId);
      if (!week) return 0;
      const ids = [...FIXED_BRANCH_IDS, ...customBranches.map(c => c.id)];
      let total = 0, done = 0;
      week.days.forEach((_, di) => {
        ids.forEach(b => {
          const tasks = getTasks(weekId, di, b);
          total += tasks.length;
          tasks.forEach((_, i) => { if (isTaskCompleted(weekId, di, b, i)) done++; });
        });
      });
      return total === 0 ? 0 : Math.round((done / total) * 100);
    },
    [weeks, getTasks, isTaskCompleted, customBranches]
  );

  const getTotalProgress = useCallback((): number => {
    let total = 0, done = 0;
    const ids = [...FIXED_BRANCH_IDS, ...customBranches.map(c => c.id)];
    weeks.forEach(week => {
      week.days.forEach((_, di) => {
        ids.forEach(b => {
          const tasks = getTasks(week.week, di, b);
          total += tasks.length;
          tasks.forEach((_, i) => { if (isTaskCompleted(week.week, di, b, i)) done++; });
        });
      });
    });
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }, [weeks, getTasks, isTaskCompleted, customBranches]);

  const updateTaskEdit = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIndex: number, value: string) => {
      const b = branchId as string;
      const current = [...(edits[weekId]?.[dayIndex]?.[b] || getTasks(weekId, dayIndex, branchId))];
      current[taskIndex] = value;
      setEdits(prev => {
        const weekData = { ...prev[weekId] };
        const dayData = { ...weekData[dayIndex] };
        dayData[b] = current;
        weekData[dayIndex] = dayData;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.edits, next, "/edits", { weekId, dayIndex, branch: b, data: current });
        return next;
      });
    },
    [edits, getTasks, sync]
  );

  const deleteTask = useCallback(
    (weekId: string, dayIndex: number, branchId: BranchId, taskIndex: number) => {
      const b = branchId as string;
      setCustomTasks(prev => {
        const weekData = { ...prev[weekId] };
        const dayData = { ...weekData[dayIndex] };
        const arr = [...(dayData[b] || [])];
        arr.splice(taskIndex, 1);
        dayData[b] = arr;
        weekData[dayIndex] = dayData;
        const next = { ...prev, [weekId]: weekData };
        sync(SK.tasks, next, "/custom-tasks", { weekId, dayIndex, branch: b, taskIndex }, "DELETE");
        return next;
      });
      setCompletion(prev => {
        const weekData = { ...prev[weekId] };
        const dayData = { ...weekData[dayIndex] };
        const arr = [...(dayData[b] || [])];
        arr.splice(taskIndex, 1);
        dayData[b] = arr;
        weekData[dayIndex] = dayData;
        return { ...prev, [weekId]: weekData };
      });
    },
    [sync]
  );

  const resetAll = useCallback(() => {
    post("/reset", {}).catch(() => {});
    localStorage.removeItem(SK.comp);
    localStorage.removeItem(SK.edits);
    localStorage.removeItem(SK.tasks);
    localStorage.removeItem(SK.kimi);
    localStorage.removeItem(SK.branches);
    localStorage.removeItem(SK.active);
    setCompletion({});
    setEdits({});
    setCustomTasks({});
    setKimiUrls({});
    setCustomBranches([]);
    setActiveBranches({});
  }, []);

  // ─── Cloud sync ───
  const [syncToken, setSyncToken] = useState<string | null>(() => localStorage.getItem(SK.syncToken));
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(() => localStorage.getItem(SK.lastSyncTime));

  const registerDevice = useCallback(async (): Promise<{ token: string; error?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/sync/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
      if (!res.ok) return { token: "", error: await res.text() };
      const data = await res.json();
      localStorage.setItem(SK.syncToken, data.token);
      setSyncToken(data.token);
      return { token: data.token };
    } catch (e: unknown) {
      return { token: "", error: e instanceof Error ? e.message : "注册失败" };
    }
  }, []);

  const syncAll = useCallback(async (): Promise<{ success: boolean; error?: string }> => {
    const token = localStorage.getItem(SK.syncToken);
    if (!token) return { success: false, error: "未注册设备" };
    try {
      // Pull from server
      const pullRes = await fetch(`${API_BASE}/sync/pull`, { headers: getAuthHeaders() });
      if (!pullRes.ok) return { success: false, error: await pullRes.text() };
      const serverData = await pullRes.json();

      // Deep merge: server data wins for conflicts (server is canonical)
      const mergeArrays = (a: unknown[] | undefined, b: unknown[] | undefined) => {
        if (!a || a.length === 0) return b ?? [];
        if (!b || b.length === 0) return a;
        return b; // server wins
      };
      const mergeObjects = (a: Record<string, unknown> | undefined, b: Record<string, unknown> | undefined): Record<string, unknown> => {
        return { ...a, ...b };
      };

      if (serverData.completions) setCompletion(prev => ({ ...prev, ...(serverData.completions as CompletionState) }));
      if (serverData.edits) setEdits(prev => ({ ...prev, ...(serverData.edits as EditState) }));
      if (serverData.customTasks) setCustomTasks(prev => ({ ...prev, ...(serverData.customTasks as typeof customTasks) }));
      if (serverData.kimiUrls) setKimiUrls(prev => ({ ...prev, ...(serverData.kimiUrls as typeof kimiUrls) }));
      if (serverData.customBranches) setCustomBranches(prev => {
        const existingIds = new Set(prev.map(c => c.id));
        const merged = [...prev];
        for (const cb of (serverData.customBranches as CustomBranch[])) {
          if (!existingIds.has(cb.id)) merged.push(cb);
        }
        return merged;
      });
      if (serverData.activeBranches) setActiveBranches(prev => ({ ...prev, ...(serverData.activeBranches as typeof activeBranches) }));

      // Push merged local state back to server
      const snapshot = {
        completions: JSON.parse(localStorage.getItem(SK.comp) || "{}"),
        edits: JSON.parse(localStorage.getItem(SK.edits) || "{}"),
        customTasks: JSON.parse(localStorage.getItem(SK.tasks) || "{}"),
        kimiUrls: JSON.parse(localStorage.getItem(SK.kimi) || "{}"),
        customBranches: JSON.parse(localStorage.getItem(SK.branches) || "[]"),
        activeBranches: JSON.parse(localStorage.getItem(SK.active) || "{}"),
      };
      const pushRes = await fetch(`${API_BASE}/sync/push`, {
        method: "POST", headers: { "Content-Type": "application/json", ...getAuthHeaders() }, body: JSON.stringify(snapshot),
      });
      if (!pushRes.ok) return { success: false, error: await pushRes.text() };

      const now = new Date().toISOString();
      localStorage.setItem(SK.lastSyncTime, now);
      setLastSyncTime(now);
      return { success: true };
    } catch (e: unknown) {
      return { success: false, error: e instanceof Error ? e.message : "同步失败" };
    }
  }, []);

  return {
    weeks, completion, edits, loaded, customBranches,
    toggleTask, isTaskCompleted, getTasks, addTask,
    addCustomBranch, renameCustomBranch, deleteCustomBranch,
    getKimiUrl, setKimiUrl, clearKimiUrl,
    getBranchProgress, getDayProgress, getWeekProgress, getTotalProgress,
    updateTaskEdit, deleteTask, resetAll,
    isBranchActive, activateBranch, deactivateBranch,
    syncToken, lastSyncTime, registerDevice, syncAll,
  };
}

async function post(path: string, body: unknown) {
  await fetch(`http://localhost:3001/api${path}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}
