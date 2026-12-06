import { NextResponse } from "next/server";
import { facturasHistoricas } from "@/lib/facturacion";
import { historico, suministro, tarifas } from "@/lib/data";
import { LECTURA_INICIAL } from "@/lib/lecturas";
import { debeFallar, retardo } from "@/lib/api";

// Facturas de los meses cerrados con el contrato inicial; el estado y las nuevas facturas se calculan en el cliente
export async function GET(req: Request) {
  await retardo();
  if (debeFallar(req.url)) return NextResponse.json({ error: "Fallo simulado" }, { status: 500 });
  const tarifa = tarifas.find((t) => t.nombre === suministro.tarifa) ?? tarifas[0];
  return NextResponse.json(facturasHistoricas(historico, tarifa, suministro.potencia, LECTURA_INICIAL.valor));
}
