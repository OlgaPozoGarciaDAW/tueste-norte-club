
"use server";

import { revalidatePath } from "next/cache";
import { db } from "../db";
import { clientes } from "../db/schema";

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
    await db.insert(clientes).values({
      nombre,
      email,
      planId,
    });

    revalidatePath("/suscripcion");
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

    return {
      success: false,
      message: "No se ha podido registrar la suscripción.",
    };
  }
}
