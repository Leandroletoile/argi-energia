"use client";
import { useRouter } from "next/navigation";
import { COOKIE, VALOR } from "@/lib/sesion";

export default function Entrar() {
  const router = useRouter();

  function entrar() {
    const seguro = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${COOKIE}=${VALOR}; path=/; max-age=86400; samesite=lax${seguro}`;
    router.push("/");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bosque p-4 text-white">
      <img src="/brand/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-bosque/20" />
      <section className="relative w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-bosque/80 p-8 text-center backdrop-blur">
        <img src="/brand/logo.svg" alt="Argi Energia" width={170} height={44} className="mx-auto" />
        <h1 className="text-2xl font-semibold">Área de cliente</h1>
        <p className="text-sm text-white/80">Consulta tu consumo, compara tarifas y gestiona tus facturas.</p>
        <button onClick={entrar} className="w-full rounded-lg bg-lima px-4 py-3 font-semibold text-bosque">Entrar como cliente demo</button>
        <p className="text-xs text-white/60">Acceso de demostración: no hay usuarios ni contraseñas, y todos los datos son ficticios.</p>
      </section>
    </div>
  );
}
