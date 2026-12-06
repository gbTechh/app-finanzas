import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import { prisma } from "@/infrastructure/db";
import { rutaArchivoDb } from "@/shared/dbPath";

const FIRMA_SQLITE = "SQLite format 3\0";

/**
 * Detrás de un reverse proxy (Coolify/Traefik), `request.url` refleja el host
 * interno del contenedor (localhost:3000), no el dominio público real. Los
 * headers que pone el proxy sí traen el dominio correcto.
 */
function origenPublico(request: Request): string {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : request.url;
}

export async function POST(request: Request) {
  const origen = origenPublico(request);
  const formData = await request.formData();
  const archivo = formData.get("archivo");

  if (!(archivo instanceof File) || archivo.size === 0) {
    return NextResponse.redirect(
      new URL("/configuracion/datos?restaurar=sin-archivo", origen),
      303,
    );
  }

  const bytes = Buffer.from(await archivo.arrayBuffer());
  const firma = bytes.subarray(0, 16).toString("latin1");

  if (firma !== FIRMA_SQLITE) {
    return NextResponse.redirect(
      new URL("/configuracion/datos?restaurar=formato-invalido", origen),
      303,
    );
  }

  // El cliente de Prisma mantiene una conexión abierta al archivo: hay que
  // soltarla antes de reemplazarlo y volver a conectar después, si no la app
  // seguiría leyendo/escribiendo sobre el archivo viejo ya reemplazado.
  await prisma.$disconnect();
  await writeFile(rutaArchivoDb(), bytes);
  await prisma.$connect();

  return NextResponse.redirect(new URL("/configuracion/datos?restaurar=ok", origen), 303);
}
