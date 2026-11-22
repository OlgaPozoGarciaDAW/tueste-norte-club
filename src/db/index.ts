
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database("./data/local.db");

// Activamos las claves foráneas de SQLite.
sqlite.pragma("foreign_keys = ON");

// Creamos la conexión con Drizzle.
export const db = drizzle(sqlite, { schema });
