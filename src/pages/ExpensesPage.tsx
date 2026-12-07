import { Plus, SearchX } from "lucide-react";
import { useState } from "react";
import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseTable from "../components/ExpenseTable";
import SummaryCards from "../components/SummaryCards";
import { useExpenses } from "../context/ExpenseContext";
import { useReveal } from "../hooks/useReveal";
import { EMPTY_FILTERS, Filters } from "../types/expense";
import { applyFilters, hasActiveFilters, sortRecent, totalOf } from "../utils/expenseCalculations";
import { formatCurrency } from "../utils/formatCurrency";

export default function ExpensesPage() {
  const { expenses, openAdd, openEdit, askDelete } = useExpenses();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const ref = useReveal();
  const filtered = sortRecent(applyFilters(expenses, filters));
  const active = hasActiveFilters(filters);
  return (
    <div ref={ref} className="space-y-6">
      <div data-anim className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">My Expenses</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Add, edit, delete and filter every expense.</p></div>
        <button className="btn-primary" onClick={openAdd}><Plus size={18} /> Add New Expense</button>
      </div>
      <div data-anim><ExpenseFilters filters={filters} onChange={setFilters} /></div>
      <div data-anim><SummaryCards expenses={filtered} scope={active ? "Filtered period" : "All time"} /></div>
      <section data-anim className="glass overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 p-5 pb-2">
          <h2 className="font-semibold text-slate-900 dark:text-white">{active ? "Filtered expenses" : "All expenses"} <span className="font-normal text-slate-400">({filtered.length})</span></h2>
          {active && <p className="text-sm text-slate-500">Filtered total <b className="text-slate-800 dark:text-slate-100">{formatCurrency(totalOf(filtered))}</b> of {formatCurrency(totalOf(expenses))} all-time</p>}
        </div>
        {active && !filtered.length
          ? <div className="py-14 text-center"><SearchX className="mx-auto mb-3 text-indigo-500" size={30} /><p className="font-semibold text-slate-800 dark:text-slate-100">No matching expenses</p><p className="text-sm text-slate-500">Try a different category or date range.</p></div>
          : <ExpenseTable expenses={filtered} onEdit={openEdit} onDelete={askDelete} emptyAction={<button className="btn-primary" onClick={openAdd}><Plus size={16} /> Add your first expense</button>} />}
      </section>
    </div>
  );
}
