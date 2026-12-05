"use client";

import { Button } from "@/shared/ui/Button";

export function RestaurarForm() {
  return (
    <form
      action="/api/restore"
      method="post"
      encType="multipart/form-data"
      onSubmit={(e) => {
        const ok = window.confirm(
          "Esto reemplazará TODOS los datos actuales de la app con los del archivo que subas. " +
            "No se puede deshacer. ¿Quieres continuar?",
        );
        if (!ok) e.preventDefault();
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <input
        type="file"
        name="archivo"
        accept=".db,application/octet-stream"
        required
        className="text-sm text-slate-600"
      />
      <Button type="submit" variant="danger">
        Restaurar
      </Button>
    </form>
  );
}
