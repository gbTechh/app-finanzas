"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { duplicarMesAnterior, guardarLineaPresupuesto } from "@/features/presupuestos/useCases";

export async function guardarLineaAction(formData: FormData) {
  const periodo = String(formData.get("periodo"));
  await guardarLineaPresupuesto(container.presupuestos, periodo, {
    categoriaId: String(formData.get("categoriaId") ?? ""),
    montoPresupuestado: Number(formData.get("montoPresupuestado") ?? 0),
  });
  revalidatePath("/presupuestos");
}

export async function duplicarMesAnteriorAction(formData: FormData) {
  const periodo = String(formData.get("periodo"));
  await duplicarMesAnterior(container.presupuestos, periodo);
  revalidatePath("/presupuestos");
}
