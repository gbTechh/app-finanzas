"use client";

import { useMemo, useState } from "react";
import { efectoSobreCuenta } from "@/core/services/calcularSaldoCuenta";
import { EstadoRegistro, TipoTransaccion } from "@/core";
import { formatFecha, formatMonto } from "@/shared/format";
import { Badge } from "./Badge";

export interface CuentaPanelInfo {
  id: string;
  nombre: string;
  saldoActual: number;
  saldoComprometido: number;
  saldoDisponible: number;
}

export interface MovimientoPanel {
  id: string;
  concepto: string;
  categoria: string;
  tipo: TipoTransaccion;
  monto: number;
  cuentaId: string;
  cuentaDestinoId: string | null;
  estado: EstadoRegistro;
  fechaISO: string;
}

export function CuentaTimelinePanel({
  cuentas,
  movimientos,
}: {
  cuentas: CuentaPanelInfo[];
  movimientos: MovimientoPanel[];
}) {
  const [abierto, setAbierto] = useState(false);
  const [cuentaId, setCuentaId] = useState(cuentas[0]?.id ?? "");

  const cuenta = cuentas.find((c) => c.id === cuentaId);

  const movimientosDeLaCuenta = useMemo(() => {
    return movimientos
      .filter(
        (m) =>
          m.cuentaId === cuentaId || (m.cuentaDestinoId === cuentaId && m.tipo === "TRANSFERENCIA"),
      )
      .sort((a, b) => new Date(b.fechaISO).getTime() - new Date(a.fechaISO).getTime());
  }, [movimientos, cuentaId]);

  if (cuentas.length === 0) return null;

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="fixed bottom-24 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-xl text-white shadow-lg transition-transform hover:scale-105"
        aria-label="Ver progreso de la cuenta"
        title="Ver progreso de la cuenta"
      >
        📈
      </button>
    );
  }

  return (
    <div className="fixed right-0 bottom-24 top-24 z-20 flex flex-col rounded-bl-lg rounded-tl-lg border border-slate-200 bg-white shadow-xl w-48">
      <div className="flex items-center gap-2 border-b border-slate-200 p-3">
        <select
          value={cuentaId}
          onChange={(e) => setCuentaId(e.target.value)}
          className="flex-1 rounded-md border border-slate-300 px-2 py-1.5 text-sm"
        >
          {cuentas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setAbierto(false)}
          className="shrink-0 rounded-md px-2 py-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Cerrar"
        >
          ✕
        </button>
      </div>

      {cuenta ? (
        <div className="flex flex-col gap-0 border-b border-slate-100 p-3 text-center">
          <div className="flex justify-center items-center gap-2 border-b border-slate-100 pb-2">
            <div>
              <p className="text-[11px] text-slate-400">Actual</p>
              <p className="text-sm font-semibold text-slate-900">{formatMonto(cuenta.saldoActual)}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Comprometido</p>
              <p className="text-sm font-semibold text-slate-900">
                {formatMonto(cuenta.saldoComprometido)}
              </p>
            </div>
          </div>
          <div className="mt-2 flex justify-center items-center gap-2">
            <p className="text-[11px] text-slate-400">Disponible</p>
            <p className="text-sm font-semibold text-slate-900">
              {formatMonto(cuenta.saldoDisponible)}
            </p>
          </div>
        </div>
      ) : null}

      <div className="flex-1 overflow-y-auto p-2">
        {movimientosDeLaCuenta.length === 0 ? (
          <p className="text-sm text-slate-400">Sin movimientos en esta cuenta.</p>
        ) : (
          <ol className="relative border-l border-slate-200 pl-4">
            {movimientosDeLaCuenta.map((m) => {
              const efecto = efectoSobreCuenta(m, cuentaId);
              const positivo = efecto >= 0;
              const colorPunto =
                m.estado !== "EJECUTADO" ? "bg-amber-400" : positivo ? "bg-emerald-500" : "bg-red-500";
              const colorMonto =
                m.estado !== "EJECUTADO"
                  ? "text-amber-600"
                  : positivo
                    ? "text-emerald-600"
                    : "text-red-600";

              return (
                <li key={m.id} className="mb-4 last:mb-0">
                  <span className={`absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full ${colorPunto}`} />
                  <p className="text-[11px] text-slate-400">{formatFecha(m.fechaISO)}</p>
                  <p className="text-sm font-medium text-slate-800">{m.concepto}</p>
                  <p className="text-[11px] text-slate-400">{m.categoria}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge tono={m.estado}>{m.estado}</Badge>
                    <span className={`text-[12px] font-semibold ${colorMonto}`}>
                      {positivo ? "+" : "-"}
                      {formatMonto(Math.abs(efecto))}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
