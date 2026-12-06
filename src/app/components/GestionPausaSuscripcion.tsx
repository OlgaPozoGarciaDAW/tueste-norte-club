"use client";

import { useActionState, useState } from "react";
import {
  pausarSuscripcion,
  reactivarSuscripcion,
} from "../actions";

const estadoInicial = { success: false, message: "" };

export default function GestionPausaSuscripcion({
  estadoSuscripcion,
  pausaFinalizaAt,
}: {
  estadoSuscripcion: string | null;
  pausaFinalizaAt: string | null;
}) {
  const [duracionMeses, setDuracionMeses] = useState("1");
  const [resultadoPausa, accionPausa, pausaPendiente] = useActionState(
    pausarSuscripcion,
    estadoInicial,
  );
  const [resultadoReactivacion, accionReactivacion, reactivacionPendiente] =
    useActionState(reactivarSuscripcion, estadoInicial);

  if (!estadoSuscripcion) {
    return (
      <section className="space-y-3 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Suscripción</h2>
        <p>No tienes una suscripción asociada; no hay operaciones disponibles.</p>
      </section>
    );
  }

  if (estadoSuscripcion !== "activa" && estadoSuscripcion !== "pausada") {
    return (
      <section className="space-y-3 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Suscripción</h2>
        <p>El estado de la suscripción no es válido. Contacta con soporte.</p>
      </section>
    );
  }

  const fechaReactivacion = pausaFinalizaAt
    ? new Intl.DateTimeFormat("es-ES", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "UTC",
      }).format(new Date(pausaFinalizaAt))
    : null;

  return (
    <section className="space-y-4 rounded-lg border p-6">
      <h2 className="text-xl font-semibold">Suscripción</h2>
      <p>
        <strong>Estado:</strong>{" "}
        {estadoSuscripcion === "pausada" ? "En pausa" : "Activa"}
      </p>

      {estadoSuscripcion === "pausada" ? (
        <>
          {fechaReactivacion ? (
            <p>
              Fecha prevista de reactivación: {fechaReactivacion} UTC
            </p>
          ) : (
            <p>No hay una fecha de reactivación disponible.</p>
          )}
          <form action={accionReactivacion}>
            <button
              type="submit"
              disabled={reactivacionPendiente}
              className="rounded-lg bg-amber-900 px-5 py-3 font-semibold text-white hover:bg-amber-800 disabled:opacity-50"
            >
              {reactivacionPendiente ? "Reactivando..." : "Reactivar suscripción"}
            </button>
          </form>
          {resultadoReactivacion.message && !resultadoReactivacion.success && (
            <p
              aria-live="polite"
              className="text-red-600"
            >
              {resultadoReactivacion.message}
            </p>
          )}
        </>
      ) : (
        <>
          <form action={accionPausa} className="space-y-3">
            <div>
              <label
                htmlFor="duracionMeses"
                className="mb-2 block font-medium"
              >
                Duración de la pausa
              </label>
              <select
                id="duracionMeses"
                name="duracionMeses"
                value={duracionMeses}
                onChange={(event) => setDuracionMeses(event.target.value)}
                className="w-full rounded-lg border border-stone-300 p-3"
              >
                <option value="1">1 mes</option>
                <option value="2">2 meses</option>
                <option value="3">3 meses</option>
              </select>
            </div>
            <p aria-live="polite">
              Duración seleccionada: {duracionMeses}{" "}
              {duracionMeses === "1" ? "mes" : "meses"}.
            </p>
            <button
              type="submit"
              disabled={pausaPendiente}
              className="rounded-lg bg-amber-900 px-5 py-3 font-semibold text-white hover:bg-amber-800 disabled:opacity-50"
            >
              {pausaPendiente ? "Pausando..." : "Pausar suscripción"}
            </button>
          </form>
          {resultadoPausa.message && !resultadoPausa.success && (
            <p
              aria-live="polite"
              className="text-red-600"
            >
              {resultadoPausa.message}
            </p>
          )}
        </>
      )}
      <p className="text-sm text-stone-600">
        La pausa modifica el estado de la suscripción; no bloquea cobros ni
        modifica pedidos.
      </p>
    </section>
  );
}
