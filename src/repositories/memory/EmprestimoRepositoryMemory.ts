import { Emprestimo } from "../../entities/Emprestimo.js";
import { IRepository } from "../IRepository.js";

export class EmprestimoRepositoryMemory implements IRepository<Emprestimo> {
    private emprestimos: Emprestimo[] = [];

    // metodos base
    async findAll(): Promise<Emprestimo[]> {
        return this.emprestimos;
    }

    async findById(id: string): Promise<Emprestimo | null> {
        const emprestimo = this.emprestimos.find(emp => emp.id === id);
        return emprestimo || null;
    }

    async save(entity: Emprestimo): Promise<Emprestimo> {
        const existingIndex = this.emprestimos.findIndex(emp => emp.id === entity.id);
        if (existingIndex !== -1) {
            this.emprestimos[existingIndex] = entity;
        } else {
            this.emprestimos.push(entity);
        }
        return entity;
    }

    async remove(id: string): Promise<boolean> {
        const index = this.emprestimos.findIndex(l => l.id === id);
        if (index !== -1) {
            this.emprestimos.splice(index, 1);
            return true;
        }
        return false;
    }

    async findAllByUserId(userId: string): Promise<Emprestimo[] | null> {
        const emprestimos = this.emprestimos.filter(emp => emp.usuario.id === userId)
        return emprestimos || null
    }

    async create(entity: Emprestimo): Promise<Emprestimo> {
        return entity
    }

    async update(entity: Emprestimo): Promise<Emprestimo> {
        return entity;
    }

}