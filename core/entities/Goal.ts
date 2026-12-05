import { EstadoMeta } from "./enums";

export interface Goal {
  id: string;
  nombre: string;
  montoObjetivo: number;
  montoInicial: number;
  cuentaId: string;
  aportePlanMensual: number | null;
  fechaInicio: Date;
  estado: EstadoMeta;
  createdAt: Date;
}

export interface GoalConProgreso extends Goal {
  montoActual: number;
  faltante: number;
  aporteMensualEstimado: number;
  mesesFaltantes: number | null;
  fechaEstimada: Date | null;
}
