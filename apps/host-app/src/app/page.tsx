import Link from "next/link";
import { Button, Header } from "@repo/core";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header
        title="Host App"
        navItems={[
          { label: "Project A", href: "/project-a" },
          { label: "Project B", href: "/project-b" },
        ]}
      />

      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            Monorepo Host App
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            This app composes screens from Project A and Project B.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-gray-900">Project A</h2>
            <p className="mt-2 text-gray-600">
              Analytics, reporting, and automation tools.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/project-a">
                <Button className="w-full">Home Screen</Button>
              </Link>
              <Link href="/project-a/features">
                <Button variant="secondary" className="w-full">
                  Features Screen
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-gray-900">Project B</h2>
            <p className="mt-2 text-gray-600">
              Dashboard, user management, and insights.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/project-b">
                <Button className="w-full">Dashboard Screen</Button>
              </Link>
              <Link href="/project-b/users">
                <Button variant="secondary" className="w-full">
                  Users Screen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
