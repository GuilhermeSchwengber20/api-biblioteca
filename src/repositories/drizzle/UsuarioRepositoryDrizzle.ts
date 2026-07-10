import { Usuario } from "../../entities/Usuario.js";
import { IUsuarioRepository } from "../IUsuarioRepository.js";
import db from "../../db/index.js"
import { usuariosTable } from "../../db/schemas/usuario.js"
import { eq } from "drizzle-orm";

export class UsuarioRepositoryDrizzle implements IUsuarioRepository {

    async create(entity: Usuario): Promise<Usuario> {
        await db.insert(usuariosTable).values({
            nome: entity.nome,
            email: entity.email,
            id: entity.id
        })

        return entity;
    }

    async update(entity: Usuario): Promise<Usuario> {
        await db
        .update(usuariosTable)
        .set({
            nome: entity.nome,
            email: entity.email,
            quantidadeEmprestimo: entity.quantidadeEmprestimo,
            limiteEmprestimo: entity.limiteEmprestimo
        })
        .where(eq(usuariosTable.id, entity.id))

        return entity;
    }

    async remove(id: string): Promise<void> {
        await db
        .delete(usuariosTable)
        .where(eq(usuariosTable.id, id))

    }

    async findAll(): Promise<Usuario[]> {
        const result = await db.select().from(usuariosTable)

        return result.map(usuario => new Usuario(
            usuario.id,
            usuario.email,
            usuario.nome,
            usuario.quantidadeEmprestimo || 0,
            usuario.limiteEmprestimo || 0
        ))
    }

    async findByEmail(email: string): Promise<Usuario | null> {
        const result = await db.select().from(usuariosTable)
        .where(eq(usuariosTable.email, email))

        const usuario = result[0];
        if(!usuario) return null

        return new Usuario(usuario.id, usuario.nome, usuario.email);
    }

    async findById(id: string): Promise<Usuario | null> {
        const result = await db.select().from(usuariosTable).
        where(eq(usuariosTable.id, id))

        const usuario = result[0];
        if(!usuario) return null

        return new Usuario(usuario.id, usuario.nome, usuario.email, usuario.limiteEmprestimo || 0, usuario.quantidadeEmprestimo || 0);
    }
}