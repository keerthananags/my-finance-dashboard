import { Owner } from "../types/user";

export default function Avatar({ owner, size = 40 }: { owner: Owner | null; size?: number }) {
  const initials = (owner?.name ?? "K").split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return owner?.avatar ? (
    <img src={owner.avatar} alt={owner.name} style={{ width: size, height: size }} className="rounded-full object-cover ring-2 ring-white/70 dark:ring-white/10" />
  ) : (
    <span style={{ width: size, height: size, fontSize: size * 0.38 }} className="flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 font-bold text-white">{initials}</span>
  );
}
