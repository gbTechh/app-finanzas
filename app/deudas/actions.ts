"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { actualizarDeuda, crearDeuda } from "@/features/deudas/useCases";
import { ActualizarDeudaInput } from "@/features/deudas/dto";
import { fechaDeInput } from "@/shared/format";

export async function crearDeudaAction(formData: FormData) {
  await crearDeuda(container.deudas, {
    concepto: String(formData.get("concepto") ?? ""),
    categoriaId: String(formData.get("categoriaId") ?? ""),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    saldoInicial: Number(formData.get("saldoInicial") ?? 0),
    tasaAnual: Number(formData.get("tasaAnual") ?? 0),
    cuota: Number(formData.get("cuota") ?? 0),
    cuotasTotales: Number(formData.get("cuotasTotales") ?? 0),
    fechaInicio: fechaDeInput(formData.get("fechaInicio")),
    fechaFinEstimada: fechaDeInput(formData.get("fechaFinEstimada")),
  });
  revalidatePath("/deudas");
}

export async function actualizarDeudaAction(formData: FormData) {
  const id = String(formData.get("id"));
  await actualizarDeuda(container.deudas, id, {
    concepto: String(formData.get("concepto") ?? ""),
    categoriaId: String(formData.get("categoriaId") ?? ""),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    saldoInicial: Number(formData.get("saldoInicial") ?? 0),
    tasaAnual: Number(formData.get("tasaAnual") ?? 0),
    cuota: Number(formData.get("cuota") ?? 0),
    cuotasTotales: Number(formData.get("cuotasTotales") ?? 0),
    fechaInicio: fechaDeInput(formData.get("fechaInicio")),
    fechaFinEstimada: fechaDeInput(formData.get("fechaFinEstimada")),
    estado: String(formData.get("estado") ?? "ACTIVA") as ActualizarDeudaInput["estado"],
  });
  revalidatePath("/deudas");
}
