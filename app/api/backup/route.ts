import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const rutaDb = path.join(process.cwd(), "prisma", "dev.db");
  const bytes = await readFile(rutaDb);
  const fecha = new Date().toISOString().slice(0, 10);

  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="finanzas-backup-${fecha}.db"`,
    },
  });
}
