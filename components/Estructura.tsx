"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";

export default function Estructura({ children }: { children: React.ReactNode }) {
  const ruta = usePathname();
  if (ruta === "/entrar" || ruta === "/diseno") return <main id="contenido">{children}</main>;
  return (
    <div className="md:flex">
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <Nav />
      <div className="min-w-0 flex-1">
        <main id="contenido" tabIndex={-1} className="mx-auto max-w-6xl space-y-6 p-4 outline-none md:p-8">{children}</main>
        <footer className="p-6 text-center text-sm">Proyecto personal de demostración. Marca y datos ficticios. <Link href="/diseno" className="underline">Proceso de diseño</Link></footer>
      </div>
    </div>
  );
}
