import { writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { prisma } from "@/infrastructure/db";

const FIRMA_SQLITE = "SQLite format 3\0";

export async function POST(request: Request) {
  const formData = await request.formData();
  const archivo = formData.get("archivo");

  if (!(archivo instanceof File) || archivo.size === 0) {
    return NextResponse.redirect(
      new URL("/configuracion/datos?restaurar=sin-archivo", request.url),
      303,
    );
  }

  const bytes = Buffer.from(await archivo.arrayBuffer());
  const firma = bytes.subarray(0, 16).toString("latin1");

  if (firma !== FIRMA_SQLITE) {
    return NextResponse.redirect(
      new URL("/configuracion/datos?restaurar=formato-invalido", request.url),
      303,
    );
  }

  // El cliente de Prisma mantiene una conexión abierta al archivo: hay que
  // soltarla antes de reemplazarlo y volver a conectar después, si no la app
  // seguiría leyendo/escribiendo sobre el archivo viejo ya reemplazado.
  await prisma.$disconnect();
  const rutaDb = path.join(process.cwd(), "prisma", "dev.db");
  await writeFile(rutaDb, bytes);
  await prisma.$connect();

  return NextResponse.redirect(new URL("/configuracion/datos?restaurar=ok", request.url), 303);
}
