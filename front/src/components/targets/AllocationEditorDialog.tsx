"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogOverlay,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useBudgetStore } from "@/lib/store";
import type { Allocation } from "@/lib/types";

export default function AllocationEditorDialog({
                                                   open,
                                                   onOpenChange,
                                               }: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
}) {
    const current = useBudgetStore((s) => s.allocations);
    const setAllocations = useBudgetStore((s) => s.setAllocations);
    const [draft, setDraft] = React.useState<Allocation[]>(current);
    const [locked, setLocked] = React.useState(false);

    const sum = React.useMemo(
        () => draft.reduce((s, a) => s + (Number(a.percent) || 0), 0),
        [draft]
    );

    // trava automaticamente quando bater 100
    React.useEffect(() => {
        if (Math.round(sum) === 100) setLocked(true);
        else if (locked && Math.round(sum) !== 100) setLocked(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sum]);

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
        onOpenChange(false);
    }

    function close() {
        onOpenChange(false);
        // reseta estado ao fechar
        setTimeout(() => {
            setDraft(current);
            setLocked(false);
        }, 150);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogOverlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
            <DialogContent className="z-[60] sm:max-w-lg bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))] ring-1 ring-[hsl(var(--border))] shadow-soft-lg">
                <DialogHeader>
                    <DialogTitle>Edit Targets</DialogTitle>
                    <DialogDescription>
                        Adjust the sliders until the total equals 100%.
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-4 space-y-6">
                    {draft.map((a, i) => (
                        <div key={a.category} className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <Label className="text-sm">{a.category}</Label>
                                <span className="text-sm font-medium tabular-nums">
                  {a.percent}%
                </span>
                            </div>
                            <Slider
                                value={[a.percent]}
                                min={0}
                                max={100}
                                step={1}
                                onValueChange={(v) => setPercent(i, v)}
                                disabled={locked}
                            />
                        </div>
                    ))}

                    {/* Total + ações */}
                    <div className="flex items-center justify-between">
                        <div className="text-sm">
                            <span className="text-muted-foreground">Total: </span>
                            <span
                                className={
                                    valid
                                        ? "text-emerald-400 font-semibold"
                                        : "text-rose-400 font-semibold"
                                }
                            >
                {Math.round(sum)}%
              </span>
                        </div>

                        <div className="flex gap-2">
                            <Button type="button" variant="secondary" onClick={close}>
                                Cancel
                            </Button>
                            <Button type="button" onClick={apply} disabled={!valid}>
                                Apply
                            </Button>
                        </div>
                    </div>

                    {/* Mensagens amigáveis */}
                    {locked ? (
                        <p className="text-sm text-emerald-300/90">
                            Perfect! Your plan is balanced at <strong>100%</strong>. If you’d
                            like to tweak it, click{" "}
                            <button
                                type="button"
                                className="underline decoration-dotted underline-offset-4 text-primary"
                                onClick={() => setLocked(false)}
                            >
                                Edit again
                            </button>{" "}
                            to unlock the sliders.
                        </p>
                    ) : !valid ? (
                        <p className="text-sm text-rose-400">
                            To keep your plan balanced, the sum must be exactly{" "}
                            <strong>100%</strong>. Adjust the sliders until it reaches 100%.
                        </p>
                    ) : null}
                </div>

                <DialogFooter />
            </DialogContent>
        </Dialog>
    );
}