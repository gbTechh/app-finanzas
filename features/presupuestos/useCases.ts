import {
  BudgetLineConReal,
  calcularLineaPresupuesto,
  ICategoryRepository,
  IBudgetRepository,
  ITransactionRepository,
} from "@/core";
import { periodoAnterior } from "@/shared/period";
import { GuardarLineaInput, guardarLineaSchema, periodoSchema } from "./dto";

export interface ResumenPresupuesto {
  periodo: string;
  lineas: BudgetLineConReal[];
  totalPresupuestado: number;
  totalEjecutado: number;
  totalComprometido: number;
  totalDisponible: number;
}

export async function obtenerPresupuestoDelMes(
  presupuestos: IBudgetRepository,
  categorias: ICategoryRepository,
  transacciones: ITransactionRepository,
  periodoInput: string,
): Promise<ResumenPresupuesto> {
  const periodo = periodoSchema.parse(periodoInput);
  const presupuesto = await presupuestos.findByPeriodo(periodo);

  const lineasBase = presupuesto ? await presupuestos.findLineas(presupuesto.id) : [];
  const todasCategorias = await categorias.findAll();
  const categoriaPorId = new Map(todasCategorias.map((c) => [c.id, c.nombre]));

  const lineas = await Promise.all(
    lineasBase.map(async (linea) => {
      const movimientos = await transacciones.findByCategoriaYPeriodo(linea.categoriaId, periodo);
      return calcularLineaPresupuesto(
        linea,
        categoriaPorId.get(linea.categoriaId) ?? "—",
        movimientos,
      );
    }),
  );

  return {
    periodo,
    lineas,
    totalPresupuestado: suma(lineas, (l) => l.montoPresupuestado),
    totalEjecutado: suma(lineas, (l) => l.montoEjecutado),
    totalComprometido: suma(lineas, (l) => l.montoComprometido),
    totalDisponible: suma(lineas, (l) => l.disponible),
  };
}

export async function guardarLineaPresupuesto(
  presupuestos: IBudgetRepository,
  periodoInput: string,
  input: GuardarLineaInput,
) {
  const periodo = periodoSchema.parse(periodoInput);
  const { categoriaId, montoPresupuestado } = guardarLineaSchema.parse(input);

  const presupuesto =
    (await presupuestos.findByPeriodo(periodo)) ?? (await presupuestos.create(periodo));

  return presupuestos.upsertLinea(presupuesto.id, categoriaId, montoPresupuestado);
}

/** Copia las líneas del mes anterior al mes dado, para no rehacer el presupuesto cada vez. */
export async function duplicarMesAnterior(
  presupuestos: IBudgetRepository,
  periodoInput: string,
): Promise<number> {
  const periodo = periodoSchema.parse(periodoInput);
  const anterior = await presupuestos.findByPeriodo(periodoAnterior(periodo));
  if (!anterior) return 0;

  const lineasAnteriores = await presupuestos.findLineas(anterior.id);
  const destino = (await presupuestos.findByPeriodo(periodo)) ?? (await presupuestos.create(periodo));

  for (const linea of lineasAnteriores) {
    await presupuestos.upsertLinea(destino.id, linea.categoriaId, linea.montoPresupuestado);
  }

  return lineasAnteriores.length;
}

function suma<T>(items: T[], fn: (item: T) => number): number {
  return items.reduce((acc, item) => acc + fn(item), 0);
}
