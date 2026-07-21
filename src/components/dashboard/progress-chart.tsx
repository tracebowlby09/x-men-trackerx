"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Era } from "@/types";

interface ProgressChartProps {
  data: { name: string; completed: number; total: number; color: string }[];
}

export function ProgressChart({ data }: ProgressChartProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
      <h3 className="text-lg font-semibold text-white">Progress by Era</h3>
      <div className="mt-4 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
            <XAxis
              dataKey="name"
              stroke="#525252"
              tick={{ fill: "#a3a3a3", fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#525252" tick={{ fill: "#a3a3a3", fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#171717", border: "1px solid #262626", borderRadius: "8px" }}
              labelStyle={{ color: "#fff" }}
              itemStyle={{ color: "#a3a3a3" }}
            />
            <Bar dataKey="total" fill="#262626" radius={[4, 4, 0, 0]} />
            <Bar dataKey="completed" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
