// src/components/header/DashboardControls.tsx
"use client";

import * as React from "react";
import { format, setMonth, setYear } from "date-fns";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MONTHS = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December",
];

function MonthYearPicker({
                             value,
                             onChange,
                             onClose,
                             fromYear = 2015,
                             toYear = 2035,
                         }: {
    value: Date;
    onChange: (d: Date) => void;
    onClose: () => void;
    fromYear?: number;
    toYear?: number;
}) {
    const [year, setY] = React.useState(value.getFullYear());
    React.useEffect(() => setY(value.getFullYear()), [value]);

    const prev = () => setY((y) => Math.max(fromYear, y - 1));
    const next = () => setY((y) => Math.min(toYear, y + 1));

    return (
        <div
            className={cn(
                "w-[320px] select-none",
                "rounded-xl border border-[hsl(var(--border))]",
                "bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))] shadow-soft-lg"
            )}
        >
            {/* Header (ano) */}
            <div className="px-4 pt-3 pb-2 text-center text-sm font-medium">
                {year}
            </div>

            {/* Grid 12 meses */}
            <div className="grid grid-cols-3 gap-2 px-3 pb-3">
                {MONTHS.map((m, idx) => {
                    const isSelected =
                        value.getFullYear() === year && value.getMonth() === idx;
                    return (
                        <button
                            key={m}
                            type="button"
                            onClick={() => {
                                const d = setYear(setMonth(value, idx), year);
                                onChange(d);
                                onClose();
                            }}
                            className={cn(
                                "rounded-md px-3 py-2 text-sm",
                                "ring-1 ring-[hsl(var(--border))] bg-white/5 hover:bg-white/10",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                                isSelected &&
                                "bg-primary text-primary-foreground ring-transparent hover:bg-primary"
                            )}
                        >
                            {m}
                        </button>
                    );
                })}
            </div>

            {/* Nav no rodapé, centralizado */}
            <div className="flex items-center justify-center gap-6 pb-3">
                <button
                    type="button"
                    onClick={prev}
                    className="h-8 w-8 rounded-full grid place-content-center ring-1 ring-[hsl(var(--border))] hover:bg-white/5"
                    aria-label="Previous year"
                >
                    ‹
                </button>
                <button
                    type="button"
                    onClick={next}
                    className="h-8 w-8 rounded-full grid place-content-center ring-1 ring-[hsl(var(--border))] hover:bg-white/5"
                    aria-label="Next year"
                >
                    ›
                </button>
            </div>
        </div>
    );
}

export default function DashboardControls() {
    const [open, setOpen] = React.useState(false);
    const [month, setMonthDate] = React.useState<Date>(new Date());
    const monthlyIncome = 5000; // locked

    return (
        <div className="flex flex-wrap items-end gap-4">
            {/* Month picker (só meses/ano) */}
            <div className="flex min-w-[180px] flex-col gap-2">
                <Label className="text-sm">Month</Label>
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "w-[180px] justify-start text-left font-normal",
                                "bg-white/5 ring-1 ring-[hsl(var(--border))]"
                            )}
                        >
                            {format(month, "MMMM yyyy")}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent
                        align="start"
                        className="w-auto p-0 border-0 bg-transparent"
                    >
                        <MonthYearPicker
                            value={month}
                            onChange={setMonthDate}
                            onClose={() => setOpen(false)}
                            fromYear={2015}
                            toYear={2035}
                        />
                    </PopoverContent>
                </Popover>
            </div>

            {/* Monthly income (locked / readOnly) */}
            <div className="flex min-w-[100px] flex-col gap-2">
                <Label className="text-sm">Monthly Income</Label>
                <div className="relative">
                    <Input
                        type="text"
                        value={monthlyIncome.toLocaleString("en-US")}
                        readOnly
                        disabled
                        className={cn(
                            "w-[100px] cursor-not-allowed opacity-80",
                            "disabled:bg-white/5 disabled:text-foreground/70"
                        )}
                    />
                </div>
            </div>
        </div>
    );
}