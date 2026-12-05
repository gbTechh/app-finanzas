import { prisma } from "./db";

const CATEGORIAS = [
  "Alquiler",
  "Luz",
  "Agua",
  "Gas",
  "Internet",
  "Salidas",
  "Transporte",
  "Salud",
  "Sueldo",
];

async function main() {
  for (const nombre of CATEGORIAS) {
    await prisma.category.upsert({
      where: { id: nombre },
      update: {},
      create: { id: nombre, nombre },
    });
  }

  await prisma.account.upsert({
    where: { id: "cuenta-principal" },
    update: {},
    create: { id: "cuenta-principal", nombre: "Cuenta principal", saldoInicial: 0 },
  });

  console.log("Seed completado: categorías y cuenta principal creadas.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
