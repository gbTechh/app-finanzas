import { Debt, EstadoDeuda } from "../entities";

export interface DebtInput {
  concepto: string;
  categoriaId: string;
  cuentaId: string;
  saldoInicial: number;
  tasaAnual: number;
  cuota: number;
  cuotasTotales: number;
  fechaInicio: Date;
  fechaFinEstimada: Date;
}

export interface IDebtRepository {
  create(input: DebtInput): Promise<Debt>;
  update(id: string, input: Partial<DebtInput & { estado: EstadoDeuda }>): Promise<Debt>;
  findAll(): Promise<Debt[]>;
  findById(id: string): Promise<Debt | null>;
}
