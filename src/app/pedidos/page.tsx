import { db } from "../../db";
import { pedidos } from "../../db/schema";
import { desc } from "drizzle-orm";

export default async function PedidosPage() {
  const listaPedidos = await db.query.pedidos.findMany({
    with: {
      cliente: true,
    },
    orderBy: [desc(pedidos.id)],
  });

  return (
    <main className="min-h-screen bg-[#faf8f5] px-5 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold text-stone-900">
          Pedidos del club ☕
        </h1>

        <p className="mb-8 text-stone-600">
          Consulta los pedidos registrados en nuestra base de datos.
        </p>

        {listaPedidos.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-stone-600 shadow-sm">
            Todavía no hay pedidos registrados.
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