import { container } from "@/infrastructure/container";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Field";
import { Card, CardTitle } from "@/shared/ui/Card";
import { Table, td, th } from "@/shared/ui/Table";
import { formatMonto } from "@/shared/format";
import { actualizarCuentaAction, alternarCuentaAction, crearCuentaAction } from "./actions";

export default async function CuentasPage() {
  const cuentas = await listarCuentasConSaldos(container.cuentas, container.transacciones, true);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Cuentas</h1>

      <Card className="max-w-md">
        <CardTitle>Nueva cuenta</CardTitle>
        <form action={crearCuentaAction} className="flex items-end gap-2">
          <div className="flex-1">
            <Input name="nombre" placeholder="Ej. Cuenta de ahorros" required />
          </div>
          <div className="w-32">
            <Input name="saldoInicial" type="number" step="0.01" defaultValue={0} placeholder="Saldo inicial" />
          </div>
          <Button type="submit">Agregar</Button>
        </form>
      </Card>

      <Card>
        <CardTitle>Todas las cuentas</CardTitle>
        <p className="mb-3 text-xs text-slate-500">
          <strong>Saldo inicial</strong>: lo que ya tenías en esa cuenta antes de empezar a usar la
          app (lo pones una sola vez, no cambia solo). <strong>Saldo actual</strong> ={" "}
          saldo inicial + tus transacciones en estado <em>Ejecutado</em> — si acabas de registrar
          un movimiento y no se refleja aquí, revisa que su estado sea &quot;Ejecutado&quot; y no
          &quot;Programado&quot;. <strong>Comprometido</strong> es lo que tienes
          programado pero aún no ejecutado. <strong>Disponible</strong> = actual + comprometido.
        </p>
        <Table>
          <thead>
            <tr>
              <th className={th}>Nombre / saldo inicial</th>
              <th className={th}>Saldo actual</th>
              <th className={th}>Comprometido</th>
              <th className={th}>Disponible</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {cuentas.map((cuenta) => (
              <tr key={cuenta.id}>
                <td className={td}>
                  <form
                    key={`${cuenta.nombre}-${cuenta.saldoInicial}`}
                    action={actualizarCuentaAction}
                    className="flex gap-2"
                  >
                    <input type="hidden" name="id" value={cuenta.id} />
                    <Input name="nombre" defaultValue={cuenta.nombre} className="w-32" />
                    <Input
                      name="saldoInicial"
                      type="number"
                      step="0.01"
                      defaultValue={cuenta.saldoInicial}
                      className="w-24"
                    />
                    <Button type="submit" variant="secondary">
                      Guardar
                    </Button>
                  </form>
                </td>
                <td className={td}>{formatMonto(cuenta.saldoActual)}</td>
                <td className={td}>{formatMonto(cuenta.saldoComprometido)}</td>
                <td className={td}>{formatMonto(cuenta.saldoDisponible)}</td>
                <td className={td}>
                  <form action={alternarCuentaAction.bind(null, cuenta.id, !cuenta.activo)}>
                    <Button type="submit" variant="ghost">
                      {cuenta.activo ? "Desactivar" : "Activar"}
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
