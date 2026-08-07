"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ResponseSample } from "@/types";

export function ResponseChart({ data }: { data: ResponseSample[] }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id="responseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-pulse)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--color-pulse)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--color-line)" />
          <XAxis
            dataKey="hour"
            tickFormatter={(value: number) => `${value}h`}
            tickLine={false}
            axisLine={false}
            interval={3}
            tick={{ fontSize: 10, fill: "var(--color-muted)", fontFamily: "var(--font-mono)" }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 10, fill: "var(--color-muted)", fontFamily: "var(--font-mono)" }}
            tickFormatter={(value: number) => `${value}ms`}
          />
          <Tooltip
            contentStyle={{
              background: "var(--color-panel-raised)",
              border: "1px solid var(--color-line-strong)",
              borderRadius: 4,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "var(--color-ink)",
            }}
            labelFormatter={(value: number) => `${value}h atrás`}
            formatter={(value: number) => [`${value} ms`, "Tempo de resposta"]}
          />
          <Area
            type="monotone"
            dataKey="responseMs"
            stroke="var(--color-pulse)"
            strokeWidth={2}
            fill="url(#responseFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
