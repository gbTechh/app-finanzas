export interface Budget {
  id: string;
  periodo: string; // "YYYY-MM"
  createdAt: Date;
}

export interface BudgetLine {
  id: string;
  presupuestoId: string;
  categoriaId: string;
  montoPresupuestado: number;
}

/** Línea de presupuesto con lo real/comprometido calculado por core/services/calcularLineaPresupuesto. */
export interface BudgetLineConReal extends BudgetLine {
  categoriaNombre: string;
  montoEjecutado: number;
  montoComprometido: number;
  disponible: number;
}
