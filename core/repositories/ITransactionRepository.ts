import {
  EstadoRegistro,
  TipoTransaccion,
  Transaction,
  TransactionFiltro,
  TransactionHistoryEntry,
} from "../entities";

export interface TransactionInput {
  concepto: string;
  descripcion?: string | null;
  categoriaId: string;
  tipo: TipoTransaccion;
  monto: number;
  cuentaId: string;
  cuentaDestinoId?: string | null;
  estado: EstadoRegistro;
  fecha: Date;
  deudaId?: string | null;
  metaId?: string | null;
  templateId?: string | null;
  fondeoId?: string | null;
}

export interface ITransactionRepository {
  /** Crea la transacción y escribe la entrada de historial CREADO en la misma operación. */
  create(input: TransactionInput): Promise<Transaction>;
  /** Actualiza la transacción y escribe la entrada de historial ACTUALIZADO (antes/después) en la misma operación. */
  update(id: string, input: Partial<TransactionInput>): Promise<Transaction>;
  /** Elimina la transacción y escribe la entrada de historial ELIMINADO antes de borrar. */
  remove(id: string): Promise<Transaction>;

  findById(id: string): Promise<Transaction | null>;
  findMany(filtro?: TransactionFiltro): Promise<Transaction[]>;
  /** Todas las transacciones que afectan el saldo de una cuenta (como origen o destino). */
  findByAccount(accountId: string): Promise<Transaction[]>;
  findByCategoriaYPeriodo(categoriaId: string, periodo: string): Promise<Transaction[]>;
  findByMeta(metaId: string): Promise<Transaction[]>;
  findByDeuda(deudaId: string): Promise<Transaction[]>;
  findByTemplateEnPeriodo(templateId: string, periodo: string): Promise<Transaction | null>;
  /** Transacciones que fueron fondeadas por la transferencia con este id (el lado inverso de `fondeoId`). */
  findFondeadasPor(transferenciaId: string): Promise<Transaction[]>;
  getHistorial(transaccionId: string): Promise<TransactionHistoryEntry[]>;
}
