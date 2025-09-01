"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BudgetState, ExpenseItem, Allocation, BudgetCategory } from "./types";
import { DEFAULT_ALLOCATIONS, DEFAULT_TOTAL_BUDGET, SEED_EXPENSES } from "./mock-data";

type Actions = {
    login: () => void;
    logout: () => void;
    setTotalBudget: (v: number) => void;
    setAllocations: (a: Allocation[]) => void;
    addExpense: (e: Omit<ExpenseItem, "id">) => void;
    removeExpense: (id: string) => void;
    spentByCategory: (c: BudgetCategory) => number;
    totalSpent: () => number;
};

export const useBudgetStore = create<BudgetState & Actions>()(
    persist(
        (set, get) => ({
            totalBudget: DEFAULT_TOTAL_BUDGET,
            allocations: DEFAULT_ALLOCATIONS,
            expenses: SEED_EXPENSES,
            loggedIn: true, // mock on by default; trocamos depois

            login: () => set({ loggedIn: true }),
            logout: () => set({ loggedIn: false }),

            setTotalBudget: (v) => set({ totalBudget: v }),
            setAllocations: (a) => set({ allocations: a }),

            addExpense: (e) =>
                set((s) => ({
                    expenses: [
                        ...s.expenses,
                        { id: crypto.randomUUID(), ...e },
                    ],
                })),

            removeExpense: (id) =>
                set((s) => ({ expenses: s.expenses.filter((x) => x.id !== id) })),

            spentByCategory: (c) =>
                get().expenses.filter((e) => e.category === c).reduce((sum, e) => sum + e.amount, 0),

            totalSpent: () => get().expenses.reduce((sum, e) => sum + e.amount, 0),
        }),
        { name: "finance-web" }
    )
);