import { Card } from "@/components/ui/Card";

const terminos = [
  { termino: "kWh (energía)", texto: "Lo que consumes: una bombilla de 1.000 W encendida una hora gasta 1 kWh. No se contrata; se mide con el contador y se paga después según el precio de tu tarifa." },
  { termino: "kW (potencia)", texto: "Lo que puedes usar a la vez: horno, termo y lavadora encendidos juntos suman kW. Se contrata un valor fijo y se paga cada mes, aunque no lo uses entero. Si lo superas, en la vida real salta el limitador (ICP)." },
  { termino: "Tarifa", texto: "El plan con los precios: cuánto cuesta cada kWh y cada kW al día. Cambiar de tarifa no cambia cuánto consumes, solo lo que pagas por ello." },
  { termino: "Punta, llano y valle", texto: "Las franjas del día. Punta (10 a 14 h y 18 a 22 h entre semana) es lo más caro; valle (de 0 a 8 h y fines de semana) es lo más barato." },
];

export default function Glosario({ titulo = "Guía rápida: kW, kWh y tarifa" }: { titulo?: string }) {
  return (
    <Card>
      <details>
        <summary className="cursor-pointer font-semibold">{titulo}</summary>
        <dl className="mt-3 space-y-3 text-sm">
          {terminos.map((t) => (
            <div key={t.termino}><dt className="font-semibold">{t.termino}</dt><dd>{t.texto}</dd></div>
          ))}
        </dl>
        <p className="mt-3 text-xs">En la factura: energía (kWh × precio) + potencia (kW × precio × días) + impuestos. Todos los valores son de demostración.</p>
      </details>
    </Card>
  );
}
