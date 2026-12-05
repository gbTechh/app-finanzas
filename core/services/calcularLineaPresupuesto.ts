import { BudgetLine, BudgetLineConReal, Transaction } from "../entities";

export function calcularLineaPresupuesto(
  linea: BudgetLine,
  categoriaNombre: string,
  transaccionesDeLaCategoriaEnPeriodo: Transaction[],
): BudgetLineConReal {
  let montoEjecutado = 0;
  let montoComprometido = 0;

  for (const t of transaccionesDeLaCategoriaEnPeriodo) {
    if (t.estado === "EJECUTADO") montoEjecutado += t.monto;
    if (t.estado === "PROGRAMADO") montoComprometido += t.monto;
  }

  return {
    ...linea,
    categoriaNombre,
    montoEjecutado,
    montoComprometido,
    disponible: linea.montoPresupuestado - montoEjecutado,
  };
}
