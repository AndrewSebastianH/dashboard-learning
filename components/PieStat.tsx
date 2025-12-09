"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import React from "react";

type Game = {
  title: string;
  hours: number;
};

export default function PlaytimePieChart({ games }: { games: Game[] }) {
  const totalHours = games.reduce((sum, g) => sum + g.hours, 0);

  const COLORS = [
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff8042",
    "#8dd1e1",
    "#a4de6c",
    "#d0ed57",
    "#ffc0cb",
  ];

  return (
    <div className="p-4 bg-gray-900 rounded-xl border border-gray-700">
      <div className="w-full h-64 relative">
        <ResponsiveContainer>
          <PieChart responsive>
            <Pie
              data={games}
              dataKey="hours"
              nameKey="title"
              innerRadius="70%"
              outerRadius="100%"
              paddingAngle={3}
              cursor="pointer"
            >
              {games.map((_, idx) => (
                <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, title) => [`${value} hours`, title]}
              contentStyle={{
                background: "#f2f2f2",
                border: "1px solid #333",
                borderRadius: "8px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold">{totalHours}h</span>
          <span className="text-s font-bold">Total Playtime</span>
        </div>
      </div>
    </div>
  );
}
