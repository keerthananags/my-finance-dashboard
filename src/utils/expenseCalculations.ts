import { CATEGORIES, Expense, ExpenseCategory, Filters } from "../types/expense";

export const totalOf = (list: Expense[]): number => list.reduce((t, e) => t + e.amount, 0);
export const highestOf = (list: Expense[]): number => list.reduce((m, e) => Math.max(m, e.amount), 0);
export const averageOf = (list: Expense[]): number => (list.length ? totalOf(list) / list.length : 0);

export function byCategory(list: Expense[]): { name: ExpenseCategory; value: number }[] {
  return CATEGORIES.map((name) => ({ name, value: totalOf(list.filter((e) => e.category === name)) }));
}
export function applyFilters(list: Expense[], f: Filters): Expense[] {
  return list.filter((e) =>
    (f.category === "All" || e.category === f.category) &&
    (!f.start || e.date >= f.start) && // inclusive
    (!f.end || e.date <= f.end));
}
export const sortRecent = (list: Expense[]): Expense[] =>
  [...list].sort((a, b) => (b.date === a.date ? b.createdAt.localeCompare(a.createdAt) : b.date.localeCompare(a.date)));
export const hasActiveFilters = (f: Filters): boolean => f.category !== "All" || !!f.start || !!f.end;
