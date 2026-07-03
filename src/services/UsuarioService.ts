import { Usuario } from "../entities/Usuario";
import { IUsuarioRepository } from "../repositories/IUsuarioRepository";


export class UsuarioService {
    constructor (
        private readonly usuarioRepository: IUsuarioRepository
    ) {}


    async cadastrarUsuario(nome: string, email: string) {

        const usuarioExiste = await this.usuarioRepository.findByEmail(email);

        if(usuarioExiste) {
            throw new Error("Este email já pertence a outro usuário")
        }

        const usuario = new Usuario("outro-id-qualquer-porenq", nome, email);

        // tambem usar DTO para nao mandar campos tipo id senha etc
        await this.usuarioRepository.save(usuario);

        return usuario
    }


    async atualizarUsuario(userId: string, nome: string, email: string) {

        const usuario: Usuario | null = await this.usuarioRepository.findById(userId);
        
        if(!usuario)
            throw new Error("Usuário não encontrado! verifique")

        const usuarioComMesmoEmail = await this.usuarioRepository.findByEmail(email);

        if ( usuarioComMesmoEmail && usuarioComMesmoEmail.id !== userId ) {
            throw new Error("Email já utilizado.");
        }

        usuario.atualizarDados(nome, email);

        await this.usuarioRepository.save(usuario);
    }

    async removerUsuario(userId: string) {

        const  usuario: Usuario | null = await this.usuarioRepository.findById(userId);

        if(!usuario)
            throw new Error("Usuário não encontrado! verifique")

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
            throw new Error("Usuário não encontrado! verifique")

        return usuario
    }


}
