import { NextResponse } from "next/server";
import { db } from "../../../db";
import { pedidos } from "../../../db/schema";
import { eq } from "drizzle-orm";

const estadosValidos = [
  "pendiente",
  "tostando",
  "enviado",
  "entregado",
] as const;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const estado = searchParams.get("estado");

    if (
      estado &&
      !estadosValidos.includes(estado as (typeof estadosValidos)[number])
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
        ? eq(pedidos.estado, estado as (typeof estadosValidos)[number])
        : undefined,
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