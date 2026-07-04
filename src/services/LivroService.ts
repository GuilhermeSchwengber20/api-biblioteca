import { IRepository } from "../repositories/IRepository.js"
import { Livro } from "../entities/Livro.js"
import { AppError } from "../errors/AppError.js";
import { v4 } from 'uuid';

/* Usar DTO para quando mudar pro PostgreSQL */
export class LivroService {
    constructor(
        private readonly livroRepository: IRepository<Livro>
    ) { }
    
    async cadastrarLivro(titulo: string, autor: string, ISBN: string, quantidadeDisponivel: number){

        const livro = new Livro(v4(), titulo, autor, ISBN, quantidadeDisponivel);

        await this.livroRepository.save(livro);

        return livro
    }

    async atualizarLivro(livroId: string, titulo: string, autor: string, ISBN: string) {

        const livro: Livro | null = await this.livroRepository.findById(livroId);

        console.log(livro);

        if(!livro)
            throw new AppError("Livro não encontrado no banco de dados", 404);

        livro.atualizarDados({autor, titulo, ISBN});

        await this.livroRepository.save(livro);

        return livro;
    }

    async removerLivro(livroId: string) {
        const livro: Livro | null = await this.livroRepository.findById(livroId);
        if(!livro)
            throw new AppError("Livro não encontrado no banco de dados", 404);

        await this.livroRepository.remove(livroId);

        return livro;
    }

    async listarLivros() {

        const livros: Livro[] = await this.livroRepository.findAll();

        return livros;
    }

    async listarLivroPorId(livroId: string) {

        const livro: Livro | null = await this.livroRepository.findById(livroId);

        if(!livro) {
            throw new AppError("Livro não encontrado!", 404)
        }
        
        return livro;
    }
}