import { NextResponse } from "next/server";
import { diario, franjas, historico } from "@/lib/data";
import { debeFallar, retardo } from "@/lib/api";

// Consumo de los meses cerrados; el del mes en curso lo aporta el contador simulado
export async function GET(req: Request) {
  await retardo();
  if (debeFallar(req.url)) return NextResponse.json({ error: "Fallo simulado" }, { status: 500 });
  return NextResponse.json({ historico, diario, franjas });
}
