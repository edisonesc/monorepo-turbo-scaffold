"use client";

import React, { useState } from "react";
import { Button, Header } from "@repo/core";

const stats = [
  { label: "Total Users", value: "12,430" },
  { label: "Active Sessions", value: "843" },
  { label: "Revenue (MRR)", value: "$48,200" },
  { label: "Churn Rate", value: "2.1%" },
];

export function ProjectBDashboardScreen() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Project B"
        navItems={[
          { label: "Dashboard", href: "/project-b" },
          { label: "Users", href: "/project-b/users" },
        ]}
        actions={
          <>
            <Button variant="ghost" size="sm">Export</Button>
            <Button size="sm">New Report</Button>
          </>
        }
      />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex rounded-md border border-gray-200 bg-white overflow-hidden">
            {(["7d", "30d", "90d"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={[
                  "px-4 py-1.5 text-sm font-medium transition-colors",
                  period === p
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-50",
                ].join(" ")}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Activity Overview</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <div className="mt-4 h-48 flex items-end gap-2">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-blue-200"
                style={{ height: `${30 + Math.round(Math.random() * 70)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-400">
            <span>Jan</span>
            <span>Dec</span>
          </div>
        </div>
      </main>
    </div>
  );
}
