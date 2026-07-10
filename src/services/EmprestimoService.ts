import { IEmprestimoRepository } from './../repositories/IEmprestimoRepository.js';
import { IUsuarioRepository } from './../repositories/IUsuarioRepository.js';
import { Emprestimo } from "../entities/Emprestimo.js";
import { Livro } from "../entities/Livro.js";
import { IRepository } from "../repositories/IRepository.js";
import { AppError } from '../errors/AppError.js';
import { v4 } from 'uuid';

export class EmprestimoService {

    constructor(
        private readonly livroRepository: IRepository<Livro>,
        private readonly emprestimoRepository: IEmprestimoRepository,
        private readonly usuarioRepository: IUsuarioRepository

    ) {}

    public async emprestar(usuarioId: string, livroId: string) {
        const usuario = await this.usuarioRepository.findById(usuarioId);
        if(!usuario) {
            throw new AppError("Usuário não existe no banco de dados!", 404)
        }

        if(!usuario.possuiLimiteEmprestimo()) {
            throw new AppError(`O usuário possui ${usuario.quantidadeEmprestimo} empréstimos ativos`, 400);
        }

        const livro = await this.livroRepository.findById(livroId);

        if(!livro) {
            throw new AppError("Livro não existe no nosso banco de dados!", 404);
        }

        if(!livro.temQuantidadeDisponivel()) {
            throw new AppError("Livro sem cópia disponível para empréstimo!", 400);
        }

        const emprestimo = new Emprestimo(v4(), usuario, new Date(), new Date(), "ativo", livro);

        livro.emprestar();
        await this.livroRepository.update(livro);

        usuario.realizouEmprestimo();
        await this.usuarioRepository.update(usuario);

        await this.emprestimoRepository.create(emprestimo);

        return emprestimo;
    }

    public async devolver(emprestimoId: string) {
        
        const emprestimo = await this.emprestimoRepository.findById(emprestimoId);

        if(!emprestimo)
            throw new AppError("Emprestimo não encontrado no banco de dados", 404);

        if(emprestimo.status === "devolvido")
            throw new AppError("A devolução desse emprestimo ja foi realizada", 400);

        emprestimo.marcarComoDevolvido()
        emprestimo.livro.devolver()
        emprestimo.usuario.liberarEmprestimo()        
        
        await this.emprestimoRepository.update(emprestimo);
        await this.livroRepository.update(emprestimo.livro);
        await this.usuarioRepository.update(emprestimo.usuario);
        
        return emprestimo;
    }

    public async listarEmprestimosByUserId(userId: string) {
        
        const emprestimos = await this.emprestimoRepository.findAllByUserId(userId);

        return emprestimos;
    }

    public async listarEmprestimos() {
        const emprestimos = await this.emprestimoRepository.findAll()

        return emprestimos
    }

    public async buscarEmprestimoPorId(emprestimoId: string) {
     
        const emprestimo = await this.emprestimoRepository.findById(emprestimoId);

        if(!emprestimo)
            throw new AppError("Nenhum emprestimo encontrado!", 404)

        return emprestimo;
    }

}