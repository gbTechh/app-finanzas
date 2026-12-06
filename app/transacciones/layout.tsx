import { ReactNode } from "react";
import { TabBar } from "./TabBar";

export default function TransaccionesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-slate-900">Transacciones</h1>
      <TabBar />
      {children}
    </div>
  );
}
