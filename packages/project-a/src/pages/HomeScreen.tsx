"use client";

import React from "react";
import { Button, Header } from "@repo/core";

export function ProjectAHomeScreen() {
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
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Welcome to Project A
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            A feature module demonstrating shared components from the core
            package.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button variant="secondary" size="lg">
              Learn More
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {["Analytics", "Reporting", "Automation"].map((feature) => (
            <div
              key={feature}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900">{feature}</h3>
              <p className="mt-2 text-sm text-gray-600">
                Powerful {feature.toLowerCase()} tools built for scale.
              </p>
              <div className="mt-4">
                <Button variant="ghost" size="sm">
                  Explore {feature}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
