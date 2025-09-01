// app/(dashboard)/dashboard/page.tsx
"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Donut from "@/components/charts/Donut";
import BudgetTable from "@/components/summary/BudgetTable";
import AllocationControls from "@/components/targets/AllocationControls";
import DashboardControls from "@/components/header/DashboardControls";
import TotalsBar from "@/components/summary/TotalsBar";
import TargetsReadOnly from "@/components/targets/TargetsReadOnly";
import AllocationEditorBar from "@/components/targets/AllocationEditorBar";

export default function DashboardPage() {
    const [editingTargets, setEditingTargets] = React.useState(false);
    return (
        <main className="page-px page-py">
            <div className="container-3xl">
                {/* Header */}
                <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Overview of your spending, budgets, and targets.
                        </p>
                    </div>
                    <DashboardControls />
                </header>

                {/* 25% | 50% | 25% em telas grandes */}
                <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_2fr_1fr]">
                    {/* Left: Expenses (25%) */}
                    <Card className="min-w-0 shadow-soft-lg">
                        <CardHeader>
                            <CardTitle>Expenses</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Donut />
                        </CardContent>
                    </Card>

                    {/* Middle: Summary (50%) */}
                    <Card className="min-w-0 shadow-soft-lg">
                        <CardHeader>
                            <CardTitle>Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="min-w-0 overflow-x-hidden">
                            <BudgetTable />
                        </CardContent>
                    </Card>

                    {/* Right: Targets (25%) */}
                    <Card className="min-w-0 shadow-soft-lg">
                        <CardHeader>
                            <CardTitle>Targets</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <TargetsReadOnly />
                        </CardContent>
                    </Card>
                </section>

                {/* Totais centralizados (fora das 3 colunas) */}
                <TotalsBar />
            </div>
        </main>
    );
}