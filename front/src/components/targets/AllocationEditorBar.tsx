// components/targets/AllocationEditorBar.tsx
"use client";

import * as React from "react";
import { useBudgetStore } from "@/lib/store";
import type { Allocation } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function AllocationEditorBar({
                                                onClose,
                                            }: {
    onClose: () => void;
}) {
    const current = useBudgetStore((s) => s.allocations);
    const setAllocations = useBudgetStore((s) => s.setAllocations);
    const [draft, setDraft] = React.useState<Allocation[]>(current);

    const sum = React.useMemo(
        () => draft.reduce((s, a) => s + (Number(a.percent) || 0), 0),
        [draft]
    );
    const valid = Math.round(sum) === 100;

    function setPercent(idx: number, v: number[]) {
        setDraft((d) => {
            const next = [...d];
            next[idx] = { ...next[idx], percent: Math.round(v[0]) };
            return next;
        });
    }

    function apply() {
        if (!valid) return;
        setAllocations(draft);
        onClose();
    }

    return (
        <div className="mt-8 flex w-full items-center justify-center">
            <div className="inline-flex w-full max-w-4xl flex-col gap-6">
                {draft.map((a, i) => (
                    <div key={a.category} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <Label className="text-sm">{a.category}</Label>
                            <span className="text-sm font-medium tabular-nums">{a.percent}%</span>
                        </div>
                        <Slider
                            value={[a.percent]}
                            min={0}
                            max={100}
                            step={1}
                            onValueChange={(v) => setPercent(i, v)}
                            className="w-full"
                        />
                    </div>
                ))}

                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <span className="text-muted-foreground">Total:</span>{" "}
                        <span className={`font-semibold ${valid ? "text-emerald-400" : "text-rose-400"}`}>
              {Math.round(sum)}%
            </span>
                    </div>

                    <div className="flex gap-2">
                        <Button type="button" variant="secondary" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="button" onClick={apply} disabled={!valid}>
                            Apply
                        </Button>
                    </div>
                </div>

                {!valid && (
                    <p className="text-sm text-rose-400">
                        To keep your plan balanced, the sum of all targets must be <strong>100%</strong>.
                        Adjust the sliders until it reaches 100%.
                    </p>
                )}
            </div>
        </div>
    );
}