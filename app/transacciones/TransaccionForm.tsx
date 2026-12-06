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
  return (
    <form action={action} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {valores?.id ? <input type="hidden" name="id" value={valores.id} /> : null}

      <FieldWrap label="Concepto">
        <Input name="concepto" defaultValue={valores?.concepto} required />
      </FieldWrap>

      <FieldWrap label="Tipo">
        <Select name="tipo" defaultValue={valores?.tipo ?? "GASTO_VARIABLE"}>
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

      <FieldWrap label="Cuenta">
        <Select name="cuentaId" defaultValue={valores?.cuentaId} required>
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

      <FieldWrap label="Cuenta destino (solo transferencias)">
        <Select name="cuentaDestinoId" defaultValue={valores?.cuentaDestinoId ?? ""}>
          <option value="">— Ninguna —</option>
          {cuentas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Select>
      </FieldWrap>

      <FieldWrap
        label={
          valores?.id
            ? "Generar transferencia de fondeo desde (opcional)"
            : "Transferir fondos automáticamente desde (opcional)"
        }
      >
        <Select name="fondeoDesdeCuentaId" defaultValue="">
          <option value="">
            {valores?.id ? "— No generar ninguna —" : "— No, ya está en la cuenta de arriba —"}
          </option>
          {cuentas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Select>
        <p className="mt-1 text-[11px] text-slate-400">
          No aplica si el tipo es Transferencia (ahí ya usas "Cuenta destino").
        </p>
      </FieldWrap>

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
