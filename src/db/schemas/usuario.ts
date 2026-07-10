import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const usuariosTable = pgTable("usuarios", {
    id: uuid().primaryKey(),
    nome: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull()

})