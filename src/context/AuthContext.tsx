import { createContext, ReactNode, useContext, useState } from "react";
import { Owner } from "../types/user";
import { createSalt, hashPassword, KEYS, read, remove, write, writeRequired } from "../utils/storage";

/**
 * DEMO AUTHENTICATION ONLY. Everything lives in the browser, so anyone with access to this
 * browser profile can read or bypass it. Passwords are salted+hashed (never stored as plaintext),
 * but this is NOT production security.
 */
interface Ctx {
  owner: Owner | null;
  authed: boolean;
  setup: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string, remember: boolean) => Promise<boolean>;
  logout: () => void;
  updateOwner: (patch: Partial<Pick<Owner, "name" | "email" | "avatar">>) => void;
  resetAccount: () => void;
}
const AuthCtx = createContext<Ctx | null>(null);

const hasSession = () => localStorage.getItem(KEYS.session) === "1" || sessionStorage.getItem(KEYS.session) === "1";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [owner, setOwner] = useState<Owner | null>(() => read<Owner | null>(KEYS.owner, null));
  const [authed, setAuthed] = useState<boolean>(() => hasSession() && read<Owner | null>(KEYS.owner, null) !== null);

  const startSession = (remember: boolean) => {
    try {
      (remember ? localStorage : sessionStorage).setItem(KEYS.session, "1");
    } catch {
      throw new Error("Your browser could not start a sign-in session. Check that site storage is enabled.");
    }
    setAuthed(true);
  };
  const setup: Ctx["setup"] = async (name, email, password) => {
    const salt = createSalt();
    const o: Owner = { name: name.trim(), email: email.trim().toLowerCase(), salt, passwordHash: await hashPassword(password, salt), createdAt: new Date().toISOString() };
    writeRequired(KEYS.owner, o);
    setOwner(o);
    startSession(true);
  };
  const login: Ctx["login"] = async (email, password, remember) => {
    if (!owner || owner.email !== email.trim().toLowerCase()) return false;
    if ((await hashPassword(password, owner.salt)) !== owner.passwordHash) return false;
    startSession(remember);
    return true;
  };
  const logout = () => { remove(KEYS.session); setAuthed(false); };
  const updateOwner: Ctx["updateOwner"] = (patch) => {
    setOwner((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch, email: (patch.email ?? prev.email).trim().toLowerCase() };
      write(KEYS.owner, next);
      return next;
    });
  };
  const resetAccount = () => { remove(KEYS.owner); remove(KEYS.session); setOwner(null); setAuthed(false); };

  return <AuthCtx.Provider value={{ owner, authed, setup, login, logout, updateOwner, resetAccount }}>{children}</AuthCtx.Provider>;
}
export function useAuth(): Ctx {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
