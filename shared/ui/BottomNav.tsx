"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENLACES = [
  { href: "/dashboard", label: "Dashboard", icono: "📊" },
  { href: "/transacciones", label: "Transacciones", icono: "💸" },
  { href: "/configuracion/cuentas", label: "Cuentas", icono: "🏦" },
  { href: "/presupuestos", label: "Presupuesto", icono: "🧮" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl">
        {ENLACES.map((enlace) => {
          const activo = pathname === enlace.href || pathname?.startsWith(enlace.href + "/");
          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors ${
                activo ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span className="text-lg leading-none">{enlace.icono}</span>
              {enlace.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
