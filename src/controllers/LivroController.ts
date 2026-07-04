import { LivroService } from './../services/LivroService.js';
import { Request, Response } from 'express';

export class LivroController {

    constructor (
        private readonly livroService: LivroService
    ) {}

    async create(req: Request, res: Response) {
        // adicionar validação de dados
        const { titulo, autor, ISBN, quantidadeDisponivel } = req.body;

        const result = await this.livroService.cadastrarLivro(titulo, autor, ISBN, quantidadeDisponivel);

        res.status(201).json(result)
    }

    async update(req: Request, res: Response) {
        // adicionar validação via zod
        const { id } = req.params;
        const { titulo, autor, ISBN } = req.body;

        const result = await this.livroService.atualizarLivro(id as string, titulo, autor, ISBN);
        
        res.status(200).json(result)
    }

    async remove(req: Request, res: Response) {
        // adicionar validação no middleware com zod
        const { id } = req.params;

        const result = await this.livroService.removerLivro(id as string);

        res.status(200).json(result)
    }

    async findAll(req: Request, res: Response) {
        const result = await this.livroService.listarLivros();
        res.status(204).json({message: "Livro Deletado com sucesso!"})
    }

    async findById(req: Request, res: Response) {
        const { id } = req.params
        const result = await this.livroService.listarLivroPorId(id as string);
        res.status(200).json(result)
    }
}