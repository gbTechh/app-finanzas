import { Account, AccountConSaldos, Transaction } from "../entities";
import { TIPOS_SALIDA } from "../entities/enums";

type EfectoInput = Pick<Transaction, "cuentaId" | "cuentaDestinoId" | "tipo" | "monto">;

/**
 * Efecto neto (con signo) de una transacción sobre una cuenta específica.
 * `monto` en una transacción siempre es una magnitud positiva; la dirección
 * (suma o resta) depende del tipo y de si la cuenta es origen o destino.
 * Exportada (no solo de uso interno) para que la UI pueda mostrar el mismo
 * signo/color por transacción sin duplicar esta regla de negocio.
 */
export function efectoSobreCuenta(t: EfectoInput, cuentaId: string): number {
  if (t.cuentaId === cuentaId) {
    return TIPOS_SALIDA.includes(t.tipo) ? -t.monto : t.monto;
  }
  if (t.cuentaDestinoId === cuentaId && t.tipo === "TRANSFERENCIA") {
    return t.monto;
  }
  return 0;
}

export function calcularSaldoCuenta(
  cuenta: Account,
  transaccionesDeLaCuenta: Transaction[],
): AccountConSaldos {
  let ejecutado = 0;
  let comprometido = 0;

  for (const t of transaccionesDeLaCuenta) {
    const efecto = efectoSobreCuenta(t, cuenta.id);
    if (t.estado === "EJECUTADO") ejecutado += efecto;
    if (t.estado === "PROGRAMADO") comprometido += efecto;
  }

  const saldoActual = cuenta.saldoInicial + ejecutado;

  return {
    ...cuenta,
    saldoActual,
    saldoComprometido: comprometido,
    saldoDisponible: saldoActual + comprometido,
  };
}
