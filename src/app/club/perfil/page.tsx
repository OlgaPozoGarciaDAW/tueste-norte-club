
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { clientes } from "../../../db/schema";
import { getAuth } from "@/lib/auth";
import BotonCerrarSesion from "@/app/components/BotonCerrarSesion";
import GestionPausaSuscripcion from "@/app/components/GestionPausaSuscripcion";

export default async function PerfilPage() {
  const auth = await getAuth();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const cliente = await db.query.clientes.findFirst({
    columns: {
      estadoSuscripcion: true,
      pausaFinalizaAt: true,
    },
    where: eq(clientes.userId, session.user.id),
  });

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

      <div className="mt-6">
        <GestionPausaSuscripcion
          estadoSuscripcion={cliente?.estadoSuscripcion ?? null}
          pausaFinalizaAt={cliente?.pausaFinalizaAt?.toISOString() ?? null}
        />
      </div>
    </main>
  );
}
