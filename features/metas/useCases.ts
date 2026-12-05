import {
  calcularProgresoMeta,
  Goal,
  GoalConProgreso,
  IGoalRepository,
  ITransactionRepository,
} from "@/core";
import {
  ActualizarMetaInput,
  actualizarMetaSchema,
  CrearMetaInput,
  crearMetaSchema,
} from "./dto";

export async function crearMeta(repo: IGoalRepository, input: CrearMetaInput): Promise<Goal> {
  const data = crearMetaSchema.parse(input);
  return repo.create(data);
}

export async function listarMetasConProgreso(
  metas: IGoalRepository,
  transacciones: ITransactionRepository,
  ahora: Date = new Date(),
): Promise<GoalConProgreso[]> {
  const todas = await metas.findAll();
  return Promise.all(
    todas.map(async (meta) => {
      const aportes = await transacciones.findByMeta(meta.id);
      const ejecutados = aportes.filter((t) => t.estado === "EJECUTADO");
      return calcularProgresoMeta(meta, ejecutados, ahora);
    }),
  );
}

export async function actualizarMeta(
  repo: IGoalRepository,
  id: string,
  input: ActualizarMetaInput,
): Promise<Goal> {
  const data = actualizarMetaSchema.parse(input);
  return repo.update(id, data);
}
