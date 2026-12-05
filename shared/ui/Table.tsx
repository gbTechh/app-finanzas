import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max text-left text-sm">{children}</table>
    </div>
  );
}

export const th = "border-b border-slate-200 px-3 py-2 font-medium text-slate-500";
export const td = "border-b border-slate-100 px-3 py-2 text-slate-700";
