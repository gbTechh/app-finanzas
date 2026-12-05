import {
  ITransactionRepository,
  IRecurringTemplateRepository,
  RecurringTemplate,
} from "@/core";
import { periodoActual } from "@/shared/period";
import {
  ActualizarPlantillaInput,
  actualizarPlantillaSchema,
  CrearPlantillaInput,
  crearPlantillaSchema,
} from "./dto";

export async function crearPlantilla(
  repo: IRecurringTemplateRepository,
  input: CrearPlantillaInput,
): Promise<RecurringTemplate> {
  const data = crearPlantillaSchema.parse(input);
  return repo.create(data);
}

export async function listarPlantillas(
  repo: IRecurringTemplateRepository,
): Promise<RecurringTemplate[]> {
  return repo.findAll();
}

export async function actualizarPlantilla(
  repo: IRecurringTemplateRepository,
  id: string,
  input: ActualizarPlantillaInput,
): Promise<RecurringTemplate> {
  const data = actualizarPlantillaSchema.parse(input);
  return repo.update(id, data);
}

/**
 * Genera, para cada plantilla activa, la transacción PROGRAMADO del mes actual si todavía no existe.
 * Se invoca de forma perezosa al entrar al dashboard o a /transacciones (sin cron real).
 */
export async function generarPendientesDelMes(
  plantillas: IRecurringTemplateRepository,
  transacciones: ITransactionRepository,
  ahora: Date = new Date(),
): Promise<number> {
  const periodo = periodoActual();
  const activas = await plantillas.findActivos();
  let generadas = 0;

  for (const plantilla of activas) {
    if (plantilla.fechaInicio > ahora) continue;
    if (plantilla.fechaFin && plantilla.fechaFin < ahora) continue;

    const yaExiste = await transacciones.findByTemplateEnPeriodo(plantilla.id, periodo);
    if (yaExiste) continue;

    const anio = ahora.getFullYear();
    const mes = ahora.getMonth();
    const fecha = new Date(anio, mes, plantilla.diaDelMes);

    await transacciones.create({
      concepto: plantilla.concepto,
      descripcion: plantilla.descripcion,
      categoriaId: plantilla.categoriaId,
      tipo: plantilla.tipo,
      monto: plantilla.monto,
      cuentaId: plantilla.cuentaId,
      estado: "PROGRAMADO",
      fecha,
      templateId: plantilla.id,
    });
    generadas++;
  }

  return generadas;
}
