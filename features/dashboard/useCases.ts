import { addMonths, startOfMonth } from "date-fns";
import {
  AccountConSaldos,
  IAccountRepository,
  IBudgetRepository,
  ICategoryRepository,
  IDebtRepository,
  IGoalRepository,
  ITransactionRepository,
} from "@/core";
import { periodoActual, periodoDeFecha } from "@/shared/period";
import { listarCuentasConSaldos } from "../cuentas/useCases";
import { listarDeudasConProgreso } from "../deudas/useCases";
import { listarMetasConProgreso } from "../metas/useCases";
import { obtenerPresupuestoDelMes } from "../presupuestos/useCases";

export interface PuntoGastoCategoria {
  categoria: string;
  monto: number;
}

export interface PuntoMensual {
  periodo: string;
  ingresos: number;
  gastos: number;
}

export interface ResumenDashboard {
  saldoTotal: number;
  comprometidoTotal: number;
  cuentas: AccountConSaldos[];
  gastoPorCategoria: PuntoGastoCategoria[];
  ingresoPorCategoria: PuntoGastoCategoria[];
  ingresosVsGastos: PuntoMensual[];
  presupuestoDelMes: Awaited<ReturnType<typeof obtenerPresupuestoDelMes>>;
  metasActivas: number;
  metasFaltanteTotal: number;
  deudaSaldoTotal: number;
}

const TIPOS_GASTO = ["GASTO_FIJO", "GASTO_VARIABLE", "DEUDA"] as const;

export async function obtenerResumenDashboard(repos: {
  cuentas: IAccountRepository;
  categorias: ICategoryRepository;
  transacciones: ITransactionRepository;
  presupuestos: IBudgetRepository;
  metas: IGoalRepository;
  deudas: IDebtRepository;
}): Promise<ResumenDashboard> {
  const ahora = new Date();

  const [cuentasConSaldo, categorias, metas, deudas, presupuestoDelMes] = await Promise.all([
    listarCuentasConSaldos(repos.cuentas, repos.transacciones),
    repos.categorias.findAll(),
    listarMetasConProgreso(repos.metas, repos.transacciones, ahora),
    listarDeudasConProgreso(repos.deudas, repos.transacciones),
    obtenerPresupuestoDelMes(repos.presupuestos, repos.categorias, repos.transacciones, periodoActual()),
  ]);

  const saldoTotal = cuentasConSaldo.reduce((acc, c) => acc + c.saldoActual, 0);
  const comprometidoTotal = cuentasConSaldo.reduce((acc, c) => acc + c.saldoComprometido, 0);

  const desdeVentana = addMonths(startOfMonth(ahora), -5);
  const movimientosVentana = await repos.transacciones.findMany({
    desde: desdeVentana,
    hasta: addMonths(startOfMonth(ahora), 1),
    estado: "EJECUTADO",
  });

  const categoriaPorId = new Map(categorias.map((c) => [c.id, c.nombre]));
  const gastoPorCategoriaMap = new Map<string, number>();
  const ingresoPorCategoriaMap = new Map<string, number>();
  const porMes = new Map<string, PuntoMensual>();

  for (let i = 0; i < 6; i++) {
    const periodo = periodoDeFecha(addMonths(desdeVentana, i));
    porMes.set(periodo, { periodo, ingresos: 0, gastos: 0 });
  }

  for (const t of movimientosVentana) {
    const periodo = periodoDeFecha(t.fecha);
    const punto = porMes.get(periodo);
    if (punto) {
      if (t.tipo === "INGRESO") punto.ingresos += t.monto;
      if ((TIPOS_GASTO as readonly string[]).includes(t.tipo)) punto.gastos += t.monto;
    }

    if (periodo === periodoActual()) {
      const nombre = categoriaPorId.get(t.categoriaId) ?? "—";
      if ((TIPOS_GASTO as readonly string[]).includes(t.tipo)) {
        gastoPorCategoriaMap.set(nombre, (gastoPorCategoriaMap.get(nombre) ?? 0) + t.monto);
      }
      if (t.tipo === "INGRESO") {
        ingresoPorCategoriaMap.set(nombre, (ingresoPorCategoriaMap.get(nombre) ?? 0) + t.monto);
      }
    }
  }

  return {
    saldoTotal,
    comprometidoTotal,
    cuentas: cuentasConSaldo,
    gastoPorCategoria: Array.from(gastoPorCategoriaMap, ([categoria, monto]) => ({
      categoria,
      monto,
    })),
    ingresoPorCategoria: Array.from(ingresoPorCategoriaMap, ([categoria, monto]) => ({
      categoria,
      monto,
    })),
    ingresosVsGastos: Array.from(porMes.values()),
    presupuestoDelMes,
    metasActivas: metas.filter((m) => m.estado === "ACTIVA").length,
    metasFaltanteTotal: metas
      .filter((m) => m.estado === "ACTIVA")
      .reduce((acc, m) => acc + m.faltante, 0),
    deudaSaldoTotal: deudas
      .filter((d) => d.estado === "ACTIVA")
      .reduce((acc, d) => acc + d.saldoActual, 0),
  };
}
