import { Debt, DebtConProgreso, Transaction } from "../entities";

export function calcularProgresoDeuda(
  deuda: Debt,
  pagosEjecutados: Transaction[],
): DebtConProgreso {
  const cuotasPagadas = pagosEjecutados.length;
  const totalPagado = pagosEjecutados.reduce((acc, t) => acc + t.monto, 0);

  return {
    ...deuda,
    cuotasPagadas,
    cuotasRestantes: Math.max(deuda.cuotasTotales - cuotasPagadas, 0),
    saldoActual: Math.max(deuda.saldoInicial - totalPagado, 0),
  };
}
