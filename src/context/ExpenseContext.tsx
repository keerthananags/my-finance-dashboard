import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Expense, ExpenseInput } from "../types/expense";
import { KEYS, read, write } from "../utils/storage";
import { todayISO } from "../utils/formatCurrency";

interface Ctx {
  expenses: Expense[];
  hasDemo: boolean;
  addExpense: (i: ExpenseInput) => void;
  updateExpense: (id: string, i: ExpenseInput) => void;
  deleteExpense: (id: string) => void;
  clearExpenses: () => void;
  loadDemo: () => void;
  removeDemo: () => void;
  // shared modal state (rendered once in Layout)
  formOpen: boolean;
  editing: Expense | null;
  deleting: Expense | null;
  openAdd: () => void;
  openEdit: (e: Expense) => void;
  closeForm: () => void;
  askDelete: (e: Expense) => void;
  cancelDelete: () => void;
}
const ExpenseCtx = createContext<Ctx | null>(null);

function loadExpenses(): Expense[] {
  const data = read<unknown>(KEYS.expenses, []);
  return Array.isArray(data) ? (data as Expense[]).filter((e) => e && typeof e.id === "string" && typeof e.amount === "number") : [];
}

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState<Expense | null>(null);

  useEffect(() => { write(KEYS.expenses, expenses); }, [expenses]);

  const addExpense = useCallback((i: ExpenseInput) => {
    const e: Expense = { ...i, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    setExpenses((p) => [e, ...p]);
    toast.success("Expense added successfully");
  }, []);
  const updateExpense = useCallback((id: string, i: ExpenseInput) => {
    setExpenses((p) => p.map((e) => (e.id === id ? { ...e, ...i, updatedAt: new Date().toISOString() } : e)));
    toast.success("Expense updated successfully");
  }, []);
  const deleteExpense = useCallback((id: string) => {
    setExpenses((p) => p.filter((e) => e.id !== id));
    toast.success("Expense deleted successfully");
  }, []);
  const clearExpenses = useCallback(() => { setExpenses([]); toast.success("All expense records cleared"); }, []);

  const loadDemo = useCallback(() => {
    const t = new Date(`${todayISO()}T00:00:00+05:30`).getTime();
    const day = (back: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(t - back * 864e5));
    const rows: [string, number, Expense["category"], number][] = [
      ["Sample – Groceries", 1850, "Food", 1], ["Sample – Metro card top-up", 500, "Travel", 3],
      ["Sample – Electricity bill", 2340.5, "Bills", 6], ["Sample – Movie night", 780, "Entertainment", 8],
      ["Sample – Kurta", 1999, "Shopping", 11], ["Sample – Stationery", 320, "Others", 14],
    ];
    const demo: Expense[] = rows.map(([description, amount, category, back], i) => ({
      id: `demo-${i}-${Date.now()}`, description, amount, category, date: day(back), createdAt: new Date().toISOString(),
    }));
    setExpenses((p) => [...demo, ...p.filter((e) => !e.id.startsWith("demo-"))]);
    toast.info("Demo preview loaded – remove it any time from Settings");
  }, []);
  const removeDemo = useCallback(() => { setExpenses((p) => p.filter((e) => !e.id.startsWith("demo-"))); toast.success("Demo data removed"); }, []);

  const value = useMemo<Ctx>(() => ({
    expenses, hasDemo: expenses.some((e) => e.id.startsWith("demo-")),
    addExpense, updateExpense, deleteExpense, clearExpenses, loadDemo, removeDemo,
    formOpen, editing, deleting,
    openAdd: () => { setEditing(null); setFormOpen(true); },
    openEdit: (e) => { setEditing(e); setFormOpen(true); },
    closeForm: () => { setFormOpen(false); setEditing(null); },
    askDelete: setDeleting, cancelDelete: () => setDeleting(null),
  }), [expenses, formOpen, editing, deleting, addExpense, updateExpense, deleteExpense, clearExpenses, loadDemo, removeDemo]);

  return <ExpenseCtx.Provider value={value}>{children}</ExpenseCtx.Provider>;
}
export function useExpenses(): Ctx {
  const c = useContext(ExpenseCtx);
  if (!c) throw new Error("useExpenses must be used inside ExpenseProvider");
  return c;
}
