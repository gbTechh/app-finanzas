import { EstadoRegistro, TipoTransaccion } from "./enums";

export interface Transaction {
  id: string;
  concepto: string;
  descripcion: string | null;
  categoriaId: string;
  tipo: TipoTransaccion;
  monto: number;
  cuentaId: string;
  cuentaDestinoId: string | null;
  estado: EstadoRegistro;
  fecha: Date;
  deudaId: string | null;
  metaId: string | null;
  templateId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionHistoryEntry {
  id: string;
  transaccionId: string;
  accion: "CREADO" | "ACTUALIZADO" | "ELIMINADO";
  datosAnteriores: Partial<Transaction> | null;
  datosNuevos: Partial<Transaction> | null;
  fecha: Date;
}

export interface TransactionFiltro {
  cuentaId?: string;
  categoriaId?: string;
  tipo?: TipoTransaccion;
  estado?: EstadoRegistro;
  desde?: Date;
  hasta?: Date;
}
