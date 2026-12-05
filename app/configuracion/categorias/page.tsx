import { container } from "@/infrastructure/container";
import { listarCategorias } from "@/features/categorias/useCases";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Field";
import { Card, CardTitle } from "@/shared/ui/Card";
import { Table, td, th } from "@/shared/ui/Table";
import { alternarCategoriaAction, crearCategoriaAction, renombrarCategoriaAction } from "./actions";

export default async function CategoriasPage() {
  const categorias = await listarCategorias(container.categorias, true);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900">Categorías</h1>

      <Card className="max-w-sm">
        <CardTitle>Nueva categoría</CardTitle>
        <form action={crearCategoriaAction} className="flex gap-2">
          <Input name="nombre" placeholder="Ej. Alquiler" required />
          <Button type="submit">Agregar</Button>
        </form>
      </Card>

      <Card>
        <CardTitle>Todas las categorías</CardTitle>
        <Table>
          <thead>
            <tr>
              <th className={th}>Nombre</th>
              <th className={th}>Estado</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((categoria) => (
              <tr key={categoria.id}>
                <td className={td}>
                  <form action={renombrarCategoriaAction} className="flex gap-2">
                    <input type="hidden" name="id" value={categoria.id} />
                    <Input name="nombre" defaultValue={categoria.nombre} />
                    <Button type="submit" variant="secondary">
                      Guardar
                    </Button>
                  </form>
                </td>
                <td className={td}>{categoria.activo ? "Activa" : "Inactiva"}</td>
                <td className={td}>
                  <form action={alternarCategoriaAction.bind(null, categoria.id, !categoria.activo)}>
                    <Button type="submit" variant="ghost">
                      {categoria.activo ? "Desactivar" : "Activar"}
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
