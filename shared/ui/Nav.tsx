"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lo esencial (Dashboard, Transacciones, Cuentas, Presupuestos) vive en el
// menú inferior fijo (BottomNav); aquí va el resto.
const ENLACES = [
  { href: "/metas", label: "Metas" },
  { href: "/deudas", label: "Deudas" },
  { href: "/configuracion/categorias", label: "Categorías" },
  { href: "/configuracion/datos", label: "Datos" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-2">
        <span className="mr-4 shrink-0 text-sm font-semibold text-slate-900">💰 Finanzas</span>
        {ENLACES.map((enlace) => {
          const activo = pathname === enlace.href || pathname?.startsWith(enlace.href + "/");
          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                activo ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {enlace.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
