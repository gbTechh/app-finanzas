import { z } from "zod";

export const crearPlantillaSchema = z.object({
  concepto: z.string().trim().min(1, "El concepto es obligatorio"),
  descripcion: z.string().trim().optional().nullable(),
  categoriaId: z.string().min(1),
  tipo: z.enum(["INGRESO", "GASTO_FIJO", "GASTO_VARIABLE", "DEUDA", "TRANSFERENCIA"]),
  monto: z.number().positive("El monto debe ser mayor a 0"),
  cuentaId: z.string().min(1),
  diaDelMes: z.number().int().min(1).max(28),
  fechaInicio: z.coerce.date(),
  fechaFin: z.coerce.date().optional().nullable(),
});

export const actualizarPlantillaSchema = z.object({
  concepto: z.string().trim().min(1).optional(),
  descripcion: z.string().trim().optional().nullable(),
  categoriaId: z.string().min(1).optional(),
  tipo: z.enum(["INGRESO", "GASTO_FIJO", "GASTO_VARIABLE", "DEUDA", "TRANSFERENCIA"]).optional(),
  monto: z.number().positive().optional(),
  cuentaId: z.string().min(1).optional(),
  diaDelMes: z.number().int().min(1).max(28).optional(),
  fechaInicio: z.coerce.date().optional(),
  fechaFin: z.coerce.date().optional().nullable(),
  activo: z.boolean().optional(),
});

export type CrearPlantillaInput = z.infer<typeof crearPlantillaSchema>;
export type ActualizarPlantillaInput = z.infer<typeof actualizarPlantillaSchema>;
