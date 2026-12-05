import {
  ITransactionRepository,
  Transaction,
  TransactionFiltro,
  TransactionHistoryEntry,
} from "@/core";
import {
  ActualizarTransaccionInput,
  actualizarTransaccionSchema,
  CrearTransaccionInput,
  crearTransaccionSchema,
} from "./dto";

export async function crearTransaccion(
  repo: ITransactionRepository,
  input: CrearTransaccionInput,
): Promise<Transaction> {
  const data = crearTransaccionSchema.parse(input);
  return repo.create(data);
}

export async function actualizarTransaccion(
  repo: ITransactionRepository,
  id: string,
  input: ActualizarTransaccionInput,
): Promise<Transaction> {
  const data = actualizarTransaccionSchema.parse(input);
  return repo.update(id, data);
}

export async function eliminarTransaccion(
  repo: ITransactionRepository,
  id: string,
): Promise<Transaction> {
  return repo.remove(id);
}

export async function listarTransacciones(
  repo: ITransactionRepository,
  filtro?: TransactionFiltro,
): Promise<Transaction[]> {
  return repo.findMany(filtro);
}

export async function obtenerHistorialTransaccion(
  repo: ITransactionRepository,
  transaccionId: string,
): Promise<TransactionHistoryEntry[]> {
  return repo.getHistorial(transaccionId);
}
