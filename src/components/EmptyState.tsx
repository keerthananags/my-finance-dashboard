import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface Props { icon: LucideIcon; title: string; text: string; action?: ReactNode; compact?: boolean; }
export default function EmptyState({ icon: Icon, title, text, action, compact }: Props) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? "py-8" : "py-14"} px-4`}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-500">
        <Icon size={26} />
      </div>
      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
