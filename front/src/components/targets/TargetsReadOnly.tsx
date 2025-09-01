// components/targets/TargetsReadOnly.tsx
"use client";

import { useState } from "react";
import { useBudgetStore } from "@/lib/store";
import AllocationEditorDialog from "./AllocationEditorDialog";

export default function TargetsReadOnly() {
    const allocations = useBudgetStore((s) => s.allocations);
    const sum = allocations.reduce((s, a) => s + a.percent, 0);
    const [open, setOpen] = useState(false);

    return (
        <div className="space-y-3">
            <ul className="space-y-3">
                {allocations.map((a) => (
                    <li key={a.category} className="flex items-center justify-between">
                        <span className="text-sm">{a.category}</span>
                        <span className="text-sm font-medium">{a.percent}%</span>
                    </li>
                ))}
            </ul>

            <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
          {Math.round(sum)}%
        </span>
            </div>

            <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-4 inline-flex items-center text-sm text-primary hover:opacity-80"
            >
                Enable editing
            </button>

            <AllocationEditorDialog open={open} onOpenChange={setOpen} />
        </div>
    );
}