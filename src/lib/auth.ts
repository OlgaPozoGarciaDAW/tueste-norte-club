
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { clientes } from "../db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),

  emailAndPassword: {
    enabled: true,
  },

  appName: "Tueste Norte",

  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          await db
            .update(clientes)
            .set({ userId: user.id })
            .where(eq(clientes.email, user.email));
        },
      },
    },
  },
});

export default auth;
