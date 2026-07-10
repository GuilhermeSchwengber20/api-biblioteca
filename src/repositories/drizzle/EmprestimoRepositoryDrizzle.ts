import { Emprestimo } from "../../entities/Emprestimo.js";
import { IRepository } from "../IRepository.js";
import { Status } from "../../entities/Emprestimo.js";

import db from "../../db/index.js"
import { eq } from "drizzle-orm";
import { emprestimosTable } from "../../db/schemas/emprestimo.js"
import { IUsuarioRepository } from '../IUsuarioRepository.js';
import { Livro } from "../../entities/Livro.js";
import { IEmprestimoRepository } from "../IEmprestimoRepository.js";


export class EmprestimoRepositoryDrizzle implements IEmprestimoRepository {

    constructor(
        private readonly usuarioRepository: IUsuarioRepository,
        private readonly livroRepository: IRepository<Livro>
    ) {}

    async create(entity: Emprestimo): Promise<Emprestimo> {
        await db.insert(emprestimosTable).values({
            id: entity.id,
            usuarioId: entity.usuario.id,
            livroId: entity.livro.id,

            dataEmprestimo: entity.dataEmprestimo,
            status: entity.status
        })

        return entity;
    }


    async update(entity: Emprestimo): Promise<Emprestimo> {
        await db.update(emprestimosTable).set({

            dataEmprestimo: entity.dataEmprestimo,
            dataDevolucao: entity.dataDevolucao,

            status: entity.status
        })

        return entity;
    }

    async remove(id: string): Promise<boolean | void> {
        await db.delete(emprestimosTable).where(eq(emprestimosTable.id, id))
    }

    async findById(id: string): Promise<Emprestimo | null> {
        const result = await db.select().from(emprestimosTable).where(eq(emprestimosTable.id, id))

        if(!result.length) return null

        const row = result[0];

        if(!row) return null;

        const usuario = await this.usuarioRepository.findById(row?.usuarioId);

        const livro = await this.livroRepository.findById(row?.livroId);

        if(!usuario || !livro) {
            throw new Error("Dados incosistentes.")
        }

        return new Emprestimo(
            row?.id,
            usuario,
            row?.dataEmprestimo,
            row?.dataDevolucao as Date,
            row?.status as Status,
            livro
        )
    }

    async findAll(): Promise<Emprestimo[]> {
        const rows = await db.select().from(emprestimosTable);

        const emprestimos: Emprestimo[] = [];

        for (const row of rows) {
            const usuario = await this.usuarioRepository.findById(row.usuarioId);
            const livro = await this.livroRepository.findById(row.livroId);

            if (!usuario || !livro) {
                continue;
            }

            emprestimos.push(
                new Emprestimo(
                    row.id,
                    usuario,
                    row.dataEmprestimo,
                    row.dataDevolucao as Date,
                    row.status as Status,
                    livro
                )
            );
        }

        return emprestimos;
    }

    async findAllByUserId(userId: string): Promise<Emprestimo[] | null> {
        const rows = await db
        .select()
        .from(emprestimosTable)
        .where(eq(emprestimosTable.usuarioId, userId));
        const emprestimos = await Promise.all(
            rows.map(async (row) => {
                const [usuario, livro] = await Promise.all([
                    this.usuarioRepository.findById(row.usuarioId),
                    this.livroRepository.findById(row.livroId),
                ]);

                if (!usuario || !livro) {
                    throw new Error("Dados inconsistentes.");
                }

                return new Emprestimo(
                    row.id,
                    usuario,
                    row.dataEmprestimo,
                    row.dataDevolucao as Date,
                    row.status as Status,
                    livro
                );
            })
        );

        return emprestimos;
    }

}