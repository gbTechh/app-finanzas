import { prisma } from "../db";
import { Debt, DebtInput, EstadoDeuda, IDebtRepository } from "../../core";
import { toDebt } from "../mappers/mappers";

export class DebtPrismaRepository implements IDebtRepository {
  async create(input: DebtInput): Promise<Debt> {
    const row = await prisma.debt.create({ data: input });
    return toDebt(row);
  }

  async update(id: string, input: Partial<DebtInput & { estado: EstadoDeuda }>): Promise<Debt> {
    const row = await prisma.debt.update({ where: { id }, data: input });
    return toDebt(row);
  }

  async findAll(): Promise<Debt[]> {
    const rows = await prisma.debt.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map(toDebt);
  }

  async findById(id: string): Promise<Debt | null> {
    const row = await prisma.debt.findUnique({ where: { id } });
    return row ? toDebt(row) : null;
  }
}
