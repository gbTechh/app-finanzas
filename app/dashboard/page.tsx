import Link from "next/link";
import { container } from "@/infrastructure/container";
import { generarPendientesDelMes } from "@/features/recurrentes/useCases";
import { obtenerResumenDashboard } from "@/features/dashboard/useCases";
import { Card, CardTitle, StatTile } from "@/shared/ui/Card";
import { Table, td, th } from "@/shared/ui/Table";
import { formatMonto } from "@/shared/format";
import { GastoPorCategoriaChart, IngresoPorCategoriaChart, IngresosVsGastosChart } from "./DashboardCharts";

export default async function DashboardPage() {
  await generarPendientesDelMes(container.plantillas, container.transacciones);

  const resumen = await obtenerResumenDashboard(container);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Saldo total" value={formatMonto(resumen.saldoTotal)} />
        <StatTile label="Comprometido" value={formatMonto(resumen.comprometidoTotal)} />
        <StatTile
          label="Metas activas"
          value={String(resumen.metasActivas)}
          hint={`Faltan ${formatMonto(resumen.metasFaltanteTotal)} en total`}
        />
        <StatTile label="Deuda pendiente" value={formatMonto(resumen.deudaSaldoTotal)} />
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <CardTitle>Cuentas</CardTitle>
          <Link href="/configuracion/cuentas" className="text-xs text-slate-500 underline">
            Ver todas / editar
          </Link>
        </div>
        <Table>
          <thead>
            <tr>
              <th className={th}>Nombre</th>
              <th className={th}>Saldo actual</th>
              <th className={th}>Comprometido</th>
              <th className={th}>Disponible</th>
            </tr>
          </thead>
          <tbody>
            {resumen.cuentas.map((cuenta) => (
              <tr key={cuenta.id}>
                <td className={td}>{cuenta.nombre}</td>
                <td className={td}>{formatMonto(cuenta.saldoActual)}</td>
                <td className={td}>{formatMonto(cuenta.saldoComprometido)}</td>
                <td className={td}>{formatMonto(cuenta.saldoDisponible)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-2 text-xs text-slate-400">
          Para ver el historial de movimientos de una cuenta, usa el botón 📈 flotante.
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Gasto por categoría (mes actual)</CardTitle>
          <GastoPorCategoriaChart datos={resumen.gastoPorCategoria} />
        </Card>
        <Card>
          <CardTitle>Ingreso por categoría (mes actual)</CardTitle>
          <IngresoPorCategoriaChart datos={resumen.ingresoPorCategoria} />
        </Card>
      </div>

      <Card>
        <CardTitle>Ingresos vs. gastos (últimos 6 meses)</CardTitle>
        <IngresosVsGastosChart datos={resumen.ingresosVsGastos} />
      </Card>

      <Card>
        <CardTitle>Presupuesto del mes</CardTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile label="Presupuestado" value={formatMonto(resumen.presupuestoDelMes.totalPresupuestado)} />
          <StatTile label="Ejecutado" value={formatMonto(resumen.presupuestoDelMes.totalEjecutado)} />
          <StatTile label="Programado" value={formatMonto(resumen.presupuestoDelMes.totalComprometido)} />
          <StatTile label="Disponible" value={formatMonto(resumen.presupuestoDelMes.totalDisponible)} />
        </div>
      </Card>
    </div>
  );
}
