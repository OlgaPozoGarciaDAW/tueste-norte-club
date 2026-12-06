export function calcularFechaFinPausa(
  fechaInicio: Date,
  duracionMeses: number,
): Date {
  if (![1, 2, 3].includes(duracionMeses)) {
    throw new RangeError("La duración de la pausa debe ser de 1, 2 o 3 meses.");
  }

  if (!(fechaInicio instanceof Date) || Number.isNaN(fechaInicio.getTime())) {
    throw new RangeError("La fecha de inicio debe ser válida.");
  }

  const fechaFin = new Date(fechaInicio.getTime());
  const diaOriginal = fechaFin.getUTCDate();

  fechaFin.setUTCDate(1);
  fechaFin.setUTCMonth(fechaFin.getUTCMonth() + duracionMeses);

  if (Number.isNaN(fechaFin.getTime())) {
    throw new RangeError("La fecha de finalización queda fuera del rango válido.");
  }

  const ultimoDiaDelMes = new Date(0);
  ultimoDiaDelMes.setUTCFullYear(
    fechaFin.getUTCFullYear(),
    fechaFin.getUTCMonth() + 1,
    0,
  );

  if (Number.isNaN(ultimoDiaDelMes.getTime())) {
    throw new RangeError("La fecha de finalización queda fuera del rango válido.");
  }

  fechaFin.setUTCDate(
    Math.min(diaOriginal, ultimoDiaDelMes.getUTCDate()),
  );

  return fechaFin;
}
