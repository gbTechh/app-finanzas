export interface Account {
  id: string;
  nombre: string;
  saldoInicial: number;
  activo: boolean;
  createdAt: Date;
}

/** Cuenta con los saldos derivados calculados por core/services/calcularSaldoCuenta. */
export interface AccountConSaldos extends Account {
  saldoActual: number;
  saldoComprometido: number;
  saldoDisponible: number;
}
