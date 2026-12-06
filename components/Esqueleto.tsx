export default function Esqueleto({ filas = 4 }: { filas?: number }) {
  return (
    <div role="status" aria-label="Cargando" className="animate-pulse space-y-3 rounded-2xl border border-black/5 bg-white p-5">
      {Array.from({ length: filas }, (_, i) => <div key={i} className="h-6 rounded bg-slate-200" style={{ width: `${100 - i * 12}%` }} />)}
    </div>
  );
}
