import FormularioContrato from "@/components/FormularioContrato";

export default async function Contratar({ searchParams }: { searchParams: Promise<{ tarifa?: string; kwh?: string; potencia?: string }> }) {
  const { tarifa, kwh, potencia } = await searchParams;
  return <FormularioContrato tarifaInicial={tarifa} kwhInicial={Number(kwh)} potenciaInicial={Number(potencia)} />;
}
