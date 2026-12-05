-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nombre" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "accounts" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nombre" TEXT NOT NULL,
    "saldoInicial" REAL NOT NULL DEFAULT 0,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "transactions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "concepto" TEXT NOT NULL,
    "descripcion" TEXT,
    "categoriaId" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "monto" REAL NOT NULL,
    "cuentaId" TEXT NOT NULL,
    "cuentaDestinoId" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'PROGRAMADO',
    "fecha" DATETIME NOT NULL,
    "deudaId" TEXT,
    "metaId" TEXT,
    "templateId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "transactions_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "transactions_cuentaId_fkey" FOREIGN KEY ("cuentaId") REFERENCES "accounts" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "transactions_cuentaDestinoId_fkey" FOREIGN KEY ("cuentaDestinoId") REFERENCES "accounts" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_deudaId_fkey" FOREIGN KEY ("deudaId") REFERENCES "debts" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_metaId_fkey" FOREIGN KEY ("metaId") REFERENCES "goals" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "recurring_templates" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "transaction_history" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "transaccionId" TEXT NOT NULL,
    "accion" TEXT NOT NULL,
    "datosAnteriores" TEXT,
    "datosNuevos" TEXT,
    "fecha" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "transaction_history_transaccionId_fkey" FOREIGN KEY ("transaccionId") REFERENCES "transactions" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "recurring_templates" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "concepto" TEXT NOT NULL,
    "descripcion" TEXT,
    "categoriaId" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "monto" REAL NOT NULL,
    "cuentaId" TEXT NOT NULL,
    "diaDelMes" INTEGER NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "fechaInicio" DATETIME NOT NULL,
    "fechaFin" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "recurring_templates_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "recurring_templates_cuentaId_fkey" FOREIGN KEY ("cuentaId") REFERENCES "accounts" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "budgets" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "periodo" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "budget_lines" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "presupuestoId" TEXT NOT NULL,
    "categoriaId" TEXT NOT NULL,
    "montoPresupuestado" REAL NOT NULL,
    CONSTRAINT "budget_lines_presupuestoId_fkey" FOREIGN KEY ("presupuestoId") REFERENCES "budgets" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "budget_lines_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "goals" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nombre" TEXT NOT NULL,
    "montoObjetivo" REAL NOT NULL,
    "montoInicial" REAL NOT NULL DEFAULT 0,
    "cuentaId" TEXT NOT NULL,
    "aportePlanMensual" REAL,
    "fechaInicio" DATETIME NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'ACTIVA',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "goals_cuentaId_fkey" FOREIGN KEY ("cuentaId") REFERENCES "accounts" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "debts" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "concepto" TEXT NOT NULL,
    "categoriaId" TEXT NOT NULL,
    "cuentaId" TEXT NOT NULL,
    "saldoInicial" REAL NOT NULL,
    "tasaAnual" REAL NOT NULL DEFAULT 0,
    "cuota" REAL NOT NULL,
    "cuotasTotales" INTEGER NOT NULL,
    "fechaInicio" DATETIME NOT NULL,
    "fechaFinEstimada" DATETIME NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'ACTIVA',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "debts_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "debts_cuentaId_fkey" FOREIGN KEY ("cuentaId") REFERENCES "accounts" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "budgets_periodo_key" ON "budgets"("periodo");

-- CreateIndex
CREATE UNIQUE INDEX "budget_lines_presupuestoId_categoriaId_key" ON "budget_lines"("presupuestoId", "categoriaId");
