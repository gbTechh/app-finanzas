import { z } from "zod";

export const crearMetaSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  montoObjetivo: z.number().positive("El monto objetivo debe ser mayor a 0"),
  montoInicial: z.number().nonnegative().default(0),
  cuentaId: z.string().min(1),
  aportePlanMensual: z.number().positive().optional().nullable(),
  fechaInicio: z.coerce.date(),
});

export const actualizarMetaSchema = z.object({
  nombre: z.string().trim().min(1).optional(),
  montoObjetivo: z.number().positive().optional(),
  montoInicial: z.number().nonnegative().optional(),
  cuentaId: z.string().min(1).optional(),
  aportePlanMensual: z.number().positive().optional().nullable(),
  fechaInicio: z.coerce.date().optional(),
  estado: z.enum(["ACTIVA", "INACTIVA", "COMPLETADA"]).optional(),
});

export type CrearMetaInput = z.infer<typeof crearMetaSchema>;
export type ActualizarMetaInput = z.infer<typeof actualizarMetaSchema>;
