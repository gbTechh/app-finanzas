import { NextResponse } from "next/server";
import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarTransacciones } from "@/features/transacciones/useCases";
import { formatFecha } from "@/shared/format";

function celda(valor: string | number): string {
  const texto = String(valor);
  return /[",\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}

export async function GET() {
  const [categorias, cuentas, transacciones] = await Promise.all([
    listarCategorias(container.categorias, true),
    listarCuentasConSaldos(container.cuentas, container.transacciones, true),
    listarTransacciones(container.transacciones),
  ]);

  const categoriaNombre = new Map(categorias.map((c) => [c.id, c.nombre]));
  const cuentaNombre = new Map(cuentas.map((c) => [c.id, c.nombre]));

  const encabezado = [
    "fecha",
    "concepto",
    "descripcion",
    "categoria",
    "tipo",
    "monto",
    "cuenta",
    "cuenta_destino",
    "estado",
  ];

  const filas = transacciones.map((t) =>
    [
      formatFecha(t.fecha),
      t.concepto,
      t.descripcion ?? "",
      categoriaNombre.get(t.categoriaId) ?? "",
      t.tipo,
      t.monto,
      cuentaNombre.get(t.cuentaId) ?? "",
      t.cuentaDestinoId ? cuentaNombre.get(t.cuentaDestinoId) ?? "" : "",
      t.estado,
    ]
      .map(celda)
      .join(","),
  );

  const csv = [encabezado.join(","), ...filas].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="transacciones.csv"`,
    },
  });
}
