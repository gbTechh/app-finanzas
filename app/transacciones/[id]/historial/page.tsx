import Link from "next/link";
import { container } from "@/infrastructure/container";
import { obtenerHistorialTransaccion } from "@/features/transacciones/useCases";
import { Card, CardTitle } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { formatFechaHora, formatMonto } from "@/shared/format";

const ACCION_LABEL: Record<string, string> = {
  CREADO: "Creado",
  ACTUALIZADO: "Actualizado",
  ELIMINADO: "Eliminado",
};

export default async function HistorialTransaccionPage(props: PageProps<"/transacciones/[id]/historial">) {
  const { id } = await props.params;
  const historial = await obtenerHistorialTransaccion(container.transacciones, id);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Link href="/transacciones" className="text-sm text-slate-500 underline">
          ← Volver a transacciones
        </Link>
        <h1 className="mt-2 text-xl font-semibold text-slate-900">Historial de la transacción</h1>
      </div>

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
