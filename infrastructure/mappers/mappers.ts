import type {
  Category as PrismaCategory,
  Account as PrismaAccount,
  Transaction as PrismaTransaction,
  TransactionHistory as PrismaTransactionHistory,
  RecurringTemplate as PrismaRecurringTemplate,
  Budget as PrismaBudget,
  BudgetLine as PrismaBudgetLine,
  Goal as PrismaGoal,
  Debt as PrismaDebt,
} from "@prisma/client";
import {
  Account,
  Budget,
  BudgetLine,
  Category,
  Debt,
  Goal,
  RecurringTemplate,
  Transaction,
  TransactionHistoryEntry,
} from "../../core/entities";

export function toCategory(row: PrismaCategory): Category {
  return { id: row.id, nombre: row.nombre, activo: row.activo, createdAt: row.createdAt };
}

export function toAccount(row: PrismaAccount): Account {
  return {
    id: row.id,
    nombre: row.nombre,
    saldoInicial: row.saldoInicial,
    activo: row.activo,
    createdAt: row.createdAt,
  };
}

export function toTransaction(row: PrismaTransaction): Transaction {
  return {
    id: row.id,
    concepto: row.concepto,
    descripcion: row.descripcion,
    categoriaId: row.categoriaId,
    tipo: row.tipo as Transaction["tipo"],
    monto: row.monto,
    cuentaId: row.cuentaId,
    cuentaDestinoId: row.cuentaDestinoId,
    estado: row.estado as Transaction["estado"],
    fecha: row.fecha,
    deudaId: row.deudaId,
    metaId: row.metaId,
    templateId: row.templateId,
    fondeoId: row.fondeoId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function toTransactionHistoryEntry(row: PrismaTransactionHistory): TransactionHistoryEntry {
  return {
    id: row.id,
    transaccionId: row.transaccionId,
    accion: row.accion as TransactionHistoryEntry["accion"],
    datosAnteriores: row.datosAnteriores ? JSON.parse(row.datosAnteriores) : null,
    datosNuevos: row.datosNuevos ? JSON.parse(row.datosNuevos) : null,
    fecha: row.fecha,
  };
}

export function toRecurringTemplate(row: PrismaRecurringTemplate): RecurringTemplate {
  return {
    id: row.id,
    concepto: row.concepto,
    descripcion: row.descripcion,
    categoriaId: row.categoriaId,
    tipo: row.tipo as RecurringTemplate["tipo"],
    monto: row.monto,
    cuentaId: row.cuentaId,
    diaDelMes: row.diaDelMes,
    activo: row.activo,
    fechaInicio: row.fechaInicio,
    fechaFin: row.fechaFin,
    createdAt: row.createdAt,
  };
}

export function toBudget(row: PrismaBudget): Budget {
  return { id: row.id, periodo: row.periodo, createdAt: row.createdAt };
}

export function toBudgetLine(row: PrismaBudgetLine): BudgetLine {
  return {
    id: row.id,
    presupuestoId: row.presupuestoId,
    categoriaId: row.categoriaId,
    montoPresupuestado: row.montoPresupuestado,
  };
}

export function toGoal(row: PrismaGoal): Goal {
  return {
    id: row.id,
    nombre: row.nombre,
    montoObjetivo: row.montoObjetivo,
    montoInicial: row.montoInicial,
    cuentaId: row.cuentaId,
    aportePlanMensual: row.aportePlanMensual,
    fechaInicio: row.fechaInicio,
    estado: row.estado as Goal["estado"],
    createdAt: row.createdAt,
  };
}

export function toDebt(row: PrismaDebt): Debt {
  return {
    id: row.id,
    concepto: row.concepto,
    categoriaId: row.categoriaId,
    cuentaId: row.cuentaId,
    saldoInicial: row.saldoInicial,
    tasaAnual: row.tasaAnual,
    cuota: row.cuota,
    cuotasTotales: row.cuotasTotales,
    fechaInicio: row.fechaInicio,
    fechaFinEstimada: row.fechaFinEstimada,
    estado: row.estado as Debt["estado"],
    createdAt: row.createdAt,
  };
}
