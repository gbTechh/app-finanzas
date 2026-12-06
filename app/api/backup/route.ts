import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import { rutaArchivoDb } from "@/shared/dbPath";

export async function GET() {
  const bytes = await readFile(rutaArchivoDb());
  const fecha = new Date().toISOString().slice(0, 10);

  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="finanzas-backup-${fecha}.db"`,
    },
  });
}
