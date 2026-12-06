import assert from "node:assert/strict";
import { test } from "node:test";
import {
  crearOperacionesPausaSuscripcion,
  type RepositorioPausaSuscripcion,
} from "../src/lib/pausa-suscripcion-operaciones";

const userIdAutenticado = "usuario-autenticado";
const fechaInicioFija = new Date("2024-01-31T12:15:30.000Z");

function crearFormulario(duracion: string, userId?: string): FormData {
  const formData = new FormData();
  formData.set("duracionMeses", duracion);
  if (userId) {
    formData.set("userId", userId);
  }
  return formData;
}

function crearFixture({
  estadoSuscripcion = "activa",
  userIdCliente = userIdAutenticado,
  sesionId = userIdAutenticado,
  sinCliente = false,
  pausaActualiza = true,
  reactivacionActualiza = true,
}: {
  estadoSuscripcion?: string;
  userIdCliente?: string;
  sesionId?: string | null;
  sinCliente?: boolean;
  pausaActualiza?: boolean;
  reactivacionActualiza?: boolean;
} = {}) {
  const cliente = sinCliente
    ? null
    : {
        userId: userIdCliente,
        estadoSuscripcion,
        pausaIniciadaAt: null as Date | null,
        pausaFinalizaAt: null as Date | null,
      };
  const userIdsConsultados: string[] = [];
  const userIdsActualizados: string[] = [];
  let obtenerRepositorioLlamadas = 0;

  const repositorio: RepositorioPausaSuscripcion = {
    async buscarPorUsuario(userId) {
      userIdsConsultados.push(userId);
      if (!cliente || cliente.userId !== userId) {
        return null;
      }
      return { estadoSuscripcion: cliente.estadoSuscripcion };
    },
    async pausarSiActiva(userId, pausaIniciadaAt, pausaFinalizaAt) {
      userIdsActualizados.push(userId);
      if (
        !pausaActualiza ||
        !cliente ||
        cliente.userId !== userId ||
        cliente.estadoSuscripcion !== "activa"
      ) {
        return false;
      }
      cliente.estadoSuscripcion = "pausada";
      cliente.pausaIniciadaAt = pausaIniciadaAt;
      cliente.pausaFinalizaAt = pausaFinalizaAt;
      return true;
    },
    async reactivarSiPausada(userId) {
      userIdsActualizados.push(userId);
      if (
        !reactivacionActualiza ||
        !cliente ||
        cliente.userId !== userId ||
        cliente.estadoSuscripcion !== "pausada"
      ) {
        return false;
      }
      cliente.estadoSuscripcion = "activa";
      cliente.pausaIniciadaAt = null;
      cliente.pausaFinalizaAt = null;
      return true;
    },
  };

  const operaciones = crearOperacionesPausaSuscripcion({
    async obtenerSesion() {
      return sesionId
        ? { user: { id: sesionId } }
        : null;
    },
    async obtenerRepositorio() {
      obtenerRepositorioLlamadas += 1;
      return repositorio;
    },
    ahora: () => new Date(fechaInicioFija),
  });

  return {
    cliente,
    operaciones,
    userIdsConsultados,
    userIdsActualizados,
    obtenerRepositorioLlamadas: () => obtenerRepositorioLlamadas,
  };
}

test("pausa al usuario de sesión y calcula fechas UTC", async () => {
  const fixture = crearFixture();
  const resultado = await fixture.operaciones.pausar(
    crearFormulario("1", "otro-usuario"),
  );

  assert.deepEqual(resultado, {
    success: true,
    message: "La suscripción se ha pausado correctamente.",
  });
  assert.equal(fixture.cliente?.estadoSuscripcion, "pausada");
  assert.equal(
    fixture.cliente?.pausaIniciadaAt?.toISOString(),
    "2024-01-31T12:15:30.000Z",
  );
  assert.equal(
    fixture.cliente?.pausaFinalizaAt?.toISOString(),
    "2024-02-29T12:15:30.000Z",
  );
  assert.deepEqual(fixture.userIdsConsultados, [userIdAutenticado]);
  assert.deepEqual(fixture.userIdsActualizados, [userIdAutenticado]);
});

test("acepta pausas de dos y tres meses", async () => {
  for (const duracion of ["2", "3"]) {
    const fixture = crearFixture();
    const resultado = await fixture.operaciones.pausar(
      crearFormulario(duracion),
    );

    assert.equal(resultado.success, true);
    assert.equal(
      fixture.cliente?.pausaFinalizaAt?.toISOString(),
      duracion === "2"
        ? "2024-03-31T12:15:30.000Z"
        : "2024-04-30T12:15:30.000Z",
    );
  }
});

test("rechaza la pausa si no hay sesión y no accede al repositorio", async () => {
  const fixture = crearFixture({ sesionId: null });
  const resultado = await fixture.operaciones.pausar(crearFormulario("1"));

  assert.equal(resultado.success, false);
  assert.equal(fixture.obtenerRepositorioLlamadas(), 0);
});

test("rechaza pausar si el usuario no tiene cliente", async () => {
  const fixture = crearFixture({ sinCliente: true });
  const resultado = await fixture.operaciones.pausar(crearFormulario("1"));

  assert.equal(resultado.success, false);
  assert.deepEqual(fixture.userIdsActualizados, []);
});

test("rechaza duraciones que no sean 1, 2 o 3", async () => {
  for (const duracion of ["", "0", "4", "1.5", "-1", "01", "abc"]) {
    const fixture = crearFixture();
    const resultado = await fixture.operaciones.pausar(
      crearFormulario(duracion),
    );

    assert.equal(resultado.success, false, `duración rechazada: ${duracion}`);
    assert.equal(fixture.obtenerRepositorioLlamadas(), 0);
    assert.deepEqual(fixture.userIdsActualizados, []);
  }
});

test("rechaza una segunda pausa de una suscripción ya pausada", async () => {
  const fixture = crearFixture({ estadoSuscripcion: "pausada" });
  const resultado = await fixture.operaciones.pausar(crearFormulario("2"));

  assert.equal(resultado.success, false);
  assert.deepEqual(fixture.userIdsActualizados, []);
});

test("reactiva una suscripción pausada y limpia sus fechas", async () => {
  const fixture = crearFixture({ estadoSuscripcion: "pausada" });
  if (fixture.cliente) {
    fixture.cliente.pausaIniciadaAt = new Date("2024-01-01T00:00:00.000Z");
    fixture.cliente.pausaFinalizaAt = new Date("2024-02-01T00:00:00.000Z");
  }

  const resultado = await fixture.operaciones.reactivar();

  assert.deepEqual(resultado, {
    success: true,
    message: "La suscripción vuelve a estar activa.",
  });
  assert.equal(fixture.cliente?.estadoSuscripcion, "activa");
  assert.equal(fixture.cliente?.pausaIniciadaAt, null);
  assert.equal(fixture.cliente?.pausaFinalizaAt, null);
  assert.deepEqual(fixture.userIdsConsultados, [userIdAutenticado]);
  assert.deepEqual(fixture.userIdsActualizados, [userIdAutenticado]);
});

test("rechaza reactivar si no hay sesión o cliente", async () => {
  const sinSesion = crearFixture({ sesionId: null });
  const sinCliente = crearFixture({ sinCliente: true });

  assert.equal((await sinSesion.operaciones.reactivar()).success, false);
  assert.equal(sinSesion.obtenerRepositorioLlamadas(), 0);
  assert.equal((await sinCliente.operaciones.reactivar()).success, false);
  assert.deepEqual(sinCliente.userIdsActualizados, []);
});

test("rechaza reactivar una suscripción activa", async () => {
  const fixture = crearFixture({ estadoSuscripcion: "activa" });
  const resultado = await fixture.operaciones.reactivar();

  assert.equal(resultado.success, false);
  assert.deepEqual(fixture.userIdsActualizados, []);
});

test("rechaza cambios que pierden la condición de estado antes de actualizar", async () => {
  const pausa = crearFixture({ pausaActualiza: false });
  const reactivacion = crearFixture({
    estadoSuscripcion: "pausada",
    reactivacionActualiza: false,
  });

  assert.equal(
    (await pausa.operaciones.pausar(crearFormulario("1"))).success,
    false,
  );
  assert.equal((await reactivacion.operaciones.reactivar()).success, false);
});
