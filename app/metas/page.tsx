import { container } from "@/infrastructure/container";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarMetasConProgreso } from "@/features/metas/useCases";
import { ESTADOS_META } from "@/core";
import { Button } from "@/shared/ui/Button";
import { FieldWrap, Input, Select } from "@/shared/ui/Field";
import { Card, CardTitle } from "@/shared/ui/Card";
import { ProgressBar } from "@/shared/ui/ProgressBar";
import { Badge } from "@/shared/ui/Badge";
import { formatFecha, formatMonto } from "@/shared/format";
import { actualizarMetaAction, crearMetaAction } from "./actions";

export default async function MetasPage() {
  const [cuentas, metas] = await Promise.all([
    listarCuentasConSaldos(container.cuentas, container.transacciones),
    listarMetasConProgreso(container.metas, container.transacciones),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Metas de ahorro</h1>

      <Card className="max-w-2xl">
        <CardTitle>Nueva meta</CardTitle>
        <form action={crearMetaAction} className="grid grid-cols-2 gap-3">
          <FieldWrap label="Nombre">
            <Input name="nombre" required />
          </FieldWrap>
          <FieldWrap label="Cuenta">
            <Select name="cuentaId" required>
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Monto objetivo">
            <Input name="montoObjetivo" type="number" step="0.01" required />
          </FieldWrap>
          <FieldWrap label="Monto inicial (ya ahorrado)">
            <Input name="montoInicial" type="number" step="0.01" defaultValue={0} />
          </FieldWrap>
          <FieldWrap label="Aporte mensual plan (opcional)">
            <Input name="aportePlanMensual" type="number" step="0.01" />
          </FieldWrap>
          <FieldWrap label="Fecha de inicio">
            <Input name="fechaInicio" type="date" required />
          </FieldWrap>
          <div className="col-span-2">
            <Button type="submit">Crear meta</Button>
          </div>
        </form>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {metas.map((meta) => {
          const porcentaje = (meta.montoActual / meta.montoObjetivo) * 100;
          return (
            <Card key={meta.id}>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{meta.nombre}</h3>
                <Badge tono={meta.estado}>{meta.estado}</Badge>
              </div>
              <ProgressBar porcentaje={porcentaje} />
              <p className="mt-2 text-sm text-slate-600">
                {formatMonto(meta.montoActual)} de {formatMonto(meta.montoObjetivo)}
              </p>
              <p className="text-xs text-slate-400">Faltante: {formatMonto(meta.faltante)}</p>
              <p className="text-xs text-slate-400">
                Aporte mensual estimado: {formatMonto(meta.aporteMensualEstimado)}
              </p>
              <p className="text-xs text-slate-400">
                {meta.mesesFaltantes !== null
                  ? `${meta.mesesFaltantes} meses restantes · estimado ${formatFecha(meta.fechaEstimada!)}`
                  : "Sin aportes suficientes para estimar la fecha"}
              </p>
              <p className="text-xs text-slate-400">Inicio: {formatFecha(meta.fechaInicio)}</p>

              <details className="mt-3">
                <summary className="cursor-pointer text-sm text-slate-500">Editar</summary>
                <form action={actualizarMetaAction} className="mt-2 grid grid-cols-2 gap-2">
                  <input type="hidden" name="id" value={meta.id} />
                  <FieldWrap label="Nombre">
                    <Input name="nombre" defaultValue={meta.nombre} />
                  </FieldWrap>
                  <FieldWrap label="Cuenta">
                    <Select name="cuentaId" defaultValue={meta.cuentaId}>
                      {cuentas.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nombre}
                        </option>
                      ))}
                    </Select>
                  </FieldWrap>
                  <FieldWrap label="Monto objetivo">
                    <Input name="montoObjetivo" type="number" step="0.01" defaultValue={meta.montoObjetivo} />
                  </FieldWrap>
                  <FieldWrap label="Monto inicial">
                    <Input name="montoInicial" type="number" step="0.01" defaultValue={meta.montoInicial} />
                  </FieldWrap>
                  <FieldWrap label="Aporte mensual plan">
                    <Input
                      name="aportePlanMensual"
                      type="number"
                      step="0.01"
                      defaultValue={meta.aportePlanMensual ?? ""}
                    />
                  </FieldWrap>
                  <FieldWrap label="Estado">
                    <Select name="estado" defaultValue={meta.estado}>
                      {ESTADOS_META.map((e) => (
                        <option key={e.value} value={e.value}>
                          {e.label}
                        </option>
                      ))}
                    </Select>
                  </FieldWrap>
                  <div className="col-span-2">
                    <Button type="submit" variant="secondary">
                      Guardar cambios
                    </Button>
                  </div>
                </form>
              </details>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
