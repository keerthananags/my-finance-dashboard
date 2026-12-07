import { ChartPie } from "lucide-react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useTheme } from "../context/ThemeContext";
import { Expense } from "../types/expense";
import { byCategory, totalOf } from "../utils/expenseCalculations";
import { formatCurrency } from "../utils/formatCurrency";
import { CATEGORY_META } from "./CategoryBadge";
import EmptyState from "./EmptyState";

export default function ExpenseChart({ expenses, height = 300 }: { expenses: Expense[]; height?: number }) {
  const { theme } = useTheme();
  const data = byCategory(expenses).filter((d) => d.value > 0);
  if (!data.length) return <EmptyState icon={ChartPie} title="Nothing to chart yet" text="Your category breakdown appears here after you add an expense." compact />;
  const dark = theme === "dark";
  return (
    <div className="relative w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={3} cornerRadius={6} stroke="none" isAnimationActive animationDuration={900}>
            {data.map((d) => <Cell key={d.name} fill={CATEGORY_META[d.name].color} />)}
          </Pie>
          <Tooltip
            formatter={(v) => formatCurrency(Number(v))}
            contentStyle={{ background: dark ? "#0f172a" : "#fff", border: `1px solid ${dark ? "#334155" : "#e2e8f0"}`, borderRadius: 12, color: dark ? "#e2e8f0" : "#0f172a" }}
            itemStyle={{ color: dark ? "#e2e8f0" : "#0f172a" }}
          />
          <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 12, color: dark ? "#94a3b8" : "#64748b" }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-x-0 top-[40%] -translate-y-1/2 text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400">Total</p>
        <p className="text-lg font-bold tabular-nums text-slate-900 dark:text-white">{formatCurrency(totalOf(expenses))}</p>
      </div>
    </div>
  );
}
