// lib/calc.ts
import type { Allocation, BudgetCategory, ExpenseItem } from "./types";

export const currency = (v: number) =>
    `$${v.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

export function shouldSpendFor(
    category: BudgetCategory,
    totalBudget: number,
    allocations: Allocation[]
) {
    const p = allocations.find((a) => a.category === category)?.percent ?? 0;
    return (totalBudget * p) / 100;
}

export function spentFor(category: BudgetCategory, expenses: ExpenseItem[]) {
    return expenses
        .filter((e) => e.category === category)
        .reduce((sum, e) => sum + e.amount, 0);
}

export function usedPct(spent: number, shouldSpend: number) {
    if (shouldSpend <= 0) return spent > 0 ? 999 : 0;
    return (spent / shouldSpend) * 100;
}

export function classifyUsed(pct: number): "ok" | "warn" | "over" {
    if (pct < 80) return "ok";
    if (pct <= 100) return "warn";
    return "over";
}

export function computeSummary(opts: {
    categories: BudgetCategory[];
    totalBudget: number;
    allocations: Allocation[];
    expenses: ExpenseItem[];
}) {
    const { categories, totalBudget, allocations, expenses } = opts;

    const rows = categories.map((c) => {
        const spent = spentFor(c, expenses);
        const should = shouldSpendFor(c, totalBudget, allocations);
        const pct = usedPct(spent, should);
        const cls = classifyUsed(pct);
        return { category: c, spent, should, pct, cls, total: spent }; // total == spent (por linha)
    });

    const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
    const totalShould = totalBudget; // soma das alocações == 100%
    const overallPct = usedPct(totalSpent, totalShould);

    return { rows, totalSpent, totalShould, overallPct };
}