"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gauge, LineChart, Scale, ReceiptText, Leaf, UserRound, PenTool, Wrench, PlugZap } from "lucide-react";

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
  return (
    <header className="bg-bosque text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0">
      <nav aria-label="Principal" className="p-4">
        <img src="/brand/logo.svg" alt="Argi Energia" width={140} height={36} />
        <ul className="mt-4 flex gap-1 overflow-x-auto md:flex-col">
          {links.map(({ href, label, Icon }) => (
            <li key={href}>
              <Link href={href} aria-current={path === href ? "page" : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition ${path === href ? "bg-lima font-semibold text-bosque" : "hover:bg-white/10"}`}>
                <Icon size={18} aria-hidden /> {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
