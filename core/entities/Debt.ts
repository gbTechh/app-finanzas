import { EstadoDeuda } from "./enums";

export interface Debt {
  id: string;
  concepto: string;
  categoriaId: string;
  cuentaId: string;
  saldoInicial: number;
  tasaAnual: number;
  cuota: number;
  cuotasTotales: number;
  fechaInicio: Date;
  fechaFinEstimada: Date;
  estado: EstadoDeuda;
  createdAt: Date;
}

export interface DebtConProgreso extends Debt {
  cuotasPagadas: number;
  cuotasRestantes: number;
  saldoActual: number;
}
