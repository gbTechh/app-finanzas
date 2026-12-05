import {
  Account,
  AccountConSaldos,
  calcularSaldoCuenta,
  IAccountRepository,
  ITransactionRepository,
} from "@/core";
import {
  ActualizarCuentaInput,
  actualizarCuentaSchema,
  CrearCuentaInput,
  crearCuentaSchema,
} from "./dto";

export async function crearCuenta(
  repo: IAccountRepository,
  input: CrearCuentaInput,
): Promise<Account> {
  const data = crearCuentaSchema.parse(input);
  return repo.create(data);
}

export async function listarCuentasConSaldos(
  cuentas: IAccountRepository,
  transacciones: ITransactionRepository,
  incluirInactivas = false,
): Promise<AccountConSaldos[]> {
  const todas = await cuentas.findAll(incluirInactivas);
  return Promise.all(
    todas.map(async (cuenta) => {
      const movimientos = await transacciones.findByAccount(cuenta.id);
      return calcularSaldoCuenta(cuenta, movimientos);
    }),
  );
}

export async function actualizarCuenta(
  repo: IAccountRepository,
  id: string,
  input: ActualizarCuentaInput,
): Promise<Account> {
  const data = actualizarCuentaSchema.parse(input);
  return repo.update(id, data);
}
