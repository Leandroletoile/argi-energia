import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function StatCard({ label, valor, detalle, Icon }: { label: string; valor: string; detalle?: string; Icon: LucideIcon }) {
  return (
    <Card>
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="rounded-lg bg-lima/15 p-2"><Icon size={18} aria-hidden /></span>
      </div>
      <p className="mt-2 text-2xl font-semibold">{valor}</p>
      {detalle && <p className="text-sm text-slate-600">{detalle}</p>}
    </Card>
  );
}
