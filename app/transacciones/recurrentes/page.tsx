import { container } from "@/infrastructure/container";
import { listarPlantillas } from "@/features/recurrentes/useCases";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { TIPOS_TRANSACCION } from "@/core";
import { Button } from "@/shared/ui/Button";
import { Input, Select, FieldWrap } from "@/shared/ui/Field";
import { Card, CardTitle } from "@/shared/ui/Card";
import { Table, td, th } from "@/shared/ui/Table";
import { formatMonto } from "@/shared/format";
import { alternarPlantillaAction, crearPlantillaAction } from "./actions";

export default async function RecurrentesPage() {
  const [plantillas, categorias, cuentas] = await Promise.all([
    listarPlantillas(container.plantillas),
    listarCategorias(container.categorias),
    listarCuentasConSaldos(container.cuentas, container.transacciones),
  ]);

  const categoriaNombre = new Map(categorias.map((c) => [c.id, c.nombre]));
  const cuentaNombre = new Map(cuentas.map((c) => [c.id, c.nombre]));

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-slate-500">
        Programa aquí los gastos o ingresos que se repiten cada mes (alquiler, sueldo, suscripciones).
        Cada plantilla genera automáticamente un registro «Programado» el día indicado, la próxima
        vez que abras el Dashboard o Transacciones — no necesitas registrarla a mano cada vez.
      </p>

      <Card className="max-w-2xl">
        <CardTitle>Nueva plantilla</CardTitle>
        <form action={crearPlantillaAction} className="grid grid-cols-2 gap-3">
          <FieldWrap label="Concepto">
            <Input name="concepto" required />
          </FieldWrap>
          <FieldWrap label="Tipo">
            <Select name="tipo" defaultValue="GASTO_FIJO">
              {TIPOS_TRANSACCION.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </Select>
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
          <FieldWrap label="Cuenta">
            <Select name="cuentaId" required>
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Monto">
            <Input name="monto" type="number" step="0.01" required />
          </FieldWrap>
          <FieldWrap label="Día del mes">
            <Input name="diaDelMes" type="number" min={1} max={28} defaultValue={1} required />
          </FieldWrap>
          <FieldWrap label="Fecha de inicio">
            <Input name="fechaInicio" type="date" required />
          </FieldWrap>
          <div className="col-span-2">
            <Button type="submit">Agregar plantilla</Button>
          </div>
        </form>
      </Card>

      <Card>
        <CardTitle>Plantillas</CardTitle>
        <Table>
          <thead>
            <tr>
              <th className={th}>Concepto</th>
              <th className={th}>Tipo</th>
              <th className={th}>Categoría</th>
              <th className={th}>Cuenta</th>
              <th className={th}>Monto</th>
              <th className={th}>Día</th>
              <th className={th}>Estado</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {plantillas.map((p) => (
              <tr key={p.id}>
                <td className={td}>{p.concepto}</td>
                <td className={td}>{p.tipo}</td>
                <td className={td}>{categoriaNombre.get(p.categoriaId)}</td>
                <td className={td}>{cuentaNombre.get(p.cuentaId)}</td>
                <td className={td}>{formatMonto(p.monto)}</td>
                <td className={td}>{p.diaDelMes}</td>
                <td className={td}>{p.activo ? "Activa" : "Inactiva"}</td>
                <td className={td}>
                  <form action={alternarPlantillaAction.bind(null, p.id, !p.activo)}>
                    <Button type="submit" variant="ghost">
                      {p.activo ? "Desactivar" : "Activar"}
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
