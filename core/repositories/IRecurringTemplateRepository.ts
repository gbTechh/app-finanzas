import { RecurringTemplate, TipoTransaccion } from "../entities";

export interface RecurringTemplateInput {
  concepto: string;
  descripcion?: string | null;
  categoriaId: string;
  tipo: TipoTransaccion;
  monto: number;
  cuentaId: string;
  diaDelMes: number;
  fechaInicio: Date;
  fechaFin?: Date | null;
}

export interface IRecurringTemplateRepository {
  create(input: RecurringTemplateInput): Promise<RecurringTemplate>;
  update(id: string, input: Partial<RecurringTemplateInput & { activo: boolean }>): Promise<RecurringTemplate>;
  findAll(): Promise<RecurringTemplate[]>;
  findActivos(): Promise<RecurringTemplate[]>;
  findById(id: string): Promise<RecurringTemplate | null>;
}
