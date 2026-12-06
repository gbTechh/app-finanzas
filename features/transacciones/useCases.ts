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

/**
 * Atajo para el caso típico "transfiero de mi cuenta principal a la cuenta
 * del gasto y luego registro el gasto ahí": crea la transferencia y el
 * registro en una sola llamada, en vez de obligar a hacerlo en dos pasos.
 */
export async function crearTransaccionConFondeo(
  repo: ITransactionRepository,
  input: CrearTransaccionInput,
  fondeoDesdeCuentaId?: string | null,
): Promise<Transaction> {
  if (fondeoDesdeCuentaId) {
    if (fondeoDesdeCuentaId === input.cuentaId) {
      throw new Error(
        "La cuenta de origen del fondeo debe ser distinta de la cuenta del gasto.",
      );
    }
    if (input.tipo === "TRANSFERENCIA") {
      throw new Error(
        "No combines una transferencia con fondeo automático: usa solo el campo \"Cuenta destino\".",
      );
    }

    await crearTransaccion(repo, {
      concepto: `Transferencia para: ${input.concepto}`,
      categoriaId: input.categoriaId,
      tipo: "TRANSFERENCIA",
      monto: input.monto,
      cuentaId: fondeoDesdeCuentaId,
      cuentaDestinoId: input.cuentaId,
      estado: input.estado,
      fecha: input.fecha,
    });
  }

  return crearTransaccion(repo, input);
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
