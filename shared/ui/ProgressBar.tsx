export function ProgressBar({ porcentaje, color = "bg-slate-900" }: { porcentaje: number; color?: string }) {
  const valor = Math.min(100, Math.max(0, porcentaje));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${valor}%` }} />
    </div>
  );
}
