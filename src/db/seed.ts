import { db } from "./index";
import { planes, clientes, pedidos } from "./schema";

async function seed() {
  console.log("Introduciendo datos de ejemplo...");

  // Crear los planes
  const planesCreados = await db
    .insert(planes)
    .values([
      { nombre: "Plan Individual", precio: 14.9, gramos: 250 },
      { nombre: "Plan Doble", precio: 27.9, gramos: 500 },
      { nombre: "Plan Familiar", precio: 39.9, gramos: 1000 },
    ])
    .returning();

  // Crear clientes
  const clientesCreados = await db
    .insert(clientes)
    .values([
      {
        nombre: "Marta García",
        email: "marta@email.com",
        planId: planesCreados[1].id,
      },
      {
        nombre: "Carlos López",
        email: "carlos@email.com",
        planId: planesCreados[0].id,
      },
    ])
    .returning();

  // Crear pedidos
  await db.insert(pedidos).values([
    {
      clienteId: clientesCreados[0].id,
      mes: "Noviembre 2026",
      estado: "pendiente",
    },
    {
      clienteId: clientesCreados[1].id,
      mes: "Noviembre 2026",
      estado: "enviado",
    },
  ]);

  console.log("Datos de ejemplo introducidos correctamente.");
}

seed().catch((error) => {
  console.error("Error al introducir los datos:", error);
  process.exit(1);
});