"use client";

import { useBudgetStore } from "@/lib/store";
import { computeSummary, currency } from "@/lib/calc";
import type { BudgetCategory } from "@/lib/types";

const CATEGORIES: BudgetCategory[] = [
    "Fixed Costs",
    "Comfort",
    "Goals",
    "Pleasures",
    "Financial Freedom",
    "Knowledge",
];

function pctClass(pct: number) {
    if (pct < 80) return "text-emerald-400";
    if (pct <= 100) return "text-amber-400";
    return "text-rose-400";
}

export default function TotalsBar() {
    const totalBudget = useBudgetStore((s) => s.totalBudget);
    const allocations = useBudgetStore((s) => s.allocations);
    const expenses = useBudgetStore((s) => s.expenses);

    const { totalSpent, totalShould, overallPct } = computeSummary({
        categories: CATEGORIES,
        totalBudget,
        allocations,
        expenses,
    });

    return (
        <div className="mt-8 flex w-full items-center justify-center">
            <div className="inline-flex w-full max-w-4xl flex-col items-center gap-8 md:flex-row md:justify-evenly md:gap-12">
                {/* Total Spent (vermelho) */}
                <div className="text-center">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        Total Spent
                    </div>
                    <div className="text-3xl font-bold tabular-nums text-rose-400 md:text-4xl">
                        {currency(totalSpent)}
                    </div>
                </div>

                {/* Total To Spend (verde) */}
                <div className="text-center">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        Total To Spend
                    </div>
                    <div className="text-3xl font-bold tabular-nums text-emerald-400 md:text-4xl">
                        {currency(totalShould)}
                    </div>
                </div>

                {/* Used % (dinâmico) */}
                <div className="text-center">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        Used
                    </div>
                    <div
                        className={`text-3xl font-bold tabular-nums md:text-4xl ${pctClass(
                            overallPct
                        )}`}
                    >
                        {overallPct.toFixed(2)}%
                    </div>
                </div>
            </div>
        </div>
    );
}