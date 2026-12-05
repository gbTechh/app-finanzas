import { addMonths, differenceInCalendarMonths, startOfMonth } from "date-fns";
import { Goal, GoalConProgreso, Transaction } from "../entities";

export function calcularProgresoMeta(
  meta: Goal,
  aportesEjecutados: Transaction[],
  ahora: Date = new Date(),
): GoalConProgreso {
  const montoActual =
    meta.montoInicial + aportesEjecutados.reduce((acc, t) => acc + t.monto, 0);
  const faltante = Math.max(meta.montoObjetivo - montoActual, 0);

  const aporteMensualEstimado =
    meta.aportePlanMensual && meta.aportePlanMensual > 0
      ? meta.aportePlanMensual
      : promedioAportesUltimosMeses(aportesEjecutados, ahora, 3);

  const mesesFaltantes =
    aporteMensualEstimado > 0 ? Math.ceil(faltante / aporteMensualEstimado) : null;

  const fechaEstimada =
    mesesFaltantes !== null ? addMonths(ahora, mesesFaltantes) : null;

  return {
    ...meta,
    montoActual,
    faltante,
    aporteMensualEstimado,
    mesesFaltantes,
    fechaEstimada,
  };
}

function promedioAportesUltimosMeses(
  aportes: Transaction[],
  ahora: Date,
  meses: number,
): number {
  const inicioVentana = addMonths(startOfMonth(ahora), -meses);
  const totalVentana = aportes
    .filter((t) => t.fecha >= inicioVentana)
    .reduce((acc, t) => acc + t.monto, 0);

  if (totalVentana === 0) return 0;

  const mesesConDatos = Math.max(
    1,
    Math.min(meses, differenceInCalendarMonths(ahora, inicioVentana)),
  );
  return totalVentana / mesesConDatos;
}
