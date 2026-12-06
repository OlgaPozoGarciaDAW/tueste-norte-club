
import {
  sqliteTable,
  integer,
  text,
  real,
} from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { user } from "./auth-schema";

// Tabla de planes disponibles
export const planes = sqliteTable("planes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nombre: text("nombre").notNull(),
  precio: real("precio").notNull(),
  gramos: integer("gramos").notNull(),
});

// Tabla de clientes del club
export const clientes = sqliteTable("clientes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nombre: text("nombre").notNull(),
  email: text("email").notNull().unique(),
  planId: integer("plan_id")
    .notNull()
    .references(() => planes.id),
  userId: text("user_id")
    .unique()
    .references(() => user.id),
  estadoSuscripcion: text("estado_suscripcion")
    .notNull()
    .default("activa"),
  pausaIniciadaAt: integer("pausa_iniciada_at", {
    mode: "timestamp_ms",
  }),
  pausaFinalizaAt: integer("pausa_finaliza_at", {
    mode: "timestamp_ms",
  }),
});

// Tabla de pedidos mensuales
export const pedidos = sqliteTable("pedidos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clienteId: integer("cliente_id")
    .notNull()
    .references(() => clientes.id),
  mes: text("mes").notNull(),
  estado: text("estado", {
    enum: ["pendiente", "tostando", "enviado", "entregado"],
  }).notNull(),
});

// Relaciones entre las tablas
export const planesRelations = relations(planes, ({ many }) => ({
  clientes: many(clientes),
}));

export const clientesRelations = relations(clientes, ({ one, many }) => ({
  plan: one(planes, {
    fields: [clientes.planId],
    references: [planes.id],
  }),
  pedidos: many(pedidos),
  user: one(user, {
    fields: [clientes.userId],
    references: [user.id],
  }),
}));

export const pedidosRelations = relations(pedidos, ({ one }) => ({
  cliente: one(clientes, {
    fields: [pedidos.clienteId],
    references: [clientes.id],
  }),
}));

export * from "./auth-schema";
