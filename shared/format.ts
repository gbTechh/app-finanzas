const moneda = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" });
const fechaCorta = new Intl.DateTimeFormat("es-PE", { dateStyle: "medium" });
const fechaHora = new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeStyle: "short" });

export function formatMonto(monto: number): string {
  return moneda.format(monto);
}

export function formatFecha(fecha: Date | string): string {
  return fechaCorta.format(new Date(fecha));
}

export function formatFechaHora(fecha: Date | string): string {
  return fechaHora.format(new Date(fecha));
}

/** Convierte una Date a "YYYY-MM-DD" para <input type="date">. */
export function aInputDate(fecha: Date | string): string {
  const d = new Date(fecha);
  return d.toISOString().slice(0, 10);
}

/**
 * Convierte el valor "YYYY-MM-DD" de un <input type="date"> a un Date a medianoche
 * en hora local. `new Date("YYYY-MM-DD")` interpreta ese formato como UTC y puede
 * mostrar el día anterior al formatear en una zona horaria negativa (ej. Perú).
 */
export function fechaDeInput(valor: FormDataEntryValue | null): Date {
  const texto = String(valor ?? "");
  const [anio, mes, dia] = texto.split("-").map(Number);
  return new Date(anio, (mes || 1) - 1, dia || 1);
}
