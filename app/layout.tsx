import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Argi Energia · Área de cliente",
  description: "Proyecto personal de demostración con datos ficticios",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="md:flex">
        <Nav />
        <div className="min-w-0 flex-1">
          <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">{children}</main>
          <footer className="p-6 text-center text-sm">Proyecto personal de demostración. Marca y datos ficticios.</footer>
        </div>
      </body>
    </html>
  );
}
