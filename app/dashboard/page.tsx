import { container } from "@/infrastructure/container";
import { generarPendientesDelMes } from "@/features/recurrentes/useCases";
import { obtenerResumenDashboard } from "@/features/dashboard/useCases";
import { Card, CardTitle, StatTile } from "@/shared/ui/Card";
import { formatMonto } from "@/shared/format";
import { GastoPorCategoriaChart, IngresosVsGastosChart } from "./DashboardCharts";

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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Gasto por categoría (mes actual)</CardTitle>
          <GastoPorCategoriaChart datos={resumen.gastoPorCategoria} />
        </Card>
        <Card>
          <CardTitle>Ingresos vs. gastos (últimos 6 meses)</CardTitle>
          <IngresosVsGastosChart datos={resumen.ingresosVsGastos} />
        </Card>
      </div>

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
