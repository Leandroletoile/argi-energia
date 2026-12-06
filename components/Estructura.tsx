"use client";
import { usePathname } from "next/navigation";
import Nav from "@/components/Nav";

export default function Estructura({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  if (ruta === "/entrar") return <main>{children}</main>;
  return (
    <div className="md:flex">
      <Nav />
      <div className="min-w-0 flex-1">
        <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">{children}</main>
        <footer className="p-6 text-center text-sm">Proyecto personal de demostración. Marca y datos ficticios.</footer>
      </div>
    </div>
  );
}
