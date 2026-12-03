
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { eq, desc } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "../../db";
import { clientes, pedidos } from "../../db/schema";

export default async function PedidosPage() {
  const auth = await getAuth();
  const db = await getDb();

  // Comprobar la sesión del usuario
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  // Buscar únicamente el cliente asociado a la cuenta
  const cliente = await db.query.clientes.findFirst({
    where: eq(clientes.userId, session.user.id),
  });

  // Consultar únicamente los pedidos de ese cliente
  const listaPedidos = cliente
    ? await db.query.pedidos.findMany({
        where: eq(pedidos.clienteId, cliente.id),
        with: {
          cliente: true,
        },
        orderBy: [desc(pedidos.id)],
      })
    : [];

  return (
    <main className="min-h-screen bg-[#faf8f5] px-5 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-stone-900">
          Mis pedidos ☕
        </h1>

        <p className="mb-8 text-stone-600">
          Consulta tus pedidos del club.
        </p>

        {listaPedidos.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-stone-600 shadow-sm">
            Todavía no tienes pedidos registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {listaPedidos.map((pedido) => (
              <article
                key={pedido.id}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-semibold text-stone-900">
                  Pedido #{pedido.id}
                </h2>

                <p className="mt-2 text-stone-700">
                  Cliente: {pedido.cliente.nombre}
                </p>

                <p className="text-stone-700">
                  Email: {pedido.cliente.email}
                </p>

                <p className="text-stone-700">
                  Mes: {pedido.mes}
                </p>

                <p className="text-stone-700">
                  Estado: {pedido.estado}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
