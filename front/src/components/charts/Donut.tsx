// src/components/charts/Donut.tsx
"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useMemo } from "react";
import { useBudgetStore } from "@/lib/store";
import type { BudgetCategory } from "@/lib/types";

// paleta vibrante
const COLORS = [
    "#3b82f6", // blue-500
    "#22c55e", // green-500
    "#eab308", // yellow-500
    "#f97316", // orange-500
    "#ec4899", // pink-500
    "#8b5cf6", // violet-500
    "#06b6d4", // cyan-500
    "#f43f5e", // rose-500
];

type Slice = { name: BudgetCategory | string; value: number };

function CustomTooltip({
                           active,
                           payload,
                       }: {
    active?: boolean;
    payload?: any[];
}) {
    if (!active || !payload || !payload.length) return null;

    // Recharts fornece o nome em payload[0].name (ou payload[0].payload.name)
    const name: string =
        payload[0]?.name ?? payload[0]?.payload?.name ?? "—";

    return (
        <div
            style={{
                background: "hsl(var(--card))",
                color: "hsl(var(--card-foreground))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
                padding: "8px 10px",
                boxShadow:
                    "0 10px 25px -5px rgba(0,0,0,.45), 0 10px 10px -5px rgba(0,0,0,.35)",
                pointerEvents: "none",
                whiteSpace: "nowrap",
            }}
        >
            <div
                style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: ".02em",
                }}
            >
                {name}
            </div>
        </div>
    );
}

export default function Donut() {
    const allocations = useBudgetStore((s) => s.allocations);
    const spentByCategory = useBudgetStore((s) => s.spentByCategory);
    const totalSpent = useBudgetStore((s) => s.totalSpent)();

    const data: Slice[] = useMemo(() => {
        const base = allocations.map((a) => ({
            name: a.category,
            value: Math.max(0, spentByCategory(a.category)),
        }));
        // itens extras para ilustrar
        return [
            ...base,
            { name: "Investments", value: 350 },
            { name: "Travel", value: 780 },
        ];
    }, [allocations, spentByCategory]);

    return (
        <div className="relative h-72">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={70}
                        outerRadius={110}
                        stroke="transparent"
                        paddingAngle={2}
                    >
                        {data.map((entry, i) => (
                            <Cell key={`${entry.name}-${i}`} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>

                    {/* Tooltip só com o NOME da categoria */}
                    <Tooltip
                        content={<CustomTooltip />}
                        wrapperStyle={{ zIndex: 50 }}
                        cursor={{ fill: "transparent" }}
                        isAnimationActive={false}
                    />
                </PieChart>
            </ResponsiveContainer>

            {/* Center label (mantido) */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                <div className="text-center rounded-md px-2 py-1">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Total Spent
                    </div>
                    <div className="text-2xl font-semibold">${totalSpent.toLocaleString("en-US")}</div>
                </div>
            </div>
        </div>
    );
}