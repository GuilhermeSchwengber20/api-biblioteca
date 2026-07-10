import { pgTable, uuid, varchar, integer } from "drizzle-orm/pg-core";

export const usuariosTable = pgTable("usuarios", {
    id: uuid().primaryKey(),
    nome: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull(),
    limiteEmprestimo: integer().default(5),
    quantidadeEmprestimo: integer().default(0)

})