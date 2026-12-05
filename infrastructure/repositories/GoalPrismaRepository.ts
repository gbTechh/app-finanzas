import { prisma } from "../db";
import { EstadoMeta, Goal, GoalInput, IGoalRepository } from "../../core";
import { toGoal } from "../mappers/mappers";

export class GoalPrismaRepository implements IGoalRepository {
  async create(input: GoalInput): Promise<Goal> {
    const row = await prisma.goal.create({ data: input });
    return toGoal(row);
  }

  async update(id: string, input: Partial<GoalInput & { estado: EstadoMeta }>): Promise<Goal> {
    const row = await prisma.goal.update({ where: { id }, data: input });
    return toGoal(row);
  }

  async findAll(): Promise<Goal[]> {
    const rows = await prisma.goal.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map(toGoal);
  }

  async findById(id: string): Promise<Goal | null> {
    const row = await prisma.goal.findUnique({ where: { id } });
    return row ? toGoal(row) : null;
  }
}
