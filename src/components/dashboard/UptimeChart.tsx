"use client";

import { formatDate } from "@/lib/utils";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type UptimePoint = { date: string; uptimePercent: number };

const barColor = (uptimePercent: number) => {
  if (uptimePercent >= 99.9) return "var(--color-pulse)";
  if (uptimePercent >= 98) return "var(--color-amber)";
  return "var(--color-coral)";
};

export function UptimeChart({ data }: { data: UptimePoint[] }) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--color-line)" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tickLine={false}
            axisLine={false}
            interval={4}
            tick={{ fontSize: 10, fill: "var(--color-muted)", fontFamily: "var(--font-mono)" }}
          />
          <YAxis
            domain={[90, 100]}
            tickLine={false}
            axisLine={false}
            width={40}
            tick={{ fontSize: 10, fill: "var(--color-muted)", fontFamily: "var(--font-mono)" }}
            tickFormatter={(value: number) => `${value}%`}
          />
          <Tooltip
            cursor={{ fill: "var(--color-panel-raised)" }}
            contentStyle={{
              background: "var(--color-panel-raised)",
              border: "1px solid var(--color-line-strong)",
              borderRadius: 4,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "var(--color-ink)",
            }}
            labelFormatter={(value: string) => formatDate(value)}
            formatter={(value: number) => [`${value}%`, "Disponibilidade"]}
          />
          <Bar dataKey="uptimePercent" radius={[2, 2, 0, 0]} maxBarSize={12}>
            {data.map((entry) => (
              <Cell key={entry.date} fill={barColor(entry.uptimePercent)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
