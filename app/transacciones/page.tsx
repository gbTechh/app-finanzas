import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarDeudasConProgreso } from "@/features/deudas/useCases";
import { listarMetasConProgreso } from "@/features/metas/useCases";
import { generarPendientesDelMes } from "@/features/recurrentes/useCases";
import { listarTransacciones } from "@/features/transacciones/useCases";
import { ESTADOS_REGISTRO, TIPOS_TRANSACCION, TransactionFiltro } from "@/core";
import { Button } from "@/shared/ui/Button";
import { FieldWrap, Select } from "@/shared/ui/Field";
import { Badge } from "@/shared/ui/Badge";
import { Card, CardTitle } from "@/shared/ui/Card";
import { formatFecha, formatMonto } from "@/shared/format";
import Link from "next/link";
import { TransaccionForm } from "./TransaccionForm";
import { crearTransaccionAction, actualizarTransaccionAction, eliminarTransaccionAction } from "./actions";

export default async function TransaccionesPage(props: PageProps<"/transacciones">) {
  const sp = await props.searchParams;
  const unoDe = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

  await generarPendientesDelMes(container.plantillas, container.transacciones);

  const filtro: TransactionFiltro = {
    cuentaId: unoDe(sp.cuentaId) || undefined,
    categoriaId: unoDe(sp.categoriaId) || undefined,
    tipo: (unoDe(sp.tipo) as TransactionFiltro["tipo"]) || undefined,
    estado: (unoDe(sp.estado) as TransactionFiltro["estado"]) || undefined,
  };

  const [categorias, cuentas, deudas, metas, transacciones] = await Promise.all([
    listarCategorias(container.categorias),
    listarCuentasConSaldos(container.cuentas, container.transacciones),
    listarDeudasConProgreso(container.deudas, container.transacciones),
    listarMetasConProgreso(container.metas, container.transacciones),
    listarTransacciones(container.transacciones, filtro),
  ]);

  const categoriaNombre = new Map(categorias.map((c) => [c.id, c.nombre]));
  const cuentaNombre = new Map(cuentas.map((c) => [c.id, c.nombre]));

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardTitle>Nueva transacción</CardTitle>
        <p className="mb-3 text-xs text-slate-500">
          ¿El dinero para este gasto está en otra cuenta? Usa &quot;Transferir fondos
          automáticamente desde&quot; y se registra la transferencia y el gasto juntos, en un solo
          paso.
        </p>
        <TransaccionForm
          action={crearTransaccionAction}
          categorias={categorias}
          cuentas={cuentas}
          deudas={deudas}
          metas={metas}
          textoBoton="Registrar"
        />
      </Card>

      <Card>
        <CardTitle>Filtros</CardTitle>
        <form className="grid grid-cols-2 gap-3 sm:grid-cols-4" method="get">
          <FieldWrap label="Cuenta">
            <Select name="cuentaId" defaultValue={filtro.cuentaId ?? ""}>
              <option value="">Todas</option>
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Categoría">
            <Select name="categoriaId" defaultValue={filtro.categoriaId ?? ""}>
              <option value="">Todas</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Tipo">
            <Select name="tipo" defaultValue={filtro.tipo ?? ""}>
              <option value="">Todos</option>
              {TIPOS_TRANSACCION.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <FieldWrap label="Estado">
            <Select name="estado" defaultValue={filtro.estado ?? ""}>
              <option value="">Todos</option>
              {ESTADOS_REGISTRO.map((e) => (
                <option key={e.value} value={e.value}>
                  {e.label}
                </option>
              ))}
            </Select>
          </FieldWrap>
          <div className="col-span-2 sm:col-span-4">
            <Button type="submit" variant="secondary">
              Filtrar
            </Button>
          </div>
        </form>
      </Card>

      <div className="flex flex-col gap-2">
        {transacciones.length === 0 ? (
          <p className="text-sm text-slate-500">No hay transacciones con estos filtros.</p>
        ) : null}
        {transacciones.map((t) => (
          <details key={t.id} className="rounded-lg border border-slate-200 bg-white">
            <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-4 py-3 text-sm">
              <span className="text-slate-400">{formatFecha(t.fecha)}</span>
              <span className="font-medium text-slate-900">{t.concepto}</span>
              <Badge tono={t.tipo}>{t.tipo}</Badge>
              <Badge tono={t.estado}>{t.estado}</Badge>
              <span className="text-slate-500">{categoriaNombre.get(t.categoriaId)}</span>
              <span className="text-slate-500">{cuentaNombre.get(t.cuentaId)}</span>
              <span className="ml-auto font-semibold text-slate-900">{formatMonto(t.monto)}</span>
            </summary>
            <div className="border-t border-slate-100 p-4">
              <TransaccionForm
                key={t.updatedAt.getTime()}
                action={actualizarTransaccionAction}
                categorias={categorias}
                cuentas={cuentas}
                deudas={deudas}
                metas={metas}
                valores={t}
                textoBoton="Guardar cambios"
              />
              <div className="mt-3 flex items-center gap-3">
                <form action={eliminarTransaccionAction.bind(null, t.id)}>
                  <Button type="submit" variant="danger">
                    Eliminar
                  </Button>
                </form>
                <Link
                  href={`/transacciones/${t.id}/historial`}
                  className="text-sm text-slate-500 underline"
                >
                  Ver historial
                </Link>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
