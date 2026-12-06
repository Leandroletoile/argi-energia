import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function NoEncontrada() {
  return (
    <Card className="space-y-3 text-center">
      <p className="text-5xl font-bold text-lima" aria-hidden>404</p>
      <h1 className="text-2xl font-bold">No encontramos esta página</h1>
      <p>La dirección no existe o se movió.</p>
      <Link href="/" className="inline-block rounded-lg bg-bosque px-4 py-2 text-white">Volver al inicio</Link>
    </Card>
  );
}
