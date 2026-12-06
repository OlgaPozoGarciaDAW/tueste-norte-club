import { calcularFechaFinPausa } from "./pausa-suscripcion";

export type ResultadoOperacionSuscripcion = {
  success: boolean;
  message: string;
};

export type SesionSuscripcion = {
  user: {
    id: string;
  };
} | null;

export type EstadoClienteSuscripcion = {
  estadoSuscripcion: string;
};

export interface RepositorioPausaSuscripcion {
  buscarPorUsuario(
    userId: string,
  ): Promise<EstadoClienteSuscripcion | null>;
  pausarSiActiva(
    userId: string,
    pausaIniciadaAt: Date,
    pausaFinalizaAt: Date,
  ): Promise<boolean>;
  reactivarSiPausada(userId: string): Promise<boolean>;
}

interface DependenciasPausaSuscripcion {
  obtenerSesion: () => Promise<SesionSuscripcion>;
  obtenerRepositorio: () => Promise<RepositorioPausaSuscripcion>;
  ahora?: () => Date;
}

const errorSesion = "Debes iniciar sesión para gestionar tu suscripción.";
const errorSinSuscripcion = "No tienes una suscripción asociada.";
const errorCambioSimultaneo =
  "La suscripción ha cambiado. Actualiza el perfil e inténtalo de nuevo.";

export function crearOperacionesPausaSuscripcion({
  obtenerSesion,
  obtenerRepositorio,
  ahora = () => new Date(),
}: DependenciasPausaSuscripcion) {
  return {
    async pausar(formData: FormData): Promise<ResultadoOperacionSuscripcion> {
      const sesion = await obtenerSesion();

      if (!sesion?.user.id) {
        return { success: false, message: errorSesion };
      }

      const duracion = formData.get("duracionMeses");
      if (duracion !== "1" && duracion !== "2" && duracion !== "3") {
        return {
          success: false,
          message: "La duración debe ser de 1, 2 o 3 meses.",
        };
      }

      const userId = sesion.user.id;
      const repositorio = await obtenerRepositorio();
      const cliente = await repositorio.buscarPorUsuario(userId);

      if (!cliente) {
        return { success: false, message: errorSinSuscripcion };
      }

      if (cliente.estadoSuscripcion !== "activa") {
        return {
          success: false,
          message: "Solo se puede pausar una suscripción activa.",
        };
      }

      const pausaIniciadaAt = ahora();
      const pausaFinalizaAt = calcularFechaFinPausa(
        pausaIniciadaAt,
        Number(duracion),
      );
      const actualizada = await repositorio.pausarSiActiva(
        userId,
        pausaIniciadaAt,
        pausaFinalizaAt,
      );

      if (!actualizada) {
        return { success: false, message: errorCambioSimultaneo };
      }

      return {
        success: true,
        message: "La suscripción se ha pausado correctamente.",
      };
    },

    async reactivar(): Promise<ResultadoOperacionSuscripcion> {
      const sesion = await obtenerSesion();

      if (!sesion?.user.id) {
        return { success: false, message: errorSesion };
      }

      const userId = sesion.user.id;
      const repositorio = await obtenerRepositorio();
      const cliente = await repositorio.buscarPorUsuario(userId);

      if (!cliente) {
        return { success: false, message: errorSinSuscripcion };
      }

      if (cliente.estadoSuscripcion !== "pausada") {
        return {
          success: false,
          message: "La suscripción no está pausada.",
        };
      }

      const actualizada = await repositorio.reactivarSiPausada(userId);

      if (!actualizada) {
        return { success: false, message: errorCambioSimultaneo };
      }

      return {
        success: true,
        message: "La suscripción vuelve a estar activa.",
      };
    },
  };
}
