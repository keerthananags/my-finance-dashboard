import { Eye, EyeOff, Loader2, Wallet } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmDialog from "../components/ConfirmDialog";
import ThemeToggle from "../components/ThemeToggle";
import { APP, FIRST_NAME } from "../config/profile";
import { useAuth } from "../context/AuthContext";
import { useReveal } from "../hooks/useReveal";

export default function LoginPage() {
  const { owner, authed, login, resetAccount } = useAuth();
  const nav = useNavigate();
  const ref = useReveal();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [resetOpen, setResetOpen] = useState(false);

  if (authed) return <Navigate to="/" replace />;
  if (!owner) return <Navigate to="/setup" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (!password) return setError("Enter your password.");
    setError(""); setBusy(true);
    try {
      const ok = await login(email, password, remember);
      if (ok) { toast.success("Login successful"); nav("/", { replace: true }); }
      else { setError("Email or password is incorrect."); toast.error("Invalid login"); }
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not sign in. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={ref} className="relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <div className="w-full max-w-md">
        <div data-anim className="mb-6 flex items-center justify-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/40"><Wallet size={24} /></span>
          <div><p className="text-xl font-extrabold text-slate-900 dark:text-white">{APP.name}</p><p className="text-xs text-slate-500">{APP.subtitle}</p></div>
        </div>
        <form data-anim onSubmit={submit} noValidate className="glass p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome Back, {FIRST_NAME}!</h1>
          <p className="mb-6 mt-1 text-sm text-slate-500 dark:text-slate-400">Your personal finances, all in one place.</p>
          <div className="space-y-4">
            <div><label className="label" htmlFor="l-email">Email</label>
              <input id="l-email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <div><label className="label" htmlFor="l-pw">Password</label>
              <div className="relative">
                <input id="l-pw" type={show ? "text" : "password"} autoComplete="current-password" className="input pr-11" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div></div>
            <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <input type="checkbox" className="h-4 w-4 accent-indigo-600" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me
            </label>
            {error && <p role="alert" className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-600 dark:text-rose-300">{error}</p>}
            <button className="btn-primary w-full" disabled={busy}>{busy && <Loader2 size={16} className="animate-spin" />} Sign In</button>
          </div>
          <p className="mt-5 text-center text-sm text-slate-500">First time here? <Link to="/setup" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Set up my account</Link></p>
          <button type="button" className="mt-3 w-full text-center text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400" onClick={() => setResetOpen(true)}>Forgot your test sign-in? Create new credentials</button>
        </form>
        <p data-anim className="mt-4 text-center text-xs text-slate-400">Demo sign-in stored in this browser only. Not production security.</p>
      </div>
      <ConfirmDialog open={resetOpen} title="Reset local sign-in?" confirmLabel="Reset sign-in" onCancel={() => setResetOpen(false)}
        onConfirm={() => { setResetOpen(false); resetAccount(); window.location.assign("/setup"); }}>
        This removes your local account so you can create a new test email and password. Your expense records will be kept.
      </ConfirmDialog>
    </div>
  );
}
