import { CircleEllipsis, Clapperboard, Car, House, LucideIcon, ShoppingBag, Utensils } from "lucide-react";
import { ExpenseCategory } from "../types/expense";

export const CATEGORY_META: Record<ExpenseCategory, { icon: LucideIcon; color: string; badge: string }> = {
  Food: { icon: Utensils, color: "#6366f1", badge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300" },
  Shopping: { icon: ShoppingBag, color: "#8b5cf6", badge: "bg-violet-500/10 text-violet-600 dark:text-violet-300" },
  Travel: { icon: Car, color: "#06b6d4", badge: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300" },
  Entertainment: { icon: Clapperboard, color: "#ec4899", badge: "bg-pink-500/10 text-pink-600 dark:text-pink-300" },
  Bills: { icon: House, color: "#3b82f6", badge: "bg-blue-500/10 text-blue-600 dark:text-blue-300" },
  Others: { icon: CircleEllipsis, color: "#94a3b8", badge: "bg-slate-500/10 text-slate-600 dark:text-slate-300" },
};

export default function CategoryBadge({ category }: { category: ExpenseCategory }) {
  const { icon: Icon, badge } = CATEGORY_META[category];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${badge}`}>
      <Icon size={13} /> {category}
    </span>
  );
}
