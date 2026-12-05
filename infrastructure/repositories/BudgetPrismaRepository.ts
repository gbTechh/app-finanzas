import { prisma } from "../db";
import { Budget, BudgetLine, IBudgetRepository } from "../../core";
import { toBudget, toBudgetLine } from "../mappers/mappers";

export class BudgetPrismaRepository implements IBudgetRepository {
  async findByPeriodo(periodo: string): Promise<Budget | null> {
    const row = await prisma.budget.findUnique({ where: { periodo } });
    return row ? toBudget(row) : null;
  }

  async create(periodo: string): Promise<Budget> {
    const row = await prisma.budget.create({ data: { periodo } });
    return toBudget(row);
  }

  async findLineas(presupuestoId: string): Promise<BudgetLine[]> {
    const rows = await prisma.budgetLine.findMany({ where: { presupuestoId } });
    return rows.map(toBudgetLine);
  }

  async upsertLinea(
    presupuestoId: string,
    categoriaId: string,
    montoPresupuestado: number,
  ): Promise<BudgetLine> {
    const row = await prisma.budgetLine.upsert({
      where: { presupuestoId_categoriaId: { presupuestoId, categoriaId } },
      update: { montoPresupuestado },
      create: { presupuestoId, categoriaId, montoPresupuestado },
    });
    return toBudgetLine(row);
  }

  async eliminarLinea(id: string): Promise<void> {
    await prisma.budgetLine.delete({ where: { id } });
  }
}
