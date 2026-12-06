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
): Promise<Transaction | null> {
  // Si la transacción YA es una transferencia, "Cuenta destino" ya cubre el
  // movimiento entre cuentas: el fondeo sería redundante. En vez de romper el
  // guardado completo con un error, simplemente se ignora el campo.
  if (datos.tipo === "TRANSFERENCIA") return null;

  if (fondeoDesdeCuentaId === datos.cuentaId) {
    throw new Error("La cuenta de origen del fondeo debe ser distinta de la cuenta del gasto.");
  }

  return crearTransaccion(repo, {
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
  let fondeoId: string | null = null;
  if (fondeoDesdeCuentaId) {
    const transferencia = await crearTransferenciaDeFondeo(repo, input, fondeoDesdeCuentaId);
    fondeoId = transferencia?.id ?? null;
  }

  return crearTransaccion(repo, { ...input, fondeoId });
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
  let datosAActualizar = input;

  if (fondeoDesdeCuentaId) {
    if (!input.concepto || !input.categoriaId || !input.monto || !input.cuentaId || !input.estado || !input.fecha) {
      throw new Error("Faltan datos de la transacción para generar la transferencia de fondeo.");
    }
    const transferencia = await crearTransferenciaDeFondeo(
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
    if (transferencia) {
      datosAActualizar = { ...input, fondeoId: transferencia.id };
    }
  }

  return actualizarTransaccion(repo, id, datosAActualizar);
}

export async function eliminarTransaccion(
  repo: ITransactionRepository,
  id: string,
): Promise<Transaction> {
  return repo.remove(id);
}

export async function obtenerTransaccion(
  repo: ITransactionRepository,
  id: string,
): Promise<Transaction | null> {
  return repo.findById(id);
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

export interface VinculoFondeo {
  /** La transferencia que fondeó esta transacción (si se creó con "transferir fondos automáticamente"). */
  fondeadaPor: Transaction | null;
  /** Transacciones que esta transferencia fondeó (si esta transacción ES la transferencia). */
  fondeaA: Transaction[];
}

export async function obtenerVinculoFondeo(
  repo: ITransactionRepository,
  transaccion: Transaction,
): Promise<VinculoFondeo> {
  const [fondeadaPor, fondeaA] = await Promise.all([
    transaccion.fondeoId ? repo.findById(transaccion.fondeoId) : Promise.resolve(null),
    repo.findFondeadasPor(transaccion.id),
  ]);
  return { fondeadaPor, fondeaA };
}
