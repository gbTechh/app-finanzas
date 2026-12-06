"use client";

import { useState } from "react";
import { Account, Category, Debt, Goal } from "@/core";
import { TIPOS_TRANSACCION, ESTADOS_REGISTRO } from "@/core";
import { Button } from "@/shared/ui/Button";
import { FieldWrap, Input, Select, Textarea } from "@/shared/ui/Field";
import { aInputDate } from "@/shared/format";

export interface TransaccionFormValores {
  id?: string;
  concepto?: string;
  descripcion?: string | null;
  categoriaId?: string;
  tipo?: string;
  monto?: number;
  cuentaId?: string;
  cuentaDestinoId?: string | null;
  estado?: string;
  fecha?: Date;
  deudaId?: string | null;
  metaId?: string | null;
}

export function TransaccionForm({
  action,
  categorias,
  cuentas,
  deudas,
  metas,
  valores,
  textoBoton = "Guardar",
}: {
  action: (formData: FormData) => void;
  categorias: Category[];
  cuentas: Account[];
  deudas: Debt[];
  metas: Goal[];
  valores?: TransaccionFormValores;
  textoBoton?: string;
}) {
  const esEdicion = !!valores?.id;
  const [tipo, setTipo] = useState(valores?.tipo ?? "GASTO_VARIABLE");
  const [cuentaId, setCuentaId] = useState(valores?.cuentaId ?? cuentas[0]?.id ?? "");
  const [cuentaDestinoId, setCuentaDestinoId] = useState(valores?.cuentaDestinoId ?? "");
  const [fondeoDesdeCuentaId, setFondeoDesdeCuentaId] = useState("");

  const esTransferencia = tipo === "TRANSFERENCIA";
  const nombreDe = (id: string) => cuentas.find((c) => c.id === id)?.nombre ?? "(selecciona una cuenta)";

  let resumen: string;
  if (esTransferencia) {
    resumen = cuentaDestinoId
      ? `Se transferirá de "${nombreDe(cuentaId)}" hacia "${nombreDe(cuentaDestinoId)}".`
      : `Falta elegir la cuenta destino: el dinero saldría de "${nombreDe(cuentaId)}".`;
  } else if (fondeoDesdeCuentaId) {
    resumen = `Primero se transferirá de "${nombreDe(fondeoDesdeCuentaId)}" hacia "${nombreDe(
      cuentaId,
    )}", y ahí quedará registrada la transacción.`;
  } else {
    resumen = `Se registrará directamente en "${nombreDe(cuentaId)}" (sin transferencia previa).`;
  }

  return (
    <form action={action} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {valores?.id ? <input type="hidden" name="id" value={valores.id} /> : null}

      <FieldWrap label="Concepto">
        <Input name="concepto" defaultValue={valores?.concepto} required />
      </FieldWrap>

      <FieldWrap label="Tipo">
        <Select name="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {TIPOS_TRANSACCION.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap label="Estado">
        <Select name="estado" defaultValue={valores?.estado ?? "EJECUTADO"}>
          {ESTADOS_REGISTRO.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap label="Categoría">
        <Select name="categoriaId" defaultValue={valores?.categoriaId} required>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap label={esTransferencia ? "Cuenta origen (de donde sale)" : "Cuenta (donde se registra)"}>
        <Select name="cuentaId" value={cuentaId} onChange={(e) => setCuentaId(e.target.value)} required>
          {cuentas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap label="Monto">
        <Input name="monto" type="number" step="0.01" defaultValue={valores?.monto} required />
      </FieldWrap>

      <FieldWrap label="Fecha">
        <Input
          name="fecha"
          type="date"
          defaultValue={valores?.fecha ? aInputDate(valores.fecha) : undefined}
          required
        />
      </FieldWrap>

      {esTransferencia ? (
        <FieldWrap label="Cuenta destino (a donde entra)">
          <Select
            name="cuentaDestinoId"
            value={cuentaDestinoId}
            onChange={(e) => setCuentaDestinoId(e.target.value)}
            required
          >
            <option value="">— Elige la cuenta destino —</option>
            {cuentas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </Select>
        </FieldWrap>
      ) : (
        <FieldWrap
          label={
            esEdicion
              ? "Generar transferencia de fondeo desde (opcional)"
              : "Transferir fondos automáticamente desde (opcional)"
          }
        >
          <Select
            name="fondeoDesdeCuentaId"
            value={fondeoDesdeCuentaId}
            onChange={(e) => setFondeoDesdeCuentaId(e.target.value)}
          >
            <option value="">
              {esEdicion ? "— No generar ninguna —" : "— No, ya está en la cuenta de arriba —"}
            </option>
            {cuentas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </Select>
        </FieldWrap>
      )}

      <div className="col-span-2 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600 sm:col-span-3">
        🔀 {resumen}
      </div>

      <FieldWrap label="Deuda relacionada (pago)">
        <Select name="deudaId" defaultValue={valores?.deudaId ?? ""}>
          <option value="">— Ninguna —</option>
          {deudas.map((d) => (
            <option key={d.id} value={d.id}>
              {d.concepto}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap label="Meta relacionada (aporte)">
        <Select name="metaId" defaultValue={valores?.metaId ?? ""}>
          <option value="">— Ninguna —</option>
          {metas.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nombre}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <div className="col-span-2 sm:col-span-3">
        <FieldWrap label="Descripción (opcional)">
          <Textarea name="descripcion" defaultValue={valores?.descripcion ?? ""} />
        </FieldWrap>
      </div>

      <div className="col-span-2 sm:col-span-3">
        <Button type="submit">{textoBoton}</Button>
      </div>
    </form>
  );
}
