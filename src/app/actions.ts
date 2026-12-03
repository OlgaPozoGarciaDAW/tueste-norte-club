
"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { clientes, planes } from "../db/schema";
import { getAuth } from "@/lib/auth";

export async function registrarCliente(
  _estado: { success: boolean; message: string },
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
