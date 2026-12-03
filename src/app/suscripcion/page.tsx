import Link from "next/link";
import { getDb } from "../../db";
import { planes } from "../../db/schema";
import FormularioSuscripcion from "../components/FormularioSuscripcion";

export const dynamic = "force-dynamic";

export default async function SuscripcionPage() {
  const db = await getDb();
  const planesDisponibles = await db.select().from(planes);

  return (
    <main className="min-h-screen bg-[#faf8f5] px-5 py-10">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="mb-6 inline-block font-medium text-amber-900 hover:underline"
        >
          ← Volver al inicio
        </Link>

        <section className="rounded-2xl bg-white p-7 shadow-sm">
          <p className="mb-2 font-semibold uppercase tracking-widest text-amber-800">
            Club Tueste Norte
          </p>

          <h1 className="mb-3 text-3xl font-bold text-stone-900">
            Únete a nuestro club ☕
          </h1>

          <p className="mb-7 text-stone-600">
            Regístrate y elige el plan de café que mejor se adapte a ti.
          </p>

          {planesDisponibles.length > 0 ? (
            <FormularioSuscripcion planes={planesDisponibles} />
          ) : (
            <p className="text-stone-600">
              No hay planes disponibles en este momento.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}