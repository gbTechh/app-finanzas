import { ReactNode } from "react";

const estilos: Record<string, string> = {
  PROGRAMADO: "bg-amber-100 text-amber-800",
  EJECUTADO: "bg-emerald-100 text-emerald-800",
  CANCELADO: "bg-slate-200 text-slate-600",
  ACTIVA: "bg-emerald-100 text-emerald-800",
  ACTIVO: "bg-emerald-100 text-emerald-800",
  INACTIVA: "bg-slate-200 text-slate-600",
  COMPLETADA: "bg-blue-100 text-blue-800",
  INGRESO: "bg-emerald-100 text-emerald-800",
  GASTO_FIJO: "bg-orange-100 text-orange-800",
  GASTO_VARIABLE: "bg-amber-100 text-amber-800",
  DEUDA: "bg-red-100 text-red-800",
  TRANSFERENCIA: "bg-sky-100 text-sky-800",
};

export function Badge({ children, tono }: { children: ReactNode; tono?: string }) {
  const clases = (tono && estilos[tono]) ?? "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${clases}`}>
      {children}
    </span>
  );
}
