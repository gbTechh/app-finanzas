"use server";

import { revalidatePath } from "next/cache";
import { container } from "@/infrastructure/container";
import { actualizarCategoria, crearCategoria } from "@/features/categorias/useCases";

export async function crearCategoriaAction(formData: FormData) {
  await crearCategoria(container.categorias, {
    nombre: String(formData.get("nombre") ?? ""),
  });
  revalidatePath("/configuracion/categorias");
}

export async function alternarCategoriaAction(id: string, activo: boolean) {
  await actualizarCategoria(container.categorias, id, { activo });
  revalidatePath("/configuracion/categorias");
}

export async function renombrarCategoriaAction(formData: FormData) {
  const id = String(formData.get("id"));
  await actualizarCategoria(container.categorias, id, {
    nombre: String(formData.get("nombre") ?? ""),
  });
  revalidatePath("/configuracion/categorias");
}
