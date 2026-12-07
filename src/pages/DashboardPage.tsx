import { Plus, Receipt } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ExpenseChart from "../components/ExpenseChart";
import ExpenseTable from "../components/ExpenseTable";
import SummaryCards from "../components/SummaryCards";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpenseContext";
import { useReveal } from "../hooks/useReveal";
import { sortRecent } from "../utils/expenseCalculations";
import { greeting } from "../utils/formatCurrency";

export default function DashboardPage() {
  const { owner } = useAuth();
  const { expenses, openAdd, openEdit, askDelete, loadDemo } = useExpenses();
  const ref = useReveal();
  const recent = sortRecent(expenses).slice(0, 5);
  return (
    <div ref={ref} className="space-y-6">
      <div data-anim className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">My Financial Overview</p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">{greeting()}, {owner?.name.split(" ")[0]}!</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">Here's an overview of your personal spending.</p>
        </div>
        <button className="btn-primary" onClick={openAdd}><Plus size={18} /> Add New Expense</button>
      </div>
      <SummaryCards expenses={expenses} scope="All time" />
      <div className="grid gap-6 lg:grid-cols-5">
        <section data-anim className="glass p-5 lg:col-span-2">
          <h2 className="mb-2 font-semibold text-slate-900 dark:text-white">Spending by category</h2>
          <ExpenseChart expenses={expenses} />
        </section>
        <section data-anim className="glass overflow-hidden lg:col-span-3">
          <div className="flex items-center justify-between p-5 pb-2">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent transactions</h2>
            <Link to="/expenses" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">View All Expenses</Link>
          </div>
          <ExpenseTable expenses={recent} onEdit={openEdit} onDelete={askDelete}
            emptyAction={<div className="flex flex-wrap justify-center gap-2"><button className="btn-primary" onClick={openAdd}><Plus size={16} /> Add expense</button><button className="btn-ghost" onClick={loadDemo}>Preview with demo data</button></div>} />
        </section>
      </div>
      {!expenses.length && <EmptyState icon={Receipt} title="A clean slate" text="Your account starts empty. Nothing here is made up." compact />}
    </div>
  );
}
