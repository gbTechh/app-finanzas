import { ReactNode } from "react";
import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarTransacciones } from "@/features/transacciones/useCases";
import { CuentaTimelinePanel, MovimientoPanel } from "@/shared/ui/CuentaTimelinePanel";
import { TabBar } from "./TabBar";

export default async function TransaccionesLayout({ children }: { children: ReactNode }) {
  const [cuentas, categorias, transacciones] = await Promise.all([
    listarCuentasConSaldos(container.cuentas, container.transacciones),
    listarCategorias(container.categorias, true),
    listarTransacciones(container.transacciones),
  ]);

  const categoriaNombre = new Map(categorias.map((c) => [c.id, c.nombre]));

  const movimientos: MovimientoPanel[] = transacciones.map((t) => ({
    id: t.id,
    concepto: t.concepto,
    categoria: categoriaNombre.get(t.categoriaId) ?? "—",
    tipo: t.tipo,
    monto: t.monto,
    cuentaId: t.cuentaId,
    cuentaDestinoId: t.cuentaDestinoId,
    estado: t.estado,
    fechaISO: t.fecha.toISOString(),
  }));

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-slate-900">Transacciones</h1>
      <TabBar />
      {children}
      <CuentaTimelinePanel
        cuentas={cuentas.map((c) => ({
          id: c.id,
          nombre: c.nombre,
          saldoActual: c.saldoActual,
          saldoComprometido: c.saldoComprometido,
          saldoDisponible: c.saldoDisponible,
        }))}
        movimientos={movimientos}
      />
    </div>
  );
}
