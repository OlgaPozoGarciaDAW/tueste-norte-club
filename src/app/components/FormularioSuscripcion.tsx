
"use client";

import { useActionState } from "react";
import { registrarCliente } from "../actions";

type Plan = {
  id: number;
  nombre: string;
};

export default function FormularioSuscripcion({
  planes,
}: {
  planes: Plan[];
}) {
  const [estado, formAction, pendiente] = useActionState(
    registrarCliente,
    { success: false, message: "" }
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="nombre" className="mb-2 block font-medium">
          Nombre completo
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          className="w-full rounded-lg border border-stone-300 p-3"
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-medium">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-stone-300 p-3"
          placeholder="tu@email.com"
        />
      </div>

      <div>
        <label htmlFor="planId" className="mb-2 block font-medium">
          Elige tu plan
        </label>
        <select
          id="planId"
          name="planId"
          required
          defaultValue=""
          className="w-full rounded-lg border border-stone-300 p-3"
        >
          <option value="" disabled>
            Selecciona un plan
          </option>

          {planes.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.nombre}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={pendiente}
        className="w-full rounded-lg bg-amber-900 px-5 py-3 font-semibold text-white hover:bg-amber-800 disabled:opacity-50"
      >
        {pendiente ? "Registrando..." : "Crear suscripción"}
      </button>

      {estado.message && (
        <p
          className={
            estado.success ? "text-green-700" : "text-red-600"
          }
        >
          {estado.message}
        </p>
      )}
    </form>
  );
}
