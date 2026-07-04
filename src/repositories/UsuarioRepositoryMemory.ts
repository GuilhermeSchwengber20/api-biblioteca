import { Usuario } from "../entities/Usuario.js";
import { IUsuarioRepository } from "./IUsuarioRepository.js";


export class UsuarioRepositoryMemory implements IUsuarioRepository {
    private usuarios: Usuario[] = [];

    // metodos base

    async findAll(): Promise<Usuario[]> {
        return this.usuarios;
    }

    async findById(id: string): Promise<Usuario | null> {
        const usuario = this.usuarios.find(u => u.id === id);
        return usuario || null;
    }

    async save(entity: Usuario): Promise<Usuario> {
        const existingIndex = this.usuarios.findIndex(l => l.id === entity.id);
        if (existingIndex !== -1) {
            this.usuarios[existingIndex] = entity;
        } else {
            this.usuarios.push(entity);
        }
        return entity;
    }

    async remove(id: string): Promise<boolean> {
        const index = this.usuarios.findIndex(u => u.id === id);
        if (index !== -1) {
            this.usuarios.splice(index, 1);
            return true;
        }
        return false;
    }

    async update(id: string, entity: Usuario): Promise<Usuario | null> {
        const index = this.usuarios.findIndex(u => u.id === id);
        if (index !== -1) {
            this.usuarios[index] = entity;
            return entity;
        }
        return null;
    }

    async findByEmail(email: string): Promise<Usuario | null> {
        const usuario = this.usuarios.find(u => u.email === email);
        return usuario || null;
    }

}