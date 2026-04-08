"use client";

import React from "react";
import { Button, Header } from "@repo/core";

const features = [
  {
    id: 1,
    name: "Real-time Analytics",
    description: "Monitor your data streams with sub-second latency.",
    status: "Available",
  },
  {
    id: 2,
    name: "Custom Reports",
    description: "Build and schedule reports tailored to your needs.",
    status: "Available",
  },
  {
    id: 3,
    name: "AI Insights",
    description: "Automatically surface trends and anomalies.",
    status: "Beta",
  },
];

export function ProjectAFeaturesScreen() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Project A"
        navItems={[
          { label: "Home", href: "/project-a" },
          { label: "Features", href: "/project-a/features" },
        ]}
        actions={<Button variant="secondary" size="sm">Sign in</Button>}
      />

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Features</h1>
        <p className="mt-2 text-gray-600">
          Everything included in Project A.
        </p>

        <div className="mt-10 space-y-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-6 py-5 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                  <span
                    className={[
                      "rounded-full px-2 py-0.5 text-xs font-medium",
                      feature.status === "Beta"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-green-100 text-green-800",
                    ].join(" ")}
                  >
                    {feature.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
              <Button variant="secondary" size="sm">
                Try it
              </Button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
