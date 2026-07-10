import { Usuario } from "../entities/Usuario.js";
import { AppError } from "../errors/AppError.js";
import { IUsuarioRepository } from "../repositories/IUsuarioRepository.js";
import { v4 } from "uuid";

export class UsuarioService {
    constructor (
        private readonly usuarioRepository: IUsuarioRepository
    ) {}

    async cadastrarUsuario(nome: string, email: string) {

        const usuarioExiste = await this.usuarioRepository.findByEmail(email);

        if(usuarioExiste) {
            throw new AppError("Este email já pertence a outro usuário", 400)
        }

        const usuario = new Usuario(v4(), nome, email);
        await this.usuarioRepository.create(usuario);

        return usuario;
    }

    async atualizarUsuario(userId: string, nome: string, email: string) {

        const usuario: Usuario | null = await this.usuarioRepository.findById(userId);
        
        if(!usuario)
            throw new AppError("Usuário não encontrado no banco de dados", 404)

        const usuarioComMesmoEmail = await this.usuarioRepository.findByEmail(email);

        if ( usuarioComMesmoEmail && usuarioComMesmoEmail.id !== userId ) {
            throw new AppError("Este email já pertence a outro usuário", 400);
        }

        usuario.atualizarDados(nome, email);

        await this.usuarioRepository.update(usuario);

        return usuario;
    }

    async removerUsuario(userId: string) {

        const  usuario: Usuario | null = await this.usuarioRepository.findById(userId);

        if(!usuario)
            throw new AppError("Usuário não encontrado!", 404)

        await this.usuarioRepository.remove(userId);

        return usuario;
    }

    async listarUsuarios() {
        const usuarios: Usuario[] | null = await this.usuarioRepository.findAll();

        return usuarios;
    }

    async buscarUsuarioPorId(userId: string) {
        const  usuario: Usuario | null = await this.usuarioRepository.findById(userId);

        if(!usuario)
            throw new AppError("Usuário não encontrado!", 404)

        return usuario
    }


}
