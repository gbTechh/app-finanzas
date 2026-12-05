"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { actualizarMeta, crearMeta } from "@/features/metas/useCases";
import { ActualizarMetaInput } from "@/features/metas/dto";
import { fechaDeInput } from "@/shared/format";

export async function crearMetaAction(formData: FormData) {
  await crearMeta(container.metas, {
    nombre: String(formData.get("nombre") ?? ""),
    montoObjetivo: Number(formData.get("montoObjetivo") ?? 0),
    montoInicial: Number(formData.get("montoInicial") ?? 0),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    aportePlanMensual: formData.get("aportePlanMensual")
      ? Number(formData.get("aportePlanMensual"))
      : null,
    fechaInicio: fechaDeInput(formData.get("fechaInicio")),
  });
  revalidatePath("/metas");
}

export async function actualizarMetaAction(formData: FormData) {
  const id = String(formData.get("id"));
  await actualizarMeta(container.metas, id, {
    nombre: String(formData.get("nombre") ?? ""),
    montoObjetivo: Number(formData.get("montoObjetivo") ?? 0),
    montoInicial: Number(formData.get("montoInicial") ?? 0),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    aportePlanMensual: formData.get("aportePlanMensual")
      ? Number(formData.get("aportePlanMensual"))
      : null,
    estado: String(formData.get("estado") ?? "ACTIVA") as ActualizarMetaInput["estado"],
  });
  revalidatePath("/metas");
}
