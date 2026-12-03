
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getDb } from "../../../db";
import { clientes, pedidos } from "../../../db/schema";
import { and, eq, desc } from "drizzle-orm";
import { getAuth } from "@/lib/auth";

const estadosValidos = [
  "pendiente",
  "tostando",
  "enviado",
  "entregado",
] as const;

export async function GET(request: Request) {
  try {
    const auth = await getAuth();
    const db = await getDb();

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    const cliente = await db.query.clientes.findFirst({
      where: eq(clientes.userId, session.user.id),
    });

    if (!cliente) {
      return NextResponse.json([]);
    }

    const { searchParams } = new URL(request.url);
    const estado = searchParams.get("estado");

    if (
      estado &&
      !estadosValidos.includes(
        estado as (typeof estadosValidos)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Estado no válido" },
        { status: 400 }
      );
    }

    const listaPedidos = await db.query.pedidos.findMany({
      with: {
        cliente: true,
      },
      where: estado
        ? and(
            eq(pedidos.clienteId, cliente.id),
            eq(pedidos.estado, estado as (typeof estadosValidos)[number])
          )
        : eq(pedidos.clienteId, cliente.id),
      orderBy: [desc(pedidos.id)],
    });

    return NextResponse.json(listaPedidos);
  } catch (error) {
    console.error("Error al obtener los pedidos:", error);

    return NextResponse.json(
      { error: "No se pudieron obtener los pedidos" },
      { status: 500 }
    );
  }
}
