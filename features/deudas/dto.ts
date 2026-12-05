import { z } from "zod";

export const crearDeudaSchema = z.object({
  concepto: z.string().trim().min(1, "El concepto es obligatorio"),
  categoriaId: z.string().min(1),
  cuentaId: z.string().min(1),
  saldoInicial: z.number().positive("El saldo inicial debe ser mayor a 0"),
  tasaAnual: z.number().nonnegative().default(0),
  cuota: z.number().positive("La cuota debe ser mayor a 0"),
  cuotasTotales: z.number().int().positive(),
  fechaInicio: z.coerce.date(),
  fechaFinEstimada: z.coerce.date(),
});

export const actualizarDeudaSchema = z.object({
  concepto: z.string().trim().min(1).optional(),
  categoriaId: z.string().min(1).optional(),
  cuentaId: z.string().min(1).optional(),
  saldoInicial: z.number().positive().optional(),
  tasaAnual: z.number().nonnegative().optional(),
  cuota: z.number().positive().optional(),
  cuotasTotales: z.number().int().positive().optional(),
  fechaInicio: z.coerce.date().optional(),
  fechaFinEstimada: z.coerce.date().optional(),
  estado: z.enum(["ACTIVA", "INACTIVA", "COMPLETADA"]).optional(),
});

export type CrearDeudaInput = z.infer<typeof crearDeudaSchema>;
export type ActualizarDeudaInput = z.infer<typeof actualizarDeudaSchema>;
