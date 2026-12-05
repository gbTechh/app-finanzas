import { TipoTransaccion } from "./enums";

export interface RecurringTemplate {
  id: string;
  concepto: string;
  descripcion: string | null;
  categoriaId: string;
  tipo: TipoTransaccion;
  monto: number;
  cuentaId: string;
  diaDelMes: number;
  activo: boolean;
  fechaInicio: Date;
  fechaFin: Date | null;
  createdAt: Date;
}
