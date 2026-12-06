import assert from "node:assert/strict";
import { test } from "node:test";
import { calcularFechaFinPausa } from "../src/lib/pausa-suscripcion";

test("suma un mes natural", () => {
  const fechaFin = calcularFechaFinPausa(
    new Date("2025-03-15T10:20:30.400Z"),
    1,
  );

  assert.equal(fechaFin.toISOString(), "2025-04-15T10:20:30.400Z");
});

test("suma dos y tres meses naturales", () => {
  const fechaInicio = new Date("2025-03-15T10:20:30.400Z");

  assert.equal(
    calcularFechaFinPausa(fechaInicio, 2).toISOString(),
    "2025-05-15T10:20:30.400Z",
  );
  assert.equal(
    calcularFechaFinPausa(fechaInicio, 3).toISOString(),
    "2025-06-15T10:20:30.400Z",
  );
});

test("limita el 31 de enero al último día de febrero no bisiesto", () => {
  const fechaFin = calcularFechaFinPausa(
    new Date("2023-01-31T08:00:00.000Z"),
    1,
  );

  assert.equal(fechaFin.toISOString(), "2023-02-28T08:00:00.000Z");
});

test("limita el 31 de enero al 29 de febrero en año bisiesto", () => {
  const fechaFin = calcularFechaFinPausa(
    new Date("2024-01-31T08:00:00.000Z"),
    1,
  );

  assert.equal(fechaFin.toISOString(), "2024-02-29T08:00:00.000Z");
});

test("cruza el cambio de año al sumar meses", () => {
  const fechaFin = calcularFechaFinPausa(
    new Date("2024-11-30T12:00:00.000Z"),
    3,
  );

  assert.equal(fechaFin.toISOString(), "2025-02-28T12:00:00.000Z");
});

test("usa los componentes UTC y conserva la hora de la fecha de inicio", () => {
  const fechaInicio = new Date("2025-01-31T23:30:45.123-05:00");
  const fechaFin = calcularFechaFinPausa(fechaInicio, 1);

  assert.equal(fechaInicio.toISOString(), "2025-02-01T04:30:45.123Z");
  assert.equal(fechaFin.toISOString(), "2025-03-01T04:30:45.123Z");
});

test("rechaza duraciones distintas de 1, 2 o 3 meses", () => {
  const fechaInicio = new Date("2025-01-15T00:00:00.000Z");

  for (const duracion of [0, 4, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(
      () => calcularFechaFinPausa(fechaInicio, duracion),
      RangeError,
      `duración rechazada: ${duracion}`,
    );
  }
});

test("rechaza fechas de inicio inválidas", () => {
  assert.throws(
    () => calcularFechaFinPausa(new Date(Number.NaN), 1),
    RangeError,
  );
});
