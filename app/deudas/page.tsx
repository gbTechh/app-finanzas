import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarDeudasConProgreso } from "@/features/deudas/useCases";
import { ESTADOS_DEUDA } from "@/core";
import { Button } from "@/shared/ui/Button";
import { FieldWrap, Input, Select } from "@/shared/ui/Field";
import { Card, CardTitle } from "@/shared/ui/Card";
import { ProgressBar } from "@/shared/ui/ProgressBar";
import { Badge } from "@/shared/ui/Badge";
import { aInputDate, formatFecha, formatMonto } from "@/shared/format";
import { actualizarDeudaAction, crearDeudaAction } from "./actions";

export default async function DeudasPage() {
  const [categorias, cuentas, deudas] = await Promise.all([
    listarCategorias(container.categorias),
    listarCuentasConSaldos(container.cuentas, container.transacciones),
    listarDeudasConProgreso(container.deudas, container.transacciones),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Deudas</h1>

      <Card className="max-w-2xl">
        <CardTitle>Nueva deuda</CardTitle>
        <form action={crearDeudaAction} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <FieldWrap label="Concepto">
            <Input name="concepto" required />
          </FieldWrap>
          <FieldWrap label="Categoría">
            <Select name="categoriaId" required>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Cuenta de pago">
            <Select name="cuentaId" required>
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Saldo inicial">
            <Input name="saldoInicial" type="number" step="0.01" required />
          </FieldWrap>
          <FieldWrap label="Tasa anual (%)">
            <Input name="tasaAnual" type="number" step="0.01" defaultValue={0} />
          </FieldWrap>
          <FieldWrap label="Cuota">
            <Input name="cuota" type="number" step="0.01" required />
          </FieldWrap>
          <FieldWrap label="Cuotas totales">
            <Input name="cuotasTotales" type="number" required />
          </FieldWrap>
          <FieldWrap label="Fecha de inicio">
            <Input name="fechaInicio" type="date" required />
          </FieldWrap>
          <FieldWrap label="Fin estimado">
            <Input name="fechaFinEstimada" type="date" required />
          </FieldWrap>
          <div className="col-span-2 sm:col-span-3">
            <Button type="submit">Crear deuda</Button>
          </div>
        </form>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {deudas.map((deuda) => {
          const porcentaje = (deuda.cuotasPagadas / deuda.cuotasTotales) * 100;
          return (
            <Card key={deuda.id}>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{deuda.concepto}</h3>
                <Badge tono={deuda.estado}>{deuda.estado}</Badge>
              </div>
              <ProgressBar porcentaje={porcentaje} />
              <p className="mt-2 text-sm text-slate-600">
                {deuda.cuotasPagadas} / {deuda.cuotasTotales} cuotas pagadas
                ({deuda.cuotasRestantes} restantes)
              </p>
              <p className="text-xs text-slate-400">Saldo actual: {formatMonto(deuda.saldoActual)}</p>
              <p className="text-xs text-slate-400">Cuota: {formatMonto(deuda.cuota)} · Tasa anual: {deuda.tasaAnual}%</p>
              <p className="text-xs text-slate-400">
                {formatFecha(deuda.fechaInicio)} → {formatFecha(deuda.fechaFinEstimada)}
              </p>

              <details className="mt-3">
                <summary className="cursor-pointer text-sm text-slate-500">Editar</summary>
                <form action={actualizarDeudaAction} className="mt-2 grid grid-cols-2 gap-2">
                  <input type="hidden" name="id" value={deuda.id} />
                  <FieldWrap label="Concepto">
                    <Input name="concepto" defaultValue={deuda.concepto} />
                  </FieldWrap>
                  <FieldWrap label="Categoría">
                    <Select name="categoriaId" defaultValue={deuda.categoriaId}>
                      {categorias.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nombre}
                        </option>
                      ))}
                    </Select>
                  </FieldWrap>
                  <FieldWrap label="Cuenta de pago">
                    <Select name="cuentaId" defaultValue={deuda.cuentaId}>
                      {cuentas.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nombre}
                        </option>
                      ))}
                    </Select>
                  </FieldWrap>
                  <FieldWrap label="Saldo inicial">
                    <Input name="saldoInicial" type="number" step="0.01" defaultValue={deuda.saldoInicial} />
                  </FieldWrap>
                  <FieldWrap label="Tasa anual (%)">
                    <Input name="tasaAnual" type="number" step="0.01" defaultValue={deuda.tasaAnual} />
                  </FieldWrap>
                  <FieldWrap label="Cuota">
                    <Input name="cuota" type="number" step="0.01" defaultValue={deuda.cuota} />
                  </FieldWrap>
                  <FieldWrap label="Cuotas totales">
                    <Input name="cuotasTotales" type="number" defaultValue={deuda.cuotasTotales} />
                  </FieldWrap>
                  <FieldWrap label="Fecha de inicio">
                    <Input name="fechaInicio" type="date" defaultValue={aInputDate(deuda.fechaInicio)} />
                  </FieldWrap>
                  <FieldWrap label="Fin estimado">
                    <Input
                      name="fechaFinEstimada"
                      type="date"
                      defaultValue={aInputDate(deuda.fechaFinEstimada)}
                    />
                  </FieldWrap>
                  <FieldWrap label="Estado">
                    <Select name="estado" defaultValue={deuda.estado}>
                      {ESTADOS_DEUDA.map((e) => (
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
