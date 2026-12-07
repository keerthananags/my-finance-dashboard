import { Loader2, Wallet } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ThemeToggle from "../components/ThemeToggle";
import { APP, DEFAULT_OWNER_NAME } from "../config/profile";
import { useAuth } from "../context/AuthContext";
import { useReveal } from "../hooks/useReveal";

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  set: (value: string) => void;
  error?: string;
  auto?: string;
}

function Field({ id, label, type = "text", value, set, error, auto }: FieldProps) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} type={type} autoComplete={auto} className="input" value={value} onChange={(e) => set(e.target.value)} />
      {error && <p className="err">{error}</p>}
    </div>
  );
}

export default function SetupPage() {
  const { owner, authed, setup } = useAuth();
  const nav = useNavigate();
  const ref = useReveal();
  const [name, setName] = useState(DEFAULT_OWNER_NAME);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  if (authed) return <Navigate to="/" replace />;
  if (owner) return <Navigate to="/login" replace />; // single owner only

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!name.trim()) er.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "Enter a valid email address.";
    if (pw.length < 8) er.pw = "Use at least 8 characters.";
    if (pw2 !== pw) er.pw2 = "Passwords do not match.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      await setup(name, email, pw);
      toast.success("Your account is ready");
      nav("/", { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not create your account. Please try again.";
      setErrors({ form: message });
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={ref} className="relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <form data-anim onSubmit={submit} noValidate className="glass w-full max-w-md p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white"><Wallet size={22} /></span>
          <div><p className="font-extrabold text-slate-900 dark:text-white">{APP.name}</p><p className="text-xs text-slate-500">{APP.subtitle}</p></div>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Set up my account</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500 dark:text-slate-400">One-time owner setup. Choose your own email and password.</p>
        <div className="space-y-4">
          <Field id="s-name" label="Owner name" value={name} set={setName} error={errors.name} auto="name" />
          <Field id="s-email" label="Email address" type="email" value={email} set={setEmail} error={errors.email} auto="username" />
          <Field id="s-pw" label="Password" type="password" value={pw} set={setPw} error={errors.pw} auto="new-password" />
          <Field id="s-pw2" label="Confirm password" type="password" value={pw2} set={setPw2} error={errors.pw2} auto="new-password" />
          {errors.form && <p role="alert" className="err">{errors.form}</p>}
          <button className="btn-primary w-full" disabled={busy}>{busy && <Loader2 size={16} className="animate-spin" />} Create My Account</button>
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">Demo authentication: your password is salted and hashed, but everything stays in this browser's LocalStorage.</p>
        <p className="mt-3 text-center text-sm text-slate-500">Already set up? <Link to="/login" className="font-semibold text-indigo-600 dark:text-indigo-400">Sign in</Link></p>
      </form>
    </div>
  );
}
