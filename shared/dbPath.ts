import path from "path";

/**
 * Resuelve la ruta real del archivo SQLite a partir de DATABASE_URL, en vez
 * de asumir "prisma/dev.db": en producción (ej. Coolify) apunta a un volumen
 * persistente distinto (ej. "file:/app/data/finanzas.db").
 */
export function rutaArchivoDb(): string {
  const url = process.env.DATABASE_URL ?? "file:./dev.db";
  const ruta = url.replace(/^file:/, "");
  return path.isAbsolute(ruta) ? ruta : path.join(process.cwd(), "prisma", ruta);
}
