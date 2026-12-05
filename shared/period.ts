import { format } from "date-fns";

/** Formatea una fecha al identificador de periodo mensual "YYYY-MM" usado por presupuestos y recurrentes. */
export function periodoDeFecha(fecha: Date): string {
  return format(fecha, "yyyy-MM");
}

export function periodoActual(): string {
  return periodoDeFecha(new Date());
}

export function periodoAnterior(periodo: string): string {
  const [anio, mes] = periodo.split("-").map(Number);
  const fecha = new Date(anio, mes - 2, 1);
  return periodoDeFecha(fecha);
}
