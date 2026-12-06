"use client";
import { ReceiptText } from "lucide-react";
import StatCard from "@/components/StatCard";
import { euros } from "@/lib/calculos";
import { totalPorPagar } from "@/lib/pagos";
import { useFacturas } from "@/lib/useFacturas";

export default function ResumenFactura() {
  const { lista, cargando, error } = useFacturas();
  if (cargando) return <StatCard label="Última factura" valor="Cargando…" Icon={ReceiptText} />;
  if (error || !lista.length) return <StatCard label="Última factura" valor="No disponible" detalle="Reintenta desde Facturas" Icon={ReceiptText} />;
  const deuda = totalPorPagar(lista);
  return (
    <StatCard label="Última factura" valor={lista[0].estado}
      detalle={`${euros(lista[0].importe)} · ${deuda ? `por pagar: ${euros(deuda)}` : "estás al día"}`} Icon={ReceiptText} />
  );
}
