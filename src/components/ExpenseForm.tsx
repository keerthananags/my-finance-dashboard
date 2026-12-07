import { X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { usePop } from "../hooks/useReveal";
import { CATEGORIES, Expense, ExpenseCategory, ExpenseInput } from "../types/expense";
import { todayISO } from "../utils/formatCurrency";

interface Props { open: boolean; initial: Expense | null; onClose: () => void; onSubmit: (input: ExpenseInput, id?: string) => void; }
interface Errors { description?: string; amount?: string; category?: string; date?: string; }

/** One reusable form for both Add and Edit. */
export default function ExpenseForm({ open, initial, onClose, onSubmit }: Props) {
  const ref = usePop<HTMLFormElement>(open);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory | "">("");
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (!open) return;
    setDescription(initial?.description ?? "");
    setAmount(initial ? String(initial.amount) : "");
    setCategory(initial?.category ?? "");
    setDate(initial?.date ?? todayISO());
    setErrors({});
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = Number(amount);
    const next: Errors = {};
    if (!description.trim()) next.description = "Add a short description.";
    if (!amount || !Number.isFinite(n) || n <= 0) next.amount = "Enter an amount greater than 0.";
    if (!category) next.category = "Choose a category.";
    if (!date || Number.isNaN(new Date(date).getTime())) next.date = "Pick a valid date.";
    setErrors(next);
    if (Object.keys(next).length || !category) return;
    onSubmit({ description: description.trim(), amount: Math.round(n * 100) / 100, category, date }, initial?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose} role="presentation">
      <form ref={ref} onSubmit={submit} noValidate role="dialog" aria-modal="true" aria-labelledby="ef-title"
        className="glass max-h-[92vh] w-full overflow-y-auto !rounded-b-none p-5 !bg-white/90 dark:!bg-slate-900/90 sm:max-w-lg sm:!rounded-2xl sm:p-7" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 id="ef-title" className="text-xl font-bold text-slate-900 dark:text-white">{initial ? "Edit expense" : "Add new expense"}</h2>
          <button type="button" className="icon-btn !h-9 !w-9" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="ef-desc">Description</label>
            <input id="ef-desc" className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Lunch with friends" autoFocus />
            {errors.description && <p className="err">{errors.description}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="ef-amt">Amount (₹)</label>
              <input id="ef-amt" className="input" type="number" inputMode="decimal" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
              {errors.amount && <p className="err">{errors.amount}</p>}
            </div>
            <div>
              <label className="label" htmlFor="ef-date">Date</label>
              <input id="ef-date" className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              {errors.date && <p className="err">{errors.date}</p>}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="ef-cat">Category</label>
            <select id="ef-cat" className="input" value={category} onChange={(e) => setCategory(e.target.value as ExpenseCategory)}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="err">{errors.category}</p>}
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">{initial ? "Save changes" : "Add expense"}</button>
        </div>
      </form>
    </div>
  );
}
