import { z } from "zod";

export const periodoSchema = z.string().regex(/^\d{4}-\d{2}$/, "Periodo inválido, usa YYYY-MM");

export const guardarLineaSchema = z.object({
  categoriaId: z.string().min(1),
  montoPresupuestado: z.number().nonnegative(),
});

export type GuardarLineaInput = z.infer<typeof guardarLineaSchema>;
