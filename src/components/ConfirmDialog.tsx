import { TriangleAlert } from "lucide-react";
import { ReactNode } from "react";
import { usePop } from "../hooks/useReveal";

interface Props { open: boolean; title: string; children: ReactNode; confirmLabel?: string; onConfirm: () => void; onCancel: () => void; }
export default function ConfirmDialog({ open, title, children, confirmLabel = "Delete", onConfirm, onCancel }: Props) {
  const ref = usePop<HTMLDivElement>(open);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={onCancel} role="presentation">
      <div ref={ref} role="alertdialog" aria-modal="true" aria-labelledby="cd-title" className="glass w-full max-w-md p-6 !bg-white/90 dark:!bg-slate-900/90" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500"><TriangleAlert size={22} /></div>
          <div className="min-w-0">
            <h2 id="cd-title" className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
            <div className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">{children}</div>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button className="btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm} autoFocus>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
