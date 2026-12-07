import { useState } from "react";
import { CATEGORY_META } from "../components/CategoryBadge";
import ExpenseChart from "../components/ExpenseChart";
import ExpenseFilters from "../components/ExpenseFilters";
import SummaryCards from "../components/SummaryCards";
import { useExpenses } from "../context/ExpenseContext";
import { useReveal } from "../hooks/useReveal";
import { EMPTY_FILTERS, Filters } from "../types/expense";
import { applyFilters, byCategory, hasActiveFilters, totalOf } from "../utils/expenseCalculations";
import { formatCurrency } from "../utils/formatCurrency";

export default function AnalyticsPage() {
  const { expenses } = useExpenses();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const ref = useReveal();
  const list = applyFilters(expenses, filters);
  const total = totalOf(list);
  const rows = byCategory(list).sort((a, b) => b.value - a.value);
  return (
    <div ref={ref} className="space-y-6">
      <div data-anim><h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{hasActiveFilters(filters) ? "Showing the filtered period only." : "Showing all-time spending."}</p></div>
      <div data-anim><ExpenseFilters filters={filters} onChange={setFilters} /></div>
      <SummaryCards expenses={list} scope={hasActiveFilters(filters) ? "Filtered period" : "All time"} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section data-anim className="glass p-5"><h2 className="mb-2 font-semibold text-slate-900 dark:text-white">Category-wise expenditure</h2><ExpenseChart expenses={list} height={340} /></section>
        <section data-anim className="glass p-5">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Breakdown</h2>
          <ul className="space-y-4">
            {rows.map(({ name, value }) => {
              const { icon: Icon, color } = CATEGORY_META[name];
              const pct = total ? (value / total) * 100 : 0;
              return (
                <li key={name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200"><Icon size={16} style={{ color }} /> {name}</span>
                    <span className="tabular-nums text-slate-500">{formatCurrency(value)} · {pct.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} /></div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
