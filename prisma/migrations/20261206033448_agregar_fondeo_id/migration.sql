-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_transactions" (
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
    "fondeoId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "transactions_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "transactions_cuentaId_fkey" FOREIGN KEY ("cuentaId") REFERENCES "accounts" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "transactions_cuentaDestinoId_fkey" FOREIGN KEY ("cuentaDestinoId") REFERENCES "accounts" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_deudaId_fkey" FOREIGN KEY ("deudaId") REFERENCES "debts" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_metaId_fkey" FOREIGN KEY ("metaId") REFERENCES "goals" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "recurring_templates" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "transactions_fondeoId_fkey" FOREIGN KEY ("fondeoId") REFERENCES "transactions" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_transactions" ("categoriaId", "concepto", "createdAt", "cuentaDestinoId", "cuentaId", "descripcion", "deudaId", "estado", "fecha", "id", "metaId", "monto", "templateId", "tipo", "updatedAt") SELECT "categoriaId", "concepto", "createdAt", "cuentaDestinoId", "cuentaId", "descripcion", "deudaId", "estado", "fecha", "id", "metaId", "monto", "templateId", "tipo", "updatedAt" FROM "transactions";
DROP TABLE "transactions";
ALTER TABLE "new_transactions" RENAME TO "transactions";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
