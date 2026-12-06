"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PuntoGastoCategoria, PuntoMensual } from "@/features/dashboard/useCases";
import { formatMonto } from "@/shared/format";

const AZUL = "#2a78d6";
const NARANJA = "#eb6834";
const GRID = "#e1e0d9";
const EJE = "#c3c2b7";
const TEXTO_MUTED = "#898781";

const tickStyle = { fill: TEXTO_MUTED, fontSize: 12 };

function PorCategoriaChart({
  datos,
  color,
  mensajeVacio,
}: {
  datos: PuntoGastoCategoria[];
  color: string;
  mensajeVacio: string;
}) {
  const ordenado = [...datos].sort((a, b) => b.monto - a.monto);

  if (ordenado.length === 0) {
    return <p className="text-sm text-slate-400">{mensajeVacio}</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={Math.max(160, ordenado.length * 36)}>
      <BarChart data={ordenado} layout="vertical" margin={{ left: 8, right: 24 }}>
        <CartesianGrid stroke={GRID} horizontal={false} />
        <XAxis type="number" tick={tickStyle} axisLine={{ stroke: EJE }} tickLine={false} />
        <YAxis
          type="category"
          dataKey="categoria"
          width={90}
          tick={tickStyle}
          axisLine={{ stroke: EJE }}
          tickLine={false}
        />
        <Tooltip
          formatter={(value) => formatMonto(Number(value))}
          contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: GRID }}
        />
        <Bar dataKey="monto" fill={color} radius={[0, 4, 4, 0]} barSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GastoPorCategoriaChart({ datos }: { datos: PuntoGastoCategoria[] }) {
  return (
    <PorCategoriaChart
      datos={datos}
      color={AZUL}
      mensajeVacio="Sin gastos ejecutados este mes todavía."
    />
  );
}

export function IngresoPorCategoriaChart({ datos }: { datos: PuntoGastoCategoria[] }) {
  return (
    <PorCategoriaChart
      datos={datos}
      color={NARANJA}
      mensajeVacio="Sin ingresos ejecutados este mes todavía."
    />
  );
}

export function IngresosVsGastosChart({ datos }: { datos: PuntoMensual[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={datos} margin={{ top: 8 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey="periodo" tick={tickStyle} axisLine={{ stroke: EJE }} tickLine={false} />
        <YAxis tick={tickStyle} axisLine={{ stroke: EJE }} tickLine={false} />
        <Tooltip
          formatter={(value) => formatMonto(Number(value))}
          contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: GRID }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: TEXTO_MUTED }} />
        <Bar dataKey="ingresos" name="Ingresos" fill={AZUL} radius={[4, 4, 0, 0]} barSize={20} />
        <Bar dataKey="gastos" name="Gastos" fill={NARANJA} radius={[4, 4, 0, 0]} barSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
}
