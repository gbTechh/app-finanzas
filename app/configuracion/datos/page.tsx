import { Card, CardTitle } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { RestaurarForm } from "./RestaurarForm";

const MENSAJES: Record<string, { tono: "ok" | "error"; texto: string }> = {
  ok: { tono: "ok", texto: "Datos restaurados correctamente desde el respaldo." },
  "sin-archivo": { tono: "error", texto: "No se recibió ningún archivo." },
  "formato-invalido": {
    tono: "error",
    texto: "El archivo no es un respaldo SQLite válido (debe ser un .db descargado desde esta app).",
  },
};

export default async function DatosPage(props: PageProps<"/configuracion/datos">) {
  const sp = await props.searchParams;
  const codigo = Array.isArray(sp.restaurar) ? sp.restaurar[0] : sp.restaurar;
  const mensaje = codigo ? MENSAJES[codigo] : undefined;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Exportar y respaldar datos</h1>

      {mensaje ? (
        <div
          className={`rounded-md px-4 py-2 text-sm ${
            mensaje.tono === "ok"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {mensaje.texto}
        </div>
      ) : null}

      <Card className="max-w-md">
        <CardTitle>Exportar transacciones (CSV)</CardTitle>
        <p className="mb-3 text-sm text-slate-500">
          Descarga todas tus transacciones en un archivo CSV para abrirlo en una hoja de cálculo.
        </p>
        <a href="/api/export/csv">
          <Button type="button" variant="secondary">
            Descargar CSV
          </Button>
        </a>
      </Card>

      <Card className="max-w-md">
        <CardTitle>Respaldo completo (SQLite)</CardTitle>
        <p className="mb-3 text-sm text-slate-500">
          Descarga una copia del archivo de base de datos completo (todas las tablas), útil para
          guardar un respaldo antes de hacer cambios grandes.
        </p>
        <a href="/api/backup">
          <Button type="button" variant="secondary">
            Descargar respaldo
          </Button>
        </a>
      </Card>

      <Card className="max-w-md">
        <CardTitle>Restaurar desde respaldo</CardTitle>
        <p className="mb-3 text-sm text-slate-500">
          Sube un archivo <code>.db</code> descargado antes desde «Respaldo completo» para volver
          todos tus datos a ese punto. Esto reemplaza por completo los datos actuales — no se
          puede deshacer, así que si no estás seguro descarga primero un respaldo del estado
          actual.
        </p>
        <RestaurarForm />
      </Card>
    </div>
  );
}
