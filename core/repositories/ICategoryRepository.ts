import { Category } from "../entities";

export interface CategoryInput {
  nombre: string;
}

export interface ICategoryRepository {
  create(input: CategoryInput): Promise<Category>;
  update(id: string, input: Partial<CategoryInput & { activo: boolean }>): Promise<Category>;
  findAll(incluirInactivas?: boolean): Promise<Category[]>;
  findById(id: string): Promise<Category | null>;
}
