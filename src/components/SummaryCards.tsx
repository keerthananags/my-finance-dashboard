import { ArrowUpRight, Calculator, Receipt, Wallet } from "lucide-react";
import { Expense } from "../types/expense";
import { averageOf, highestOf, totalOf } from "../utils/expenseCalculations";
import { formatCurrency } from "../utils/formatCurrency";

export default function SummaryCards({ expenses, scope }: { expenses: Expense[]; scope: string }) {
  const items = [
    { label: "Total Expenditure", value: formatCurrency(totalOf(expenses)), icon: Wallet, tint: "from-blue-500 to-indigo-600" },
    { label: "Total Transactions", value: new Intl.NumberFormat("en-IN").format(expenses.length), icon: Receipt, tint: "from-indigo-500 to-violet-600" },
    { label: "Highest Expense", value: formatCurrency(highestOf(expenses)), icon: ArrowUpRight, tint: "from-violet-500 to-fuchsia-600" },
    { label: "Average Expense", value: formatCurrency(averageOf(expenses)), icon: Calculator, tint: "from-cyan-500 to-blue-600" },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, icon: Icon, tint }) => (
        <div key={label} data-anim className="glass lift p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${tint} text-white shadow-lg shadow-indigo-500/25`}><Icon size={18} /></span>
          </div>
          <p className="mt-3 truncate text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{scope}</p>
        </div>
      ))}
    </div>
  );
}
