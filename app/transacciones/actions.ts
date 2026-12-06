"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import {
  actualizarTransaccionConFondeo,
  crearTransaccionConFondeo,
  eliminarTransaccion,
} from "@/features/transacciones/useCases";
import { CrearTransaccionInput } from "@/features/transacciones/dto";
import { fechaDeInput } from "@/shared/format";

function vacioANull(valor: FormDataEntryValue | null): string | null {
  const texto = valor ? String(valor).trim() : "";
  return texto.length > 0 ? texto : null;
}

function leerCamposTransaccion(formData: FormData) {
  return {
    concepto: String(formData.get("concepto") ?? ""),
    descripcion: vacioANull(formData.get("descripcion")),
    categoriaId: String(formData.get("categoriaId") ?? ""),
    tipo: String(formData.get("tipo") ?? "") as CrearTransaccionInput["tipo"],
    monto: Number(formData.get("monto") ?? 0),
    cuentaId: String(formData.get("cuentaId") ?? ""),
    cuentaDestinoId: vacioANull(formData.get("cuentaDestinoId")),
    estado: String(formData.get("estado") ?? "PROGRAMADO") as CrearTransaccionInput["estado"],
    fecha: fechaDeInput(formData.get("fecha")),
    deudaId: vacioANull(formData.get("deudaId")),
    metaId: vacioANull(formData.get("metaId")),
  };
}

export async function crearTransaccionAction(formData: FormData) {
  const fondeoDesdeCuentaId = vacioANull(formData.get("fondeoDesdeCuentaId"));
  await crearTransaccionConFondeo(
    container.transacciones,
    leerCamposTransaccion(formData),
    fondeoDesdeCuentaId,
  );
  revalidatePath("/transacciones");
  revalidatePath("/dashboard");
  revalidatePath("/configuracion/cuentas");
}

export async function actualizarTransaccionAction(formData: FormData) {
  const id = String(formData.get("id"));
  const fondeoDesdeCuentaId = vacioANull(formData.get("fondeoDesdeCuentaId"));
  await actualizarTransaccionConFondeo(
    container.transacciones,
    id,
    leerCamposTransaccion(formData),
    fondeoDesdeCuentaId,
  );
  revalidatePath("/transacciones");
  revalidatePath("/dashboard");
  revalidatePath("/configuracion/cuentas");
}

export async function eliminarTransaccionAction(id: string) {
  await eliminarTransaccion(container.transacciones, id);
  revalidatePath("/transacciones");
  revalidatePath("/dashboard");
}
