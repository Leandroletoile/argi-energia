import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Cabecera() {
  return (
    <header className="bg-bosque text-niebla">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <img src="/brand/logo.svg" alt="Argi Energia" width={170} height={44} className="h-10 w-auto" />
        <Link href="/" className="inline-flex items-center gap-2 rounded-lg border-2 border-lima px-3 py-2 text-sm font-semibold text-lima focus-visible:outline-lima">
          <ArrowLeft aria-hidden="true" size={16} /> Volver al portal
        </Link>
      </div>
    </header>
  );
}
