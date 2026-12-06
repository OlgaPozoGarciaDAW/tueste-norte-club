
"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { getDb } from "../db";
import { clientes, planes } from "../db/schema";
import { getAuth } from "@/lib/auth";
import {
  crearOperacionesPausaSuscripcion,
  type RepositorioPausaSuscripcion,
  type ResultadoOperacionSuscripcion,
} from "@/lib/pausa-suscripcion-operaciones";

type EstadoAccion = {
  success: boolean;
  message: string;
};

async function crearOperacionesPausa() {
  return crearOperacionesPausaSuscripcion({
    obtenerSesion: async () => {
      const auth = await getAuth();
      return auth.api.getSession({
        headers: await headers(),
      });
    },
    obtenerRepositorio: async () => {
      const db = await getDb();

      const repositorio: RepositorioPausaSuscripcion = {
        async buscarPorUsuario(userId) {
          const cliente = await db.query.clientes.findFirst({
            columns: { estadoSuscripcion: true },
            where: eq(clientes.userId, userId),
          });

          return cliente ?? null;
        },
        async pausarSiActiva(userId, pausaIniciadaAt, pausaFinalizaAt) {
          const actualizadas = await db
            .update(clientes)
            .set({
              estadoSuscripcion: "pausada",
              pausaIniciadaAt,
              pausaFinalizaAt,
            })
            .where(
              and(
                eq(clientes.userId, userId),
                eq(clientes.estadoSuscripcion, "activa"),
              ),
            )
            .returning({ id: clientes.id });

          return actualizadas.length > 0;
        },
        async reactivarSiPausada(userId) {
          const actualizadas = await db
            .update(clientes)
            .set({
              estadoSuscripcion: "activa",
              pausaIniciadaAt: null,
              pausaFinalizaAt: null,
            })
            .where(
              and(
                eq(clientes.userId, userId),
                eq(clientes.estadoSuscripcion, "pausada"),
              ),
            )
            .returning({ id: clientes.id });

          return actualizadas.length > 0;
        },
      };

      return repositorio;
    },
  });
}

function revalidarPerfilSiCorrecto(
  resultado: ResultadoOperacionSuscripcion,
): ResultadoOperacionSuscripcion {
  if (resultado.success) {
    revalidatePath("/club/perfil");
  }

  return resultado;
}

export async function registrarCliente(
  _estado: EstadoAccion,
  formData: FormData
) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const planId = Number(formData.get("planId"));

  if (!nombre || !email || !Number.isInteger(planId) || planId <= 0) {
    return {
      success: false,
      message: "Completa todos los campos.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Introduce un correo electrónico válido.",
    };
  }

  try {
    const auth = await getAuth();

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Debes iniciar sesión para suscribirte.",
      };
    }

    if (email !== session.user.email.toLowerCase()) {
      return {
        success: false,
        message: "Utiliza el correo electrónico de tu cuenta.",
      };
    }

    const db = await getDb();

    const plan = await db.query.planes.findFirst({
      where: eq(planes.id, planId),
    });

    if (!plan) {
      return {
        success: false,
        message: "El plan seleccionado no existe.",
      };
    }

    await db.insert(clientes).values({
      nombre,
      email: session.user.email.toLowerCase(),
      planId,
      userId: session.user.id,
    });

    revalidatePath("/suscripcion");
    revalidatePath("/pedidos");
    revalidatePath("/");

    return {
      success: true,
      message: "¡Suscripción registrada correctamente!",
    };
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes("unique")
    ) {
      return {
        success: false,
        message: "Este correo electrónico ya está registrado.",
      };
    }

    console.error("Error al registrar el cliente:", error);

    return {
      success: false,
      message: "No se ha podido registrar la suscripción.",
    };
  }
}

export async function pausarSuscripcion(
  _estado: EstadoAccion,
  formData: FormData,
): Promise<ResultadoOperacionSuscripcion> {
  const operaciones = await crearOperacionesPausa();
  const resultado = await operaciones.pausar(formData);

  return revalidarPerfilSiCorrecto(resultado);
}

export async function reactivarSuscripcion(
  _estado: EstadoAccion,
  _formData: FormData,
): Promise<ResultadoOperacionSuscripcion> {
  void _estado;
  void _formData;
  const operaciones = await crearOperacionesPausa();
  const resultado = await operaciones.reactivar();

  return revalidarPerfilSiCorrecto(resultado);
}
