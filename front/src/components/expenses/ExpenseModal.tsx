// components/expenses/ExpenseModal.tsx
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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { BudgetCategory } from "@/lib/types";
import { useBudgetStore } from "@/lib/store";

const schema = z.object({
    name: z.string().min(1, "Required"),
    amount: z.coerce.number().positive("Must be greater than 0"),
    date: z.string().min(1, "Required"),
    note: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

type Props = {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    category: BudgetCategory;
};

export default function ExpenseModal({ open, onOpenChange, category }: Props) {
    const addExpense = useBudgetStore((s) => s.addExpense);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: "",
            amount: undefined as unknown as number,
            date: new Date().toISOString().slice(0, 10),
            note: "",
        },
    });

    function close() {
        onOpenChange(false);
        setTimeout(() => reset(), 150);
    }

    async function onSubmit(values: FormValues) {
        addExpense({
            name: values.name,
            category,
            amount: values.amount,
            date: values.date,
            note: values.note,
        });
        close();
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {/* Overlay opaco + blur leve */}
            <DialogOverlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />

            {/* Content com fundo sólido, ring e z-index alto */}
            <DialogContent
                className="
          z-[60] sm:max-w-md
          bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))]
          ring-1 ring-[hsl(var(--border))] shadow-soft-lg
        "
            >
                <DialogHeader>
                    <DialogTitle>Add Expense</DialogTitle>
                    <DialogDescription>
                        Add a new expense to <span className="font-medium">{category}</span>.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="e.g., Rent, Groceries..." {...register("name")} />
                        {errors.name && <p className="text-xs text-rose-400">{errors.name.message}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input id="amount" type="number" step="0.01" min="0" placeholder="0.00" {...register("amount")} />
                        {errors.amount && <p className="text-xs text-rose-400">{errors.amount.message}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="date">Date</Label>
                        <Input id="date" type="date" {...register("date")} />
                        {errors.date && <p className="text-xs text-rose-400">{errors.date.message}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="note">Note</Label>
                        <Textarea id="note" placeholder="Optional note..." rows={3} {...register("note")} />
                    </div>

                    <DialogFooter className="gap-2">
                        <Button type="button" variant="secondary" onClick={close}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            Add Expense
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}