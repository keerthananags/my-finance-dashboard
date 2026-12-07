import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useExpenses } from "../context/ExpenseContext";
import { formatCurrency } from "../utils/formatCurrency";
import ConfirmDialog from "./ConfirmDialog";
import ExpenseForm from "./ExpenseForm";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const x = useExpenses();
  useEffect(() => setMenu(false), [pathname]);
  return (
    <div className="min-h-screen">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="lg:pl-64">
        <Navbar onMenu={() => setMenu(true)} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8"><Outlet /></main>
      </div>
      <ExpenseForm open={x.formOpen} initial={x.editing} onClose={x.closeForm}
        onSubmit={(input, id) => (id ? x.updateExpense(id, input) : x.addExpense(input))} />
      <ConfirmDialog open={!!x.deleting} title="Delete this expense?" onCancel={x.cancelDelete}
        onConfirm={() => { if (x.deleting) x.deleteExpense(x.deleting.id); x.cancelDelete(); }}>
        {x.deleting && <>You are about to delete <b className="text-slate-700 dark:text-slate-200">{x.deleting.description}</b> ({formatCurrency(x.deleting.amount)}, {x.deleting.category}). This can't be undone.</>}
      </ConfirmDialog>
    </div>
  );
}
