import { Budget, BudgetLine } from "../entities";

export interface IBudgetRepository {
  findByPeriodo(periodo: string): Promise<Budget | null>;
  create(periodo: string): Promise<Budget>;
  findLineas(presupuestoId: string): Promise<BudgetLine[]>;
  /** Crea la línea si no existe para esa categoría, o actualiza el monto si ya existe. */
  upsertLinea(presupuestoId: string, categoriaId: string, montoPresupuestado: number): Promise<BudgetLine>;
  eliminarLinea(id: string): Promise<void>;
}
