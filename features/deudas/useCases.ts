import {
  calcularProgresoDeuda,
  Debt,
  DebtConProgreso,
  IDebtRepository,
  ITransactionRepository,
} from "@/core";
import {
  ActualizarDeudaInput,
  actualizarDeudaSchema,
  CrearDeudaInput,
  crearDeudaSchema,
} from "./dto";

export async function crearDeuda(repo: IDebtRepository, input: CrearDeudaInput): Promise<Debt> {
  const data = crearDeudaSchema.parse(input);
  return repo.create(data);
}

export async function listarDeudasConProgreso(
  deudas: IDebtRepository,
  transacciones: ITransactionRepository,
): Promise<DebtConProgreso[]> {
  const todas = await deudas.findAll();
  return Promise.all(
    todas.map(async (deuda) => {
      const pagos = await transacciones.findByDeuda(deuda.id);
      const ejecutados = pagos.filter((t) => t.estado === "EJECUTADO");
      return calcularProgresoDeuda(deuda, ejecutados);
    }),
  );
}

export async function actualizarDeuda(
  repo: IDebtRepository,
  id: string,
  input: ActualizarDeudaInput,
): Promise<Debt> {
  const data = actualizarDeudaSchema.parse(input);
  return repo.update(id, data);
}
