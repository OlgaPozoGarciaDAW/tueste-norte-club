
"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function BotonCerrarSesion() {
  const router = useRouter();

  async function cerrarSesion() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={cerrarSesion}
      className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
    >
      Cerrar sesión
    </button>
  );
}
