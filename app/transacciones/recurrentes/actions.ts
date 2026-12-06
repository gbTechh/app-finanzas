"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { actualizarPlantilla, crearPlantilla } from "@/features/recurrentes/useCases";
import { CrearPlantillaInput } from "@/features/recurrentes/dto";
import { fechaDeInput } from "@/shared/format";

export async function crearPlantillaAction(formData: FormData) {
  await crearPlantilla(container.plantillas, {
    concepto: String(formData.get("concepto") ?? ""),
    categoriaId: String(formData.get("categoriaId") ?? ""),
    tipo: String(formData.get("tipo") ?? "GASTO_FIJO") as CrearPlantillaInput["tipo"],
    monto: Number(formData.get("monto") ?? 0),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    diaDelMes: Number(formData.get("diaDelMes") ?? 1),
    fechaInicio: fechaDeInput(formData.get("fechaInicio")),
  });
  revalidatePath("/transacciones/recurrentes");
}

export async function alternarPlantillaAction(id: string, activo: boolean) {
  await actualizarPlantilla(container.plantillas, id, { activo });
  revalidatePath("/transacciones/recurrentes");
}
