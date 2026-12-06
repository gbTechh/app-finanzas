"use client";

import { Button } from "@/shared/ui/Button";

export default function ErrorTransacciones({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <p className="text-sm font-medium text-red-800">No se pudo guardar: {error.message}</p>
      <div>
        <Button type="button" variant="secondary" onClick={() => reset()}>
          Volver a intentar
        </Button>
      </div>
    </div>
  );
}
