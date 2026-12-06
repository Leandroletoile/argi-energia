import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mi consumo" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
