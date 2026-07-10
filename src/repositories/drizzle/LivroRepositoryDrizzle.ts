import { Livro } from "../../entities/Livro.js";
import { IRepository } from "../IRepository.js";
import db from "../../db/index.js"
import { eq } from "drizzle-orm";
import { livrosTable } from "../../db/schemas/livro.js";

export class LivroRepositoryDrizzle implements IRepository<Livro> {

    async create(entity: Livro): Promise<Livro> {
        await db.insert(livrosTable).values({
            id: entity.id,
            titulo: entity.titulo,
            autor: entity.autor,
            quantidadeDisponivel: entity.quantidadeDisponivel,
            ISBN: entity.ISBN
        })
        return entity
    }

    async update(entity: Livro): Promise<Livro> {
        await db.update(livrosTable).set({
            titulo: entity.titulo,
            autor: entity.autor,
            ISBN: entity.ISBN
        }).where(eq(livrosTable.id, entity.id))

        return entity
    }

    async findAll(): Promise<Livro[]> {
        const result = await db.select().from(livrosTable);

        return result.map(livro => new Livro(livro.id, livro.titulo, livro.autor, livro.ISBN, livro.quantidadeDisponivel || 0))
    }

    async findById(id: string): Promise<Livro | null> {
        const result = await db.select().from(livrosTable).where(eq(livrosTable.id, id));

        const livro = result[0]

        if(!livro) return null

        return new Livro(livro.id, livro.titulo, livro.autor, livro.ISBN, livro.quantidadeDisponivel || 0);
    }

    async remove(id: string): Promise<boolean | void> {
        await db.delete(livrosTable).where(eq(livrosTable.id, id));
    }

}