import { IRepository } from "../repositories/IRepository"
import { Livro } from "../entities/Livro"

export class LivroService {
    constructor(
        private readonly livroRepository: IRepository<Livro>
    ) { }
    // Talvez aqui usar um DTO (Partial de Livro, sem o ID) - Verificar como melhorar isso aqui
    async cadastrarLivro(titulo: string, autor: string, ISBN: string, quantidadeDisponivel: number){
        // adicionar validação dos campos no controllers ou no middleware com zod ou yup,

        const livro = new Livro("id-qualquer-depois-uuid", titulo, autor, ISBN, quantidadeDisponivel);

        await this.livroRepository.save(livro);
        

        // tratar retorno no controller e a resposta HTTP
        return livro
    }


    // Aqui tambem talvez usar um DTO (Partial de Livro, somente com os campos que podem ser alterados);
    async atualizarLivro(livroId: string, titulo: string, autor: string, ISBN: string) {

        const livro: Livro | null = await this.livroRepository.findById(livroId);

        if(!livro)
            throw new Error("Livro não encontrado no banco de dados");

        livro.atualizarDados({autor, titulo, ISBN});

        await this.livroRepository.save(livro);

        return livro;
    }

    async removerLivro(livroId: string) {
        const livro: Livro | null = await this.livroRepository.findById(livroId);
        if(!livro)
            throw new Error("Livro não encontrado no banco de dados");

        await this.livroRepository.remove(livroId);

        return livro;
    }

    async listarLivros() {

        const livros: Livro[] = await this.livroRepository.findAll();

        return livros;
    }

    async listarLivroPorId(livroId: string) {

        const livro: Livro | null = await this.livroRepository.findById(livroId);
        
        return livro;
    }
}