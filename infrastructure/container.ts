import { AccountPrismaRepository } from "./repositories/AccountPrismaRepository";
import { BudgetPrismaRepository } from "./repositories/BudgetPrismaRepository";
import { CategoryPrismaRepository } from "./repositories/CategoryPrismaRepository";
import { DebtPrismaRepository } from "./repositories/DebtPrismaRepository";
import { GoalPrismaRepository } from "./repositories/GoalPrismaRepository";
import { RecurringTemplatePrismaRepository } from "./repositories/RecurringTemplatePrismaRepository";
import { TransactionPrismaRepository } from "./repositories/TransactionPrismaRepository";

/** Composition root: única fuente de las implementaciones concretas que `app/` inyecta en los casos de uso de `features/`. */
export const container = {
  categorias: new CategoryPrismaRepository(),
  cuentas: new AccountPrismaRepository(),
  transacciones: new TransactionPrismaRepository(),
  plantillas: new RecurringTemplatePrismaRepository(),
  presupuestos: new BudgetPrismaRepository(),
  metas: new GoalPrismaRepository(),
  deudas: new DebtPrismaRepository(),
};
