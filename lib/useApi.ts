"use client";
import { useEffect, useState } from "react";

export function useApi<T>(ruta: string) {
  const [datos, setDatos] = useState<T | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const control = new AbortController();
    setCargando(true);
    setError("");
    // Si la página se abre con ?fallo=1, la petición también falla
    const forzar = new URLSearchParams(window.location.search).get("fallo") === "1";
    fetch(forzar ? `${ruta}?fallo=1` : ruta, { signal: control.signal })
      .then((r) => { if (!r.ok) throw new Error("respuesta no válida"); return r.json() as Promise<T>; })
      .then((d) => { if (!control.signal.aborted) setDatos(d); })
      .catch(() => { if (!control.signal.aborted) setError("No pudimos cargar los datos."); })
      .finally(() => { if (!control.signal.aborted) setCargando(false); });
    return () => control.abort();
  }, [ruta, intento]);

  return { datos, cargando, error, reintentar: () => setIntento((i) => i + 1) };
}
