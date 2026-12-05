import { prisma } from "../db";
import { Category, CategoryInput, ICategoryRepository } from "../../core";
import { toCategory } from "../mappers/mappers";

export class CategoryPrismaRepository implements ICategoryRepository {
  async create(input: CategoryInput): Promise<Category> {
    const row = await prisma.category.create({ data: { nombre: input.nombre } });
    return toCategory(row);
  }

  async update(
    id: string,
    input: Partial<CategoryInput & { activo: boolean }>,
  ): Promise<Category> {
    const row = await prisma.category.update({ where: { id }, data: input });
    return toCategory(row);
  }

  async findAll(incluirInactivas = false): Promise<Category[]> {
    const rows = await prisma.category.findMany({
      where: incluirInactivas ? undefined : { activo: true },
      orderBy: { nombre: "asc" },
    });
    return rows.map(toCategory);
  }

  async findById(id: string): Promise<Category | null> {
    const row = await prisma.category.findUnique({ where: { id } });
    return row ? toCategory(row) : null;
  }
}
