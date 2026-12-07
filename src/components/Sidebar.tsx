import { ChartPie, LayoutDashboard, LogOut, Receipt, Settings, UserRound, Wallet, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { APP } from "../config/profile";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/expenses", label: "My Expenses", icon: Receipt },
  { to: "/analytics", label: "Analytics", icon: ChartPie },
  { to: "/profile", label: "My Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { logout } = useAuth();
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/70 bg-white/80 p-4 backdrop-blur-xl transition-transform duration-300 dark:border-white/10 dark:bg-slate-950/80 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between px-2 pt-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/40"><Wallet size={20} /></span>
            <div className="leading-tight"><p className="font-extrabold text-slate-900 dark:text-white">{APP.name}</p><p className="text-[11px] text-slate-500">Personal Finance</p></div>
          </div>
          <button className="icon-btn !h-8 !w-8 lg:hidden" onClick={onClose} aria-label="Close menu"><X size={16} /></button>
        </div>
        <nav className="flex-1 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${isActive ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30" : "text-slate-600 hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400"
          onClick={() => { logout(); toast.info("You have been signed out"); }}>
          <LogOut size={18} /> Logout
        </button>
      </aside>
    </>
  );
}
