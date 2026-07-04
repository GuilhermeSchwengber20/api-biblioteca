import { EmprestimoService } from './../services/EmprestimoService.js';
import { Request, Response } from "express";

export class EmprestimoController {

    constructor(
        private readonly emprestimoService: EmprestimoService
    ) {}

    async create(req: Request, res: Response) {

        const { usuarioId, livroId } = req.body;

        const result = await this.emprestimoService.emprestar(usuarioId, livroId);

        res.status(201).json(result)
    }

    async devolver(req: Request, res: Response) {
        const { id } = req.params;

        const result = await this.emprestimoService.devolver(id as string);

        res.status(200).json(result);
    }

    async findAllByUser(req: Request, res: Response) {
        const { id } = req.params;

        const result = await this.emprestimoService.listarEmprestimosByUserId(id as string);

        res.status(200).json(result)
    }

    async findAll(req: Request, res: Response) {

        const result = await this.emprestimoService.listarEmprestimos()

        res.status(200).json(result);
    }

    async findById(req: Request, res: Response) {
        const { id } = req.params;
        const result = await this.emprestimoService.listarEmprestimosByUserId(id as string);

        res.status(200).json(result);
    }
}
