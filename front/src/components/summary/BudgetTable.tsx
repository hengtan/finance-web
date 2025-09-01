// components/summary/BudgetTable.tsx
"use client";

import * as React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
    TooltipProvider,
} from "@/components/ui/tooltip";
import { useBudgetStore } from "@/lib/store";
import { computeSummary, currency } from "@/lib/calc";
import type { BudgetCategory } from "@/lib/types";
import ExpenseModal from "@/components/expenses/ExpenseModal";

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

export default function BudgetTable() {
    const totalBudget = useBudgetStore((s) => s.totalBudget);
    const allocations = useBudgetStore((s) => s.allocations);
    const expenses = useBudgetStore((s) => s.expenses);

    const { rows, totalSpent, totalShould, overallPct } = computeSummary({
        categories: CATEGORIES,
        totalBudget,
        allocations,
        expenses,
    });

    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState<BudgetCategory>("Fixed Costs");

    function openFor(cat: BudgetCategory) {
        setSelected(cat);
        setOpen(true);
    }

    return (
        <div className="w-full">
            <TooltipProvider delayDuration={150}>
                {/* Desktop / Tablet */}
                <div className="hidden md:block">
                    <div className="w-full overflow-x-hidden">
                        <Table className="table-fixed w-full">
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[28%]">Budget</TableHead>
                                    <TableHead className="w-[18%] text-right">Spent</TableHead>
                                    <TableHead className="w-[22%] text-right">Should Spend</TableHead>
                                    <TableHead className="w-[14%] text-right">Used</TableHead>
                                    <TableHead className="w-[14%] text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {rows.map((r) => (
                                    <TableRow key={r.category}>
                                        <TableCell className="font-medium">
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <button
                                                        type="button"
                                                        onClick={() => openFor(r.category)}
                                                        className="
                              cursor-pointer rounded-md px-1 py-0.5 text-left
                              text-foreground/90 transition
                              hover:text-primary
                              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]
                            "
                                                        aria-label={`Add expense to ${r.category}`}
                                                    >
                                                        {r.category}
                                                    </button>
                                                </TooltipTrigger>
                                                <TooltipContent>Incluir {r.category}</TooltipContent>
                                            </Tooltip>
                                        </TableCell>

                                        <TableCell className="text-right tabular-nums whitespace-nowrap">
                                            {currency(r.spent)}
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums whitespace-nowrap">
                                            {currency(r.should)}
                                        </TableCell>
                                        <TableCell
                                            className={`text-right tabular-nums whitespace-nowrap font-semibold ${pctClass(
                                                r.pct
                                            )}`}
                                        >
                                            {r.pct.toFixed(2)}%
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums whitespace-nowrap">
                                            {currency(r.total)}
                                        </TableCell>
                                    </TableRow>
                                ))}

                                <TableRow>
                                    <TableCell className="font-medium">Totals</TableCell>
                                    <TableCell className="text-right font-semibold tabular-nums">
                                        {currency(totalSpent)}
                                    </TableCell>
                                    <TableCell className="text-right font-semibold tabular-nums">
                                        {currency(totalShould)}
                                    </TableCell>
                                    <TableCell
                                        className={`text-right font-bold tabular-nums ${pctClass(
                                            overallPct
                                        )}`}
                                    >
                                        {overallPct.toFixed(2)}%
                                    </TableCell>
                                    <TableCell className="text-right font-semibold tabular-nums">
                                        {currency(totalSpent)}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>

                    <p className="mt-3 text-xs text-muted-foreground">
                        * Click a budget to add an expense. Used %: &lt;80% OK, 80–100% Warning, &gt;100% Over.
                    </p>
                </div>

                {/* Mobile (cards) */}
                <ul className="md:hidden space-y-3">
                    {rows.map((r) => (
                        <li
                            key={r.category}
                            className="rounded-xl bg-card/40 ring-1 ring-[hsl(var(--border))] p-3"
                        >
                            <div className="flex items-center justify-between">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button
                                            type="button"
                                            onClick={() => openFor(r.category)}
                                            className="
                        rounded-md px-1 py-0.5 text-left font-medium
                        text-primary hover:bg-primary/10 focus-visible:ring-2
                        focus-visible:ring-[hsl(var(--ring))] outline-none transition
                      "
                                            aria-label={`Add expense to ${r.category}`}
                                        >
                                            {r.category}
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>Incluir {r.category}</TooltipContent>
                                </Tooltip>
                                <span className={`text-sm font-semibold ${pctClass(r.pct)}`}>
                  {r.pct.toFixed(0)}%
                </span>
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Spent</span>
                                    <span className="tabular-nums whitespace-nowrap">
                    {currency(r.spent)}
                  </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Should</span>
                                    <span className="tabular-nums whitespace-nowrap">
                    {currency(r.should)}
                  </span>
                                </div>
                                <div className="flex justify-between col-span-2">
                                    <span className="text-muted-foreground">Total</span>
                                    <span className="tabular-nums whitespace-nowrap">
                    {currency(r.total)}
                  </span>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </TooltipProvider>

            {/* Modal */}
            <ExpenseModal open={open} onOpenChange={setOpen} category={selected} />
        </div>
    );
}