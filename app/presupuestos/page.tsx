import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { obtenerPresupuestoDelMes } from "@/features/presupuestos/useCases";
import { periodoActual } from "@/shared/period";
import { Button } from "@/shared/ui/Button";
import { FieldWrap, Input, Select } from "@/shared/ui/Field";
import { Card, CardTitle, StatTile } from "@/shared/ui/Card";
import { ProgressBar } from "@/shared/ui/ProgressBar";
import { formatMonto } from "@/shared/format";
import { guardarLineaAction, duplicarMesAnteriorAction } from "./actions";

export default async function PresupuestosPage(props: PageProps<"/presupuestos">) {
  const sp = await props.searchParams;
  const periodo = (Array.isArray(sp.periodo) ? sp.periodo[0] : sp.periodo) || periodoActual();

  const [categorias, resumen] = await Promise.all([
    listarCategorias(container.categorias),
    obtenerPresupuestoDelMes(container.presupuestos, container.categorias, container.transacciones, periodo),
  ]);

  const categoriasConLinea = new Set(resumen.lineas.map((l) => l.categoriaId));
  const categoriasSinLinea = categorias.filter((c) => !categoriasConLinea.has(c.id));

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Presupuesto mensual</h1>

      <Card className="max-w-xs">
        <form className="flex items-end gap-2" method="get">
          <FieldWrap label="Mes">
            <Input type="month" name="periodo" defaultValue={periodo} />
          </FieldWrap>
          <Button type="submit" variant="secondary">
            Ver
          </Button>
        </form>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Presupuestado" value={formatMonto(resumen.totalPresupuestado)} />
        <StatTile label="Ejecutado" value={formatMonto(resumen.totalEjecutado)} />
        <StatTile label="Programado" value={formatMonto(resumen.totalComprometido)} />
        <StatTile label="Disponible" value={formatMonto(resumen.totalDisponible)} />
      </div>

      <form action={duplicarMesAnteriorAction}>
        <input type="hidden" name="periodo" value={periodo} />
        <Button type="submit" variant="secondary">
          Copiar presupuesto del mes anterior
        </Button>
      </form>

      <Card>
        <CardTitle>Líneas del presupuesto — {periodo}</CardTitle>
        <div className="flex flex-col gap-3">
          {resumen.lineas.map((linea) => {
            const porcentaje =
              linea.montoPresupuestado > 0
                ? (linea.montoEjecutado / linea.montoPresupuestado) * 100
                : 0;
            return (
              <div key={linea.id} className="border-b border-slate-100 pb-3 last:border-0">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{linea.categoriaNombre}</span>
                  <span className="text-slate-500">
                    {formatMonto(linea.montoEjecutado)} / {formatMonto(linea.montoPresupuestado)}
                  </span>
                </div>
                <ProgressBar
                  porcentaje={porcentaje}
                  color={porcentaje > 100 ? "bg-red-500" : "bg-slate-900"}
                />
                {linea.montoComprometido > 0 ? (
                  <p className="mt-1 text-xs text-amber-600">
                    + {formatMonto(linea.montoComprometido)} programado
                  </p>
                ) : null}
                <form action={guardarLineaAction} className="mt-2 flex items-center gap-2">
                  <input type="hidden" name="periodo" value={periodo} />
                  <input type="hidden" name="categoriaId" value={linea.categoriaId} />
                  <Input
                    name="montoPresupuestado"
                    type="number"
                    step="0.01"
                    defaultValue={linea.montoPresupuestado}
                    className="w-32"
                  />
                  <Button type="submit" variant="ghost">
                    Actualizar
                  </Button>
                </form>
              </div>
            );
          })}
        </div>
      </Card>

      {categoriasSinLinea.length > 0 ? (
        <Card>
          <CardTitle>Agregar categoría al presupuesto</CardTitle>
          <form action={guardarLineaAction} className="flex items-end gap-2">
            <input type="hidden" name="periodo" value={periodo} />
            <FieldWrap label="Categoría">
              <Select name="categoriaId">
                {categoriasSinLinea.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </Select>
            </FieldWrap>
            <FieldWrap label="Monto presupuestado">
              <Input name="montoPresupuestado" type="number" step="0.01" defaultValue={0} />
            </FieldWrap>
            <Button type="submit">Agregar</Button>
          </form>
        </Card>
      ) : null}
    </div>
  );
}
