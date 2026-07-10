import { pgTable, uuid, varchar, integer } from "drizzle-orm/pg-core";

export const livrosTable = pgTable("livros", {
    id: uuid().primaryKey(),
    titulo: varchar({length: 255}).notNull(),
    autor: varchar({length: 255}).notNull(),
    ISBN: varchar({length: 255}).notNull().unique(),
    quantidadeDisponivel: integer().default(0)
})