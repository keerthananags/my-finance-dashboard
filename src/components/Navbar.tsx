import { Bell, Menu } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpenseContext";
import { totalOf } from "../utils/expenseCalculations";
import { formatCurrency, longToday, todayISO } from "../utils/formatCurrency";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onMenu }: { onMenu: () => void }) {
  const { owner } = useAuth();
  const { expenses } = useExpenses();
  const today = expenses.filter((e) => e.date === todayISO());
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/60 bg-white/60 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/50 sm:px-6 lg:px-8">
      <button className="icon-btn lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu size={18} /></button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">Welcome back, {owner?.name.split(" ")[0]}!</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{longToday()}</p>
      </div>
      <button className="icon-btn" aria-label="Today's spending"
        onClick={() => toast.info(today.length ? `Today you've spent ${formatCurrency(totalOf(today))} across ${today.length} transaction(s)` : "No spending recorded today yet")}>
        <Bell size={18} />
      </button>
      <ThemeToggle />
      <div className="flex items-center gap-2.5 pl-1">
        <Avatar owner={owner} size={38} />
        <span className="hidden text-sm font-semibold text-slate-800 dark:text-slate-100 sm:block">{owner?.name}</span>
      </div>
    </header>
  );
}
