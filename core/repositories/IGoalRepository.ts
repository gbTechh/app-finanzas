import { EstadoMeta, Goal } from "../entities";

export interface GoalInput {
  nombre: string;
  montoObjetivo: number;
  montoInicial: number;
  cuentaId: string;
  aportePlanMensual?: number | null;
  fechaInicio: Date;
}

export interface IGoalRepository {
  create(input: GoalInput): Promise<Goal>;
  update(id: string, input: Partial<GoalInput & { estado: EstadoMeta }>): Promise<Goal>;
  findAll(): Promise<Goal[]>;
  findById(id: string): Promise<Goal | null>;
}
