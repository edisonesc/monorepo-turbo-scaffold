import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project B",
  description: "Project B standalone app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
