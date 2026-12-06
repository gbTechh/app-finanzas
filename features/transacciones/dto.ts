import { z } from "zod";

export const crearTransaccionSchema = z
  .object({
    concepto: z.string().trim().min(1, "El concepto es obligatorio"),
    descripcion: z.string().trim().optional().nullable(),
    categoriaId: z.string().min(1),
    tipo: z.enum(["INGRESO", "GASTO_FIJO", "GASTO_VARIABLE", "DEUDA", "TRANSFERENCIA"]),
    monto: z.number().positive("El monto debe ser mayor a 0"),
    cuentaId: z.string().min(1),
    cuentaDestinoId: z.string().min(1).optional().nullable(),
    estado: z.enum(["PROGRAMADO", "EJECUTADO", "CANCELADO"]).default("PROGRAMADO"),
    fecha: z.coerce.date(),
    deudaId: z.string().min(1).optional().nullable(),
    metaId: z.string().min(1).optional().nullable(),
    // No se expone en el formulario: lo fija el caso de uso cuando esta
    // transacción se creó junto con una transferencia de fondeo.
    fondeoId: z.string().min(1).optional().nullable(),
  })
  // La cuenta destino solo es relevante para una transferencia: en cualquier
  // otro tipo se ignora, así el formulario no choca si quedó con un valor
  // residual (por ejemplo, la única cuenta que también es la de origen).
  .transform((data) => ({
    ...data,
    cuentaDestinoId: data.tipo === "TRANSFERENCIA" ? data.cuentaDestinoId : null,
  }))
  .refine((data) => data.tipo !== "TRANSFERENCIA" || !!data.cuentaDestinoId, {
    message: "Selecciona la cuenta destino para una transferencia",
    path: ["cuentaDestinoId"],
  })
  .refine((data) => !data.cuentaDestinoId || data.cuentaDestinoId !== data.cuentaId, {
    message: "La cuenta destino debe ser distinta de la cuenta origen",
    path: ["cuentaDestinoId"],
  });

export const actualizarTransaccionSchema = z
  .object({
    concepto: z.string().trim().min(1).optional(),
    descripcion: z.string().trim().optional().nullable(),
    categoriaId: z.string().min(1).optional(),
    tipo: z.enum(["INGRESO", "GASTO_FIJO", "GASTO_VARIABLE", "DEUDA", "TRANSFERENCIA"]).optional(),
    monto: z.number().positive().optional(),
    cuentaId: z.string().min(1).optional(),
    cuentaDestinoId: z.string().min(1).optional().nullable(),
    estado: z.enum(["PROGRAMADO", "EJECUTADO", "CANCELADO"]).optional(),
    fecha: z.coerce.date().optional(),
    deudaId: z.string().min(1).optional().nullable(),
    metaId: z.string().min(1).optional().nullable(),
    fondeoId: z.string().min(1).optional().nullable(),
  })
  // Igual que al crear: si el tipo que se está guardando no es transferencia,
  // la cuenta destino no aplica y se descarta en vez de validarse contra ella.
  .transform((data) => ({
    ...data,
    cuentaDestinoId: data.tipo && data.tipo !== "TRANSFERENCIA" ? null : data.cuentaDestinoId,
  }))
  .refine(
    (data) => !data.cuentaDestinoId || !data.cuentaId || data.cuentaDestinoId !== data.cuentaId,
    {
      message: "La cuenta destino debe ser distinta de la cuenta origen",
      path: ["cuentaDestinoId"],
    },
  );

export type CrearTransaccionInput = z.infer<typeof crearTransaccionSchema>;
export type ActualizarTransaccionInput = z.infer<typeof actualizarTransaccionSchema>;
