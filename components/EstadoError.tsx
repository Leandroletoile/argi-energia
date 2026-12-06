export default function EstadoError({ mensaje, onReintentar }: { mensaje: string; onReintentar: () => void }) {
  return (
    <div role="alert" className="space-y-2 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
      <p>{mensaje}</p>
      <button onClick={onReintentar} className="rounded-lg bg-bosque px-4 py-2 text-white">Reintentar</button>
    </div>
  );
}
