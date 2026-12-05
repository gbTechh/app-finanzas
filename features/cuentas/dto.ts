import { z } from "zod";

export const crearCuentaSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  saldoInicial: z.number().finite().default(0),
});

export const actualizarCuentaSchema = z.object({
  nombre: z.string().trim().min(1).optional(),
  saldoInicial: z.number().finite().optional(),
  activo: z.boolean().optional(),
});

export type CrearCuentaInput = z.infer<typeof crearCuentaSchema>;
export type ActualizarCuentaInput = z.infer<typeof actualizarCuentaSchema>;
