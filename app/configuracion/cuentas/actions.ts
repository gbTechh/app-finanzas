"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { actualizarCuenta, crearCuenta } from "@/features/cuentas/useCases";

export async function crearCuentaAction(formData: FormData) {
  await crearCuenta(container.cuentas, {
    nombre: String(formData.get("nombre") ?? ""),
    saldoInicial: Number(formData.get("saldoInicial") ?? 0),
  });
  revalidatePath("/configuracion/cuentas");
}

export async function actualizarCuentaAction(formData: FormData) {
  const id = String(formData.get("id"));
  await actualizarCuenta(container.cuentas, id, {
    nombre: String(formData.get("nombre") ?? ""),
    saldoInicial: Number(formData.get("saldoInicial") ?? 0),
  });
  revalidatePath("/configuracion/cuentas");
}

export async function alternarCuentaAction(id: string, activo: boolean) {
  await actualizarCuenta(container.cuentas, id, { activo });
  revalidatePath("/configuracion/cuentas");
}
