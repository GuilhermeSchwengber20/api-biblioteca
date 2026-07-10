import { Livro } from "../../entities/Livro.js";
import { IRepository } from "../IRepository.js";


export class LivroRepositoryMemory implements IRepository<Livro> {
    private livros: Livro[] = [];

    // metodos base

    async findAll(): Promise<Livro[]> {
        return this.livros;
    }

    async findById(id: string): Promise<Livro | null> {
        const livro = this.livros.find(l => l.id === id);
        return livro || null;
    }

    async save(entity: Livro): Promise<Livro> {
        const existingIndex = this.livros.findIndex(l => l.id === entity.id);
        if (existingIndex !== -1) {
            this.livros[existingIndex] = entity;
        } else {
            this.livros.push(entity);
        }
        return entity;
    }

    async remove(id: string): Promise<boolean> {
        const index = this.livros.findIndex(l => l.id === id);
        if (index !== -1) {
            this.livros.splice(index, 1);
            return true;
        }
        return false;
    }

    async update(entity: Livro): Promise<Livro> {
        return await entity
    }

    async create(entity: Livro): Promise<Livro> {
        return await entity 
    }

   

}