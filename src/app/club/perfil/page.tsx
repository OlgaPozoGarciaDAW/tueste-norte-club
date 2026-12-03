
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import BotonCerrarSesion from "@/app/components/BotonCerrarSesion";

export default async function PerfilPage() {
  const auth = await getAuth();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Mi perfil
      </h1>

      <section className="space-y-3 rounded-lg border p-6">
        <p>
          <strong>Nombre:</strong> {session.user.name}
        </p>

        <p>
          <strong>Correo electrónico:</strong> {session.user.email}
        </p>

        <p className="text-green-700">
          Has iniciado sesión correctamente.
        </p>

        <BotonCerrarSesion />
      </section>
    </main>
  );
}
