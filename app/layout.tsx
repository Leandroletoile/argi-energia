import type { Metadata } from "next";
import Estructura from "@/components/Estructura";
import "./globals.css";

export const metadata: Metadata = {
  title: "Argi Energia · Área de cliente",
  description: "Proyecto personal de demostración con datos ficticios",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Estructura>{children}</Estructura>
      </body>
    </html>
  );
}
