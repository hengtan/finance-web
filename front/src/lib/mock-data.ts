import type { Allocation, ExpenseItem } from "./types";

export const DEFAULT_ALLOCATIONS: Allocation[] = [
    { category: "Fixed Costs",       percent: 40 },
    { category: "Comfort",           percent: 10 },
    { category: "Goals",             percent: 20 },
    { category: "Pleasures",         percent: 10 },
    { category: "Financial Freedom", percent: 15 },
    { category: "Knowledge",         percent: 5  },
];

export const DEFAULT_TOTAL_BUDGET = 5000;

export const SEED_EXPENSES: ExpenseItem[] = [
    { id: "e1", name: "Rent",      category: "Fixed Costs", amount: 1800, date: "2025-08-01" },
    { id: "e2", name: "Groceries", category: "Fixed Costs", amount: 650,  date: "2025-08-03" },
    { id: "e3", name: "Books",     category: "Knowledge",   amount: 120,  date: "2025-08-05" },
    { id: "e4", name: "Coffee",    category: "Pleasures",   amount: 45,   date: "2025-08-06" },
];