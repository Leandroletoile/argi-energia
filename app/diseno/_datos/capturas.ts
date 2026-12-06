import fs from "node:fs";
import path from "node:path";

// Las capturas de la aplicación (capítulos 6 a 8) se añaden más tarde en public/diseno/screenshots/.
// Si el archivo existe al compilar, la página lo muestra; si no, deja un marco de «Captura pendiente».
export function rutaCaptura(archivo: string): string | null {
  const disco = path.join(process.cwd(), "public", "diseno", "screenshots", archivo);
  return fs.existsSync(disco) ? `/diseno/screenshots/${archivo}` : null;
}
