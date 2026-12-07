import { FilterX } from "lucide-react";
import { CATEGORIES, EMPTY_FILTERS, Filters } from "../types/expense";
import { hasActiveFilters } from "../utils/expenseCalculations";

interface Props { filters: Filters; onChange: (f: Filters) => void; }
export default function ExpenseFilters({ filters, onChange }: Props) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  return (
    <div className="glass grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
      <div>
        <label className="label" htmlFor="f-cat">Category</label>
        <select id="f-cat" className="input" value={filters.category} onChange={(e) => set({ category: e.target.value as Filters["category"] })}>
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="f-start">Start date</label>
        <input id="f-start" type="date" className="input" value={filters.start} max={filters.end || undefined} onChange={(e) => set({ start: e.target.value })} />
      </div>
      <div>
        <label className="label" htmlFor="f-end">End date</label>
        <input id="f-end" type="date" className="input" value={filters.end} min={filters.start || undefined} onChange={(e) => set({ end: e.target.value })} />
      </div>
      <button className="btn-ghost" onClick={() => onChange(EMPTY_FILTERS)} disabled={!hasActiveFilters(filters)}><FilterX size={16} /> Clear filters</button>
    </div>
  );
}
