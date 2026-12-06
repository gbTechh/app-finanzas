import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { listarCuentasConSaldos } from "@/features/cuentas/useCases";
import { listarTransacciones } from "@/features/transacciones/useCases";
import { Nav } from "@/shared/ui/Nav";
import { BottomNav } from "@/shared/ui/BottomNav";
import { CuentaTimelinePanel, MovimientoPanel } from "@/shared/ui/CuentaTimelinePanel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finanzas",
  description: "Control de finanzas personales",
};

// Todas las páginas leen datos propios del usuario desde SQLite: siempre
// deben reflejar el estado actual, nunca servir una instantánea cacheada.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [cuentas, categorias, transacciones] = await Promise.all([
    listarCuentasConSaldos(container.cuentas, container.transacciones),
    listarCategorias(container.categorias, true),
    listarTransacciones(container.transacciones),
  ]);

  const categoriaNombre = new Map(categorias.map((c) => [c.id, c.nombre]));

  const movimientos: MovimientoPanel[] = transacciones.map((t) => ({
    id: t.id,
    concepto: t.concepto,
    categoria: categoriaNombre.get(t.categoriaId) ?? "—",
    tipo: t.tipo,
    monto: t.monto,
    cuentaId: t.cuentaId,
    cuentaDestinoId: t.cuentaDestinoId,
    estado: t.estado,
    fechaISO: t.fecha.toISOString(),
  }));

  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50">
        <Nav />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-20">{children}</main>
        <BottomNav />
        <CuentaTimelinePanel
          cuentas={cuentas.map((c) => ({
            id: c.id,
            nombre: c.nombre,
            saldoActual: c.saldoActual,
            saldoComprometido: c.saldoComprometido,
            saldoDisponible: c.saldoDisponible,
          }))}
          movimientos={movimientos}
        />
      </body>
    </html>
  );
}
