"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { COOKIE } from "@/lib/sesion";
import { Gauge, LineChart, Scale, ReceiptText, Leaf, UserRound, PenTool, Wrench, PlugZap, Menu, X, LogOut } from "lucide-react";

const links = [
  { href: "/", label: "Inicio", Icon: Gauge },
  { href: "/consumo", label: "Mi consumo", Icon: LineChart },
  { href: "/comparador", label: "Tarifas", Icon: Scale },
  { href: "/facturas", label: "Facturas", Icon: ReceiptText },
  { href: "/lecturas", label: "Lectura y potencia", Icon: PlugZap },
  { href: "/averias", label: "Averías", Icon: Wrench },
  { href: "/eficiencia", label: "Eficiencia", Icon: Leaf },
  { href: "/cuenta", label: "Mi cuenta", Icon: UserRound },
  { href: "/diseno", label: "Diseño", Icon: PenTool },
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const salir = () => {
    document.cookie = `${COOKIE}=; path=/; max-age=0`;
    router.push("/entrar");
    router.refresh();
  };
  const [abierto, setAbierto] = useState(false);

  // Cierra el menú al cambiar de página o al pulsar Escape
  useEffect(() => { setAbierto(false); }, [path]);
  useEffect(() => {
    const cerrar = (e: KeyboardEvent) => { if (e.key === "Escape") setAbierto(false); };
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, []);

  return (
    <header className="bg-bosque text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
      <nav aria-label="Principal" className="p-4">
        <div className="flex items-center justify-between">
          <Link href="/"><img src="/brand/logo.svg" alt="Argi Energia, ir al inicio" width={140} height={36} /></Link>
          <button onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="menu-principal"
            className="rounded-lg p-2 hover:bg-white/10 md:hidden">
            {abierto ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
        <ul id="menu-principal" className={`mt-4 flex-col gap-1 ${abierto ? "flex" : "hidden"} md:flex`}>
          {links.map(({ href, label, Icon }) => (
            <li key={href}>
              <Link href={href} aria-current={path === href ? "page" : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition ${path === href ? "bg-lima font-semibold text-bosque" : "hover:bg-white/10"}`}>
                <Icon size={18} aria-hidden /> {label}
              </Link>
            </li>
          ))}
          <li>
            <button onClick={salir} className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm hover:bg-white/10">
              <LogOut size={18} aria-hidden /> Salir
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
