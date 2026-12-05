export type TipoTransaccion =
  | "INGRESO"
  | "GASTO_FIJO"
  | "GASTO_VARIABLE"
  | "DEUDA"
  | "TRANSFERENCIA";

export type EstadoRegistro = "PROGRAMADO" | "EJECUTADO" | "CANCELADO";

export type EstadoMeta = "ACTIVA" | "INACTIVA" | "COMPLETADA";

export type EstadoDeuda = "ACTIVA" | "INACTIVA" | "COMPLETADA";

export type AccionHistorial = "CREADO" | "ACTUALIZADO" | "ELIMINADO";

export const TIPOS_TRANSACCION: { value: TipoTransaccion; label: string }[] = [
  { value: "INGRESO", label: "Ingreso" },
  { value: "GASTO_FIJO", label: "Gasto fijo" },
  { value: "GASTO_VARIABLE", label: "Gasto variable" },
  { value: "DEUDA", label: "Pago de deuda" },
  { value: "TRANSFERENCIA", label: "Transferencia" },
];

export const ESTADOS_REGISTRO: { value: EstadoRegistro; label: string }[] = [
  { value: "PROGRAMADO", label: "Programado" },
  { value: "EJECUTADO", label: "Ejecutado" },
  { value: "CANCELADO", label: "Cancelado" },
];

export const ESTADOS_META: { value: EstadoMeta; label: string }[] = [
  { value: "ACTIVA", label: "Activa" },
  { value: "INACTIVA", label: "Inactiva" },
  { value: "COMPLETADA", label: "Completada" },
];

export const ESTADOS_DEUDA: { value: EstadoDeuda; label: string }[] = [
  { value: "ACTIVA", label: "Activa" },
  { value: "INACTIVA", label: "Inactiva" },
  { value: "COMPLETADA", label: "Completada" },
];

/** Los tipos de transacción que restan saldo de la cuenta de origen. */
export const TIPOS_SALIDA: TipoTransaccion[] = [
  "GASTO_FIJO",
  "GASTO_VARIABLE",
  "DEUDA",
  "TRANSFERENCIA",
];
