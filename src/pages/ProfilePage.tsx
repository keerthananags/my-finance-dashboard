import { Camera, Trash2 } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { toast } from "react-toastify";
import Avatar from "../components/Avatar";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useReveal } from "../hooks/useReveal";

export default function ProfilePage() {
  const { owner, updateOwner } = useAuth();
  const { theme } = useTheme();
  const ref = useReveal();
  const file = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(owner?.name ?? "");
  const [email, setEmail] = useState(owner?.email ?? "");
  const [error, setError] = useState("");

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Name can't be empty.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    setError(""); updateOwner({ name: name.trim(), email }); toast.success("Profile updated");
  };
  const pick = (f?: File) => {
    if (!f) return;
    if (!f.type.startsWith("image/") || f.size > 700_000) return toast.error("Choose an image under 700 KB");
    const r = new FileReader();
    r.onload = () => { updateOwner({ avatar: String(r.result) }); toast.success("Profile updated"); };
    r.readAsDataURL(f);
  };
  return (
    <div ref={ref} className="space-y-6">
      <h1 data-anim className="text-2xl font-extrabold text-slate-900 dark:text-white">My Profile</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <section data-anim className="glass flex flex-col items-center p-6 text-center">
          <Avatar owner={owner} size={104} />
          <p className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{owner?.name}</p>
          <p className="max-w-full truncate text-sm text-slate-500">{owner?.email}</p>
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
          <div className="mt-5 flex gap-2">
            <button className="btn-ghost" onClick={() => file.current?.click()}><Camera size={16} /> Change photo</button>
            {owner?.avatar && <button className="icon-btn" aria-label="Remove photo" onClick={() => updateOwner({ avatar: undefined })}><Trash2 size={16} /></button>}
          </div>
        </section>
        <form data-anim onSubmit={save} noValidate className="glass space-y-4 p-6 lg:col-span-2">
          <h2 className="font-semibold text-slate-900 dark:text-white">Account information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="p-name">Name</label><input id="p-name" className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div><label className="label" htmlFor="p-email">Email</label><input id="p-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label className="label">Currency</label><input className="input opacity-70" value="Indian Rupee (INR ₹)" readOnly /></div>
            <div><label className="label">Preferred theme</label><input className="input capitalize opacity-70" value={theme} readOnly /></div>
          </div>
          {error && <p role="alert" className="err">{error}</p>}
          <p className="text-xs text-slate-400">Account created {owner && new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(owner.createdAt))}. Change the theme from the header or Settings.</p>
          <button className="btn-primary">Save profile</button>
        </form>
      </div>
    </div>
  );
}
