
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { eq } from "drizzle-orm";
import * as schema from "./schema";
import { planes, clientes, pedidos } from "./schema";

const sqlite = new Database("./data/local.db");
sqlite.pragma("foreign_keys = ON");

const db = drizzle(sqlite, { schema });

async function seed() {
  console.log("Introduciendo datos de ejemplo...");

  // Crear los planes si todavía no existen
  let planesExistentes = await db.select().from(planes);

  if (planesExistentes.length === 0) {
    await db.insert(planes).values([
      { nombre: "Plan Individual", precio: 14.9, gramos: 250 },
      { nombre: "Plan Doble", precio: 27.9, gramos: 500 },
      { nombre: "Plan Familiar", precio: 39.9, gramos: 1000 },
    ]);

    planesExistentes = await db.select().from(planes);
  }

  const planIndividual = planesExistentes.find(
    (plan) => plan.nombre === "Plan Individual"
  );
  const planDoble = planesExistentes.find(
    (plan) => plan.nombre === "Plan Doble"
  );

  if (!planIndividual || !planDoble) {
    throw new Error("No se han encontrado los planes necesarios.");
  }

  // Crear los clientes si todavía no existen
  const clientesEjemplo = [
    {
      nombre: "Marta García",
      email: "marta@email.com",
      planId: planDoble.id,
    },
    {
      nombre: "Carlos López",
      email: "carlos@email.com",
      planId: planIndividual.id,
    },
  ];

  for (const cliente of clientesEjemplo) {
    const existente = await db.query.clientes.findFirst({
      where: eq(clientes.email, cliente.email),
    });

    if (!existente) {
      await db.insert(clientes).values(cliente);
    }
  }

  // Crear los pedidos si todavía no existen
  const clientesCreados = await db.select().from(clientes);

  for (const cliente of clientesCreados.filter((c) =>
    clientesEjemplo.some((ejemplo) => ejemplo.email === c.email)
  )) {
    const pedidoExistente = await db.query.pedidos.findFirst({
      where: eq(pedidos.clienteId, cliente.id),
    });

    if (!pedidoExistente) {
      await db.insert(pedidos).values({
        clienteId: cliente.id,
        mes: "Noviembre 2026",
        estado: cliente.email === "marta@email.com"
          ? "pendiente"
          : "enviado",
      });
    }
  }

  console.log("Datos de ejemplo introducidos correctamente.");
}

seed()
  .catch((error) => {
    console.error("Error al introducir los datos:", error);
    process.exitCode = 1;
  })
  .finally(() => {
    sqlite.close();
  });
