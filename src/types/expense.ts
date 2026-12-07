export const CATEGORIES = ["Food", "Shopping", "Travel", "Entertainment", "Bills", "Others"] as const;
export type ExpenseCategory = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  description: string;
  createdAt: string;
  updatedAt?: string;
}
export type ExpenseInput = Omit<Expense, "id" | "createdAt" | "updatedAt">;
export interface Filters { category: "All" | ExpenseCategory; start: string; end: string; }
export const EMPTY_FILTERS: Filters = { category: "All", start: "", end: "" };
