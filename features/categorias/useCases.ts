import { Category, ICategoryRepository } from "@/core";
import {
  ActualizarCategoriaInput,
  actualizarCategoriaSchema,
  CrearCategoriaInput,
  crearCategoriaSchema,
} from "./dto";

export async function crearCategoria(
  repo: ICategoryRepository,
  input: CrearCategoriaInput,
): Promise<Category> {
  const data = crearCategoriaSchema.parse(input);
  return repo.create(data);
}

export async function listarCategorias(
  repo: ICategoryRepository,
  incluirInactivas = false,
): Promise<Category[]> {
  return repo.findAll(incluirInactivas);
}

export async function actualizarCategoria(
  repo: ICategoryRepository,
  id: string,
  input: ActualizarCategoriaInput,
): Promise<Category> {
  const data = actualizarCategoriaSchema.parse(input);
  return repo.update(id, data);
}
