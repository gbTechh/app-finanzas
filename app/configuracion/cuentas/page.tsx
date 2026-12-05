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
        <Table>
          <thead>
            <tr>
              <th className={th}>Nombre</th>
              <th className={th}>Saldo inicial</th>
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
                  <form action={actualizarCuentaAction} className="flex gap-2">
                    <input type="hidden" name="id" value={cuenta.id} />
                    <Input name="nombre" defaultValue={cuenta.nombre} className="w-40" />
                    <input type="hidden" name="saldoInicial" value={cuenta.saldoInicial} />
                    <Button type="submit" variant="secondary">
                      Guardar
                    </Button>
                  </form>
                </td>
                <td className={td}>{formatMonto(cuenta.saldoInicial)}</td>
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
