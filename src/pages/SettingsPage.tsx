import { Database, LogOut, Moon, Sun, Trash2 } from "lucide-react";
import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { useReveal } from "../hooks/useReveal";
import { KEYS, remove } from "../utils/storage";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section data-anim className="glass p-5 sm:p-6"><h2 className="mb-4 font-semibold text-slate-900 dark:text-white">{title}</h2>{children}</section>
);

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { logout, resetAccount } = useAuth();
  const { expenses, hasDemo, loadDemo, removeDemo, clearExpenses } = useExpenses();
  const [dlg, setDlg] = useState<"clear" | "reset" | null>(null);
  const ref = useReveal();
  return (
    <div ref={ref} className="max-w-3xl space-y-6">
      <h1 data-anim className="text-2xl font-extrabold text-slate-900 dark:text-white">Settings</h1>
      <Section title="Theme">
        <div className="grid grid-cols-2 gap-3">
          {(["light", "dark"] as const).map((t) => (
            <button key={t} onClick={() => setTheme(t)} aria-pressed={theme === t}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${theme === t ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300" : "border-slate-200 dark:border-white/10"}`}>
              {t === "light" ? <Sun size={16} /> : <Moon size={16} />} {t}
            </button>
          ))}
        </div>
      </Section>
      <Section title="Personal profile">
        <p className="mb-3 text-sm text-slate-500">Update your name, email and photo.</p>
        <Link to="/profile" className="btn-ghost">Open My Profile</Link>
      </Section>
      <Section title="Demo data">
        <p className="mb-3 text-sm text-slate-500">Optionally preview the dashboard with clearly labelled sample entries. They're easy to remove.</p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost" onClick={loadDemo}><Database size={16} /> Load demo preview</button>
          <button className="btn-ghost" onClick={removeDemo} disabled={!hasDemo}>Remove demo data</button>
        </div>
      </Section>
      <Section title="Your data">
        <p className="mb-3 text-sm text-slate-500">{expenses.length} expense record(s) saved in this browser's LocalStorage (not encrypted).</p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-ghost" onClick={() => setDlg("clear")} disabled={!expenses.length}><Trash2 size={16} /> Clear all expenses</button>
          <button className="btn-danger" onClick={() => setDlg("reset")}>Reset My Data</button>
        </div>
      </Section>
      <Section title="Session">
        <button className="btn-ghost" onClick={() => { logout(); toast.info("You have been signed out"); }}><LogOut size={16} /> Logout</button>
      </Section>
      <ConfirmDialog open={dlg === "clear"} title="Clear all expenses?" confirmLabel="Clear expenses" onCancel={() => setDlg(null)}
        onConfirm={() => { clearExpenses(); setDlg(null); }}>This permanently removes all {expenses.length} expense records. Your account stays.</ConfirmDialog>
      <ConfirmDialog open={dlg === "reset"} title="Reset all data?" confirmLabel="Reset everything" onCancel={() => setDlg(null)}
        onConfirm={() => { remove(KEYS.expenses); resetAccount(); toast.success("Data reset successfully"); setTimeout(() => window.location.assign("/setup"), 400); }}>
        This deletes your expenses, profile and password from this browser, then returns you to first-time setup.
      </ConfirmDialog>
    </div>
  );
}
