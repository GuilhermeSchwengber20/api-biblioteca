import { pgTable, varchar, date, uuid, timestamp } from "drizzle-orm/pg-core";
import { usuariosTable } from "./usuario.js";
import { livrosTable } from "./livro.js";


export const emprestimosTable = pgTable("emprestimos", {
    id: uuid().primaryKey(),
    usuarioId: uuid().notNull().references(() => usuariosTable.id),
    livroId: uuid().notNull().references(() => livrosTable.id),
    dataEmprestimo: timestamp().notNull(),
    dataDevolucao: timestamp(),
    status: varchar({ length: 20 }).notNull()
})