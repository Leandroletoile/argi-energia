"use client";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card className="space-y-3 text-center">
      <h1 className="text-2xl font-bold">Algo salió mal</h1>
      <p role="alert">No pudimos mostrar esta pantalla. Puedes intentarlo de nuevo.</p>
      <div className="flex justify-center gap-2">
        <button onClick={reset} className="rounded-lg bg-bosque px-4 py-2 text-white">Reintentar</button>
        <Link href="/" className="rounded-lg border px-4 py-2">Ir al inicio</Link>
      </div>
    </Card>
  );
}
