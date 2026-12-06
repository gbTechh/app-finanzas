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

interface DatosFondeo {
  concepto: string;
  categoriaId: string;
  monto: number;
  cuentaId: string;
  estado: string;
  fecha: Date;
  tipo: string;
}

/**
 * Crea la transferencia "de fondeo" (cuenta origen -> cuenta del gasto) que
 * acompaña a una transacción, usada tanto al crearla como al editarla: por
 * ejemplo si al editar te das cuenta de que olvidaste registrar de dónde
 * salió la plata.
 */
async function crearTransferenciaDeFondeo(
  repo: ITransactionRepository,
  datos: DatosFondeo,
  fondeoDesdeCuentaId: string,
): Promise<void> {
  // Si la transacción YA es una transferencia, "Cuenta destino" ya cubre el
  // movimiento entre cuentas: el fondeo sería redundante. En vez de romper el
  // guardado completo con un error, simplemente se ignora el campo.
  if (datos.tipo === "TRANSFERENCIA") return;

  if (fondeoDesdeCuentaId === datos.cuentaId) {
    throw new Error("La cuenta de origen del fondeo debe ser distinta de la cuenta del gasto.");
  }

  await crearTransaccion(repo, {
    concepto: `Transferencia para: ${datos.concepto}`,
    categoriaId: datos.categoriaId,
    tipo: "TRANSFERENCIA",
    monto: datos.monto,
    cuentaId: fondeoDesdeCuentaId,
    cuentaDestinoId: datos.cuentaId,
    estado: datos.estado as CrearTransaccionInput["estado"],
    fecha: datos.fecha,
  });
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
    await crearTransferenciaDeFondeo(repo, input, fondeoDesdeCuentaId);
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

/** Igual que `actualizarTransaccion`, pero puede además generar la transferencia de fondeo. */
export async function actualizarTransaccionConFondeo(
  repo: ITransactionRepository,
  id: string,
  input: ActualizarTransaccionInput,
  fondeoDesdeCuentaId?: string | null,
): Promise<Transaction> {
  if (fondeoDesdeCuentaId) {
    if (!input.concepto || !input.categoriaId || !input.monto || !input.cuentaId || !input.estado || !input.fecha) {
      throw new Error("Faltan datos de la transacción para generar la transferencia de fondeo.");
    }
    await crearTransferenciaDeFondeo(
      repo,
      {
        concepto: input.concepto,
        categoriaId: input.categoriaId,
        monto: input.monto,
        cuentaId: input.cuentaId,
        estado: input.estado,
        fecha: input.fecha,
        tipo: input.tipo ?? "",
      },
      fondeoDesdeCuentaId,
    );
  }

  return actualizarTransaccion(repo, id, input);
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
