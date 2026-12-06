import Link from "next/link";
import { container } from "@/infrastructure/container";
import {
  obtenerHistorialTransaccion,
  obtenerTransaccion,
  obtenerVinculoFondeo,
} from "@/features/transacciones/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { Transaction } from "@/core";
import { Card, CardTitle } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { formatFecha, formatFechaHora, formatMonto } from "@/shared/format";

const ACCION_LABEL: Record<string, string> = {
  CREADO: "Creado",
  ACTUALIZADO: "Actualizado",
  ELIMINADO: "Eliminado",
};

export default async function HistorialTransaccionPage(props: PageProps<"/transacciones/[id]/historial">) {
  const { id } = await props.params;

  const [transaccion, historial, cuentas] = await Promise.all([
    obtenerTransaccion(container.transacciones, id),
    obtenerHistorialTransaccion(container.transacciones, id),
    listarCuentasConSaldos(container.cuentas, container.transacciones, true),
  ]);

  const vinculo = transaccion ? await obtenerVinculoFondeo(container.transacciones, transaccion) : null;
  const cuentaNombre = new Map(cuentas.map((c) => [c.id, c.nombre]));

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/transacciones" className="text-sm text-slate-500 underline">
          ← Volver a transacciones
        </Link>
        <h1 className="mt-2 text-xl font-semibold text-slate-900">Historial de la transacción</h1>
      </div>

      {vinculo?.fondeadaPor ? (
        <Card className="border-sky-200 bg-sky-50">
          <p className="text-sm text-sky-900">
            Esta transacción se fondeó automáticamente con una transferencia:{" "}
            <strong>{cuentaNombre.get(vinculo.fondeadaPor.cuentaId)}</strong> →{" "}
            <strong>{cuentaNombre.get(vinculo.fondeadaPor.cuentaDestinoId ?? "")}</strong> por{" "}
            {formatMonto(vinculo.fondeadaPor.monto)} ({formatFecha(vinculo.fondeadaPor.fecha)},{" "}
            <Badge tono={vinculo.fondeadaPor.estado}>{vinculo.fondeadaPor.estado}</Badge>).{" "}
            <Link href={`/transacciones/${vinculo.fondeadaPor.id}/historial`} className="underline">
              Ver su historial
            </Link>
          </p>
        </Card>
      ) : null}

      {vinculo && vinculo.fondeaA.length > 0 ? (
        <Card className="border-sky-200 bg-sky-50">
          <p className="mb-1 text-sm text-sky-900">
            Esta transferencia fondeó automáticamente {vinculo.fondeaA.length === 1 ? "esta transacción" : "estas transacciones"}:
          </p>
          <ul className="list-inside list-disc text-sm text-sky-900">
            {vinculo.fondeaA.map((t: Transaction) => (
              <li key={t.id}>
                {t.concepto} · {formatMonto(t.monto)} ·{" "}
                <Badge tono={t.estado}>{t.estado}</Badge>{" "}
                <Link href={`/transacciones/${t.id}/historial`} className="underline">
                  Ver su historial
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {historial.length === 0 ? (
        <p className="text-sm text-slate-500">No hay historial para esta transacción.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {historial.map((entrada) => (
            <Card key={entrada.id}>
              <div className="mb-2 flex items-center gap-2">
                <Badge>{ACCION_LABEL[entrada.accion] ?? entrada.accion}</Badge>
                <span className="text-xs text-slate-400">{formatFechaHora(entrada.fecha)}</span>
              </div>
              <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                {entrada.datosAnteriores ? (
                  <div>
                    <CardTitle>Antes</CardTitle>
                    <CamposSnapshot datos={entrada.datosAnteriores} />
                  </div>
                ) : null}
                {entrada.datosNuevos ? (
                  <div>
                    <CardTitle>Después</CardTitle>
                    <CamposSnapshot datos={entrada.datosNuevos} />
                  </div>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function CamposSnapshot({ datos }: { datos: Record<string, unknown> }) {
  const campos = ["concepto", "monto", "categoriaId", "cuentaId", "estado", "tipo", "fecha"];
  return (
    <dl className="space-y-1">
      {campos.map((campo) =>
        datos[campo] !== undefined ? (
          <div key={campo} className="flex justify-between gap-2">
            <dt className="text-slate-400">{campo}</dt>
            <dd className="text-slate-700">
              {campo === "monto" ? formatMonto(Number(datos[campo])) : String(datos[campo])}
            </dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}
