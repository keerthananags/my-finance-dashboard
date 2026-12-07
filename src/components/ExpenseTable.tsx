import { Pencil, Receipt, Trash2 } from "lucide-react";
import { ReactNode } from "react";
import { Expense } from "../types/expense";
import { formatCurrency, formatDate } from "../utils/formatCurrency";
import CategoryBadge from "./CategoryBadge";
import EmptyState from "./EmptyState";

interface Props { expenses: Expense[]; onEdit: (e: Expense) => void; onDelete: (e: Expense) => void; emptyTitle?: string; emptyText?: string; emptyAction?: ReactNode; }
export default function ExpenseTable({ expenses, onEdit, onDelete, emptyTitle = "No expenses yet", emptyText = "Add your first expense to start tracking.", emptyAction }: Props) {
  if (!expenses.length) return <EmptyState icon={Receipt} title={emptyTitle} text={emptyText} action={emptyAction} />;
  return (
    <table className="w-full table-fixed text-left text-sm">
      <thead>
        <tr className="border-b border-slate-200/70 text-xs font-semibold text-slate-500 dark:border-white/10 dark:text-slate-400">
          <th className="px-4 py-3">Description</th>
          <th className="hidden w-40 px-4 py-3 md:table-cell">Category</th>
          <th className="hidden w-36 px-4 py-3 md:table-cell">Date</th>
          <th className="w-28 px-4 py-3 text-right sm:w-36">Amount</th>
          <th className="w-24 px-4 py-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id} className="border-b border-slate-200/50 transition hover:bg-indigo-500/5 dark:border-white/5">
            <td className="px-4 py-3.5">
              <p className="truncate font-medium text-slate-800 dark:text-slate-100">{e.description}</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 md:hidden">
                <CategoryBadge category={e.category} /><span className="text-xs text-slate-500">{formatDate(e.date)}</span>
              </div>
            </td>
            <td className="hidden px-4 py-3.5 md:table-cell"><CategoryBadge category={e.category} /></td>
            <td className="hidden px-4 py-3.5 text-slate-500 dark:text-slate-400 md:table-cell">{formatDate(e.date)}</td>
            <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-slate-900 dark:text-white">{formatCurrency(e.amount)}</td>
            <td className="px-2 py-3.5 sm:px-4">
              <div className="flex justify-end gap-1">
                <button className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-500/10 hover:text-indigo-600" onClick={() => onEdit(e)} aria-label={`Edit ${e.description}`}><Pencil size={16} /></button>
                <button className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-600" onClick={() => onDelete(e)} aria-label={`Delete ${e.description}`}><Trash2 size={16} /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
