import { prisma } from "../db";
import { Account, AccountInput, IAccountRepository } from "../../core";
import { toAccount } from "../mappers/mappers";

export class AccountPrismaRepository implements IAccountRepository {
  async create(input: AccountInput): Promise<Account> {
    const row = await prisma.account.create({
      data: { nombre: input.nombre, saldoInicial: input.saldoInicial },
    });
    return toAccount(row);
  }

  async update(
    id: string,
    input: Partial<AccountInput & { activo: boolean }>,
  ): Promise<Account> {
    const row = await prisma.account.update({ where: { id }, data: input });
    return toAccount(row);
  }

  async findAll(incluirInactivas = false): Promise<Account[]> {
    const rows = await prisma.account.findMany({
      where: incluirInactivas ? undefined : { activo: true },
      orderBy: { nombre: "asc" },
    });
    return rows.map(toAccount);
  }

  async findById(id: string): Promise<Account | null> {
    const row = await prisma.account.findUnique({ where: { id } });
    return row ? toAccount(row) : null;
  }
}
