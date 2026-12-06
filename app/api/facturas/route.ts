import { NextResponse } from "next/server";
import { facturas } from "@/lib/data";
import { debeFallar, retardo } from "@/lib/api";

export async function GET(req: Request) {
  await retardo();
  if (debeFallar(req.url)) return NextResponse.json({ error: "Fallo simulado" }, { status: 500 });
  return NextResponse.json(facturas);
}
