import { IEmprestimoRepository } from './../repositories/IEmprestimoRepository';
import { IUsuarioRepository } from './../repositories/IUsuarioRepository';
import { Emprestimo } from "../entities/Emprestimo";
import { Livro } from "../entities/Livro";
import { IRepository } from "../repositories/IRepository";

export class EmprestimoService {

    constructor(
        private readonly livroRepository: IRepository<Livro>,
        private readonly emprestimoRepository: IEmprestimoRepository,
        private readonly usuarioRepository: IUsuarioRepository

    ) {}

    public async emprestar(usuarioId: string, livroId: string) {

        const usuario = await this.usuarioRepository.findById(usuarioId);

        if(!usuario) {
            throw new Error("Usuário não existe no banco de dados!")
        }

        if(!usuario.possuiLimiteEmprestimo()) {
            throw new Error(`O usuário possui ${usuario.quantidadeEmprestimo} ativos`);
        }

        const livro = await this.livroRepository.findById(livroId);

        if(!livro) {
            throw new Error("Livro não existe no nosso banco de dados!");
        }

        if(!livro.temQuantidadeDisponivel()) {
            throw new Error("Livro sem cópia disponível para emprestimo!");
        }

        const emprestimo = new Emprestimo("asdasdasd-asdasdasqweq-sda", usuario, new Date(), new Date(), "ativo", livro);

        livro.emprestar();
        await this.livroRepository.save(livro);

        usuario.realizouEmprestimo();
        await this.usuarioRepository.save(usuario);

        await this.emprestimoRepository.save(emprestimo);

        return emprestimo;
    }

    public async devolver(emprestimoId: string) {
        
        const emprestimo = await this.emprestimoRepository.findById(emprestimoId);

        if(!emprestimo)
            throw new Error("Emprestimo não encontrado no banco de dados");

        if(emprestimo.status === "devolvido")
            throw new Error("A devolução desse emprestimo ja foi realizada");

        emprestimo.marcarComoDevolvido()
        emprestimo.livro.devolver()
        emprestimo.usuario.liberarEmprestimo()        
        
        await this.emprestimoRepository.save(emprestimo);
        await this.livroRepository.save(emprestimo.livro);
        await this.usuarioRepository.save(emprestimo.usuario);
        
        return emprestimo
    }

    public async listarEmprestimosByUserId(userId: string) {
        
        const emprestimos = await this.emprestimoRepository.findAllByUserId(userId);

        return emprestimos
    }

}