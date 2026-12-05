import { prisma } from "../db";
import {
  IRecurringTemplateRepository,
  RecurringTemplate,
  RecurringTemplateInput,
} from "../../core";
import { toRecurringTemplate } from "../mappers/mappers";

export class RecurringTemplatePrismaRepository implements IRecurringTemplateRepository {
  async create(input: RecurringTemplateInput): Promise<RecurringTemplate> {
    const row = await prisma.recurringTemplate.create({ data: input });
    return toRecurringTemplate(row);
  }

  async update(
    id: string,
    input: Partial<RecurringTemplateInput & { activo: boolean }>,
  ): Promise<RecurringTemplate> {
    const row = await prisma.recurringTemplate.update({ where: { id }, data: input });
    return toRecurringTemplate(row);
  }

  async findAll(): Promise<RecurringTemplate[]> {
    const rows = await prisma.recurringTemplate.findMany({ orderBy: { concepto: "asc" } });
    return rows.map(toRecurringTemplate);
  }

  async findActivos(): Promise<RecurringTemplate[]> {
    const rows = await prisma.recurringTemplate.findMany({ where: { activo: true } });
    return rows.map(toRecurringTemplate);
  }

  async findById(id: string): Promise<RecurringTemplate | null> {
    const row = await prisma.recurringTemplate.findUnique({ where: { id } });
    return row ? toRecurringTemplate(row) : null;
  }
}
