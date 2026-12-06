import { prisma } from "../db";
import {
  ITransactionRepository,
  Transaction,
  TransactionFiltro,
  TransactionHistoryEntry,
  TransactionInput,
} from "../../core";
import { toTransaction, toTransactionHistoryEntry } from "../mappers/mappers";

function periodoARango(periodo: string): { desde: Date; hasta: Date } {
  const [anio, mes] = periodo.split("-").map(Number);
  return { desde: new Date(anio, mes - 1, 1), hasta: new Date(anio, mes, 1) };
}

export class TransactionPrismaRepository implements ITransactionRepository {
  async create(input: TransactionInput): Promise<Transaction> {
    const row = await prisma.$transaction(async (tx) => {
      const creada = await tx.transaction.create({ data: input });
      await tx.transactionHistory.create({
        data: {
          transaccionId: creada.id,
          accion: "CREADO",
          datosNuevos: JSON.stringify(creada),
        },
      });
      return creada;
    });
    return toTransaction(row);
  }

  async update(id: string, input: Partial<TransactionInput>): Promise<Transaction> {
    const row = await prisma.$transaction(async (tx) => {
      const anterior = await tx.transaction.findUniqueOrThrow({ where: { id } });
      const actualizada = await tx.transaction.update({ where: { id }, data: input });
      await tx.transactionHistory.create({
        data: {
          transaccionId: id,
          accion: "ACTUALIZADO",
          datosAnteriores: JSON.stringify(anterior),
          datosNuevos: JSON.stringify(actualizada),
        },
      });
      return actualizada;
    });
    return toTransaction(row);
  }

  async remove(id: string): Promise<Transaction> {
    const row = await prisma.$transaction(async (tx) => {
      const anterior = await tx.transaction.findUniqueOrThrow({ where: { id } });
      await tx.transactionHistory.create({
        data: {
          transaccionId: id,
          accion: "ELIMINADO",
          datosAnteriores: JSON.stringify(anterior),
        },
      });
      await tx.transaction.delete({ where: { id } });
      return anterior;
    });
    return toTransaction(row);
  }

  async findById(id: string): Promise<Transaction | null> {
    const row = await prisma.transaction.findUnique({ where: { id } });
    return row ? toTransaction(row) : null;
  }

  async findMany(filtro: TransactionFiltro = {}): Promise<Transaction[]> {
    const rows = await prisma.transaction.findMany({
      where: {
        cuentaId: filtro.cuentaId,
        categoriaId: filtro.categoriaId,
        tipo: filtro.tipo,
        estado: filtro.estado,
        fecha: filtro.desde || filtro.hasta ? { gte: filtro.desde, lt: filtro.hasta } : undefined,
      },
      orderBy: { fecha: "desc" },
    });
    return rows.map(toTransaction);
  }

  async findByAccount(accountId: string): Promise<Transaction[]> {
    const rows = await prisma.transaction.findMany({
      where: { OR: [{ cuentaId: accountId }, { cuentaDestinoId: accountId }] },
    });
    return rows.map(toTransaction);
  }

  async findByCategoriaYPeriodo(categoriaId: string, periodo: string): Promise<Transaction[]> {
    const { desde, hasta } = periodoARango(periodo);
    const rows = await prisma.transaction.findMany({
      where: { categoriaId, fecha: { gte: desde, lt: hasta } },
    });
    return rows.map(toTransaction);
  }

  async findByMeta(metaId: string): Promise<Transaction[]> {
    const rows = await prisma.transaction.findMany({ where: { metaId } });
    return rows.map(toTransaction);
  }

  async findByDeuda(deudaId: string): Promise<Transaction[]> {
    const rows = await prisma.transaction.findMany({ where: { deudaId } });
    return rows.map(toTransaction);
  }

  async findByTemplateEnPeriodo(templateId: string, periodo: string): Promise<Transaction | null> {
    const { desde, hasta } = periodoARango(periodo);
    const row = await prisma.transaction.findFirst({
      where: { templateId, fecha: { gte: desde, lt: hasta } },
    });
    return row ? toTransaction(row) : null;
  }

  async findFondeadasPor(transferenciaId: string): Promise<Transaction[]> {
    const rows = await prisma.transaction.findMany({ where: { fondeoId: transferenciaId } });
    return rows.map(toTransaction);
  }

  async getHistorial(transaccionId: string): Promise<TransactionHistoryEntry[]> {
    const rows = await prisma.transactionHistory.findMany({
      where: { transaccionId },
      orderBy: { fecha: "desc" },
    });
    return rows.map(toTransactionHistoryEntry);
  }
}
