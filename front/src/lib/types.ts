export type BudgetCategory =
    | "Fixed Costs"
    | "Comfort"
    | "Goals"
    | "Pleasures"
    | "Financial Freedom"
    | "Knowledge";

export interface Allocation {
    category: BudgetCategory;
    percent: number; // 0..100
}

export interface ExpenseItem {
    id: string;
    name: string;
    category: BudgetCategory;
    amount: number; // número simples por enquanto
    date: string;   // ISO
    note?: string;
}

export interface BudgetState {
    totalBudget: number;
    allocations: Allocation[];
    expenses: ExpenseItem[];
    loggedIn: boolean;
}