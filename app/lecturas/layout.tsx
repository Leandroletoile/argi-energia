import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contador y potencia" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
