// components/targets/AllocationControls.tsx
"use client";

import { useState, useMemo } from "react";
import { useBudgetStore } from "@/lib/store";
import type { Allocation } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function AllocationControls() {
    const current = useBudgetStore((s) => s.allocations);
    const setAllocations = useBudgetStore((s) => s.setAllocations);
    const [draft, setDraft] = useState<Allocation[]>(current);

    const sum = useMemo(() => draft.reduce((s, a) => s + (Number(a.percent) || 0), 0), [draft]);
    const valid = Math.round(sum) === 100;

    function onChange(idx: number, value: string) {
        setDraft((d) => {
            const next = [...d];
            next[idx] = { ...next[idx], percent: Number(value) || 0 };
            return next;
        });
    }

    function save() {
        if (!valid) return;
        setAllocations(draft);
    }

    return (
        <div className="space-y-3">
            {draft.map((a, i) => (
                <div key={a.category} className="flex items-center justify-between gap-3">
                    <Label className="text-sm">{a.category}</Label>
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            min={0}
                            max={100}
                            step={1}
                            value={a.percent}
                            onChange={(e) => onChange(i, e.target.value)}
                            className="w-24 text-right"
                        />
                        <span className="text-sm text-muted-foreground">%</span>
                    </div>
                </div>
            ))}

            <Separator />
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <Badge
                        variant={valid ? "default" : "outline"}
                        className={valid ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" : "text-rose-300 border-rose-500/30"}
                    >
                        {sum.toFixed(0)}%
                    </Badge>
                </div>
                <Button onClick={save} disabled={!valid}>
                    Save Targets
                </Button>
            </div>
            {!valid && (
                <p className="text-xs text-rose-400">The sum of all targets must equal 100%.</p>
            )}
        </div>
    );
}