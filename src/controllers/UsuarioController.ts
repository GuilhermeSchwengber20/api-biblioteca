import { UsuarioService } from './../services/UsuarioService.js';
import { Request, Response } from "express";

export class UsuarioController {

    constructor(
        private readonly usuarioService: UsuarioService
    ) {}

    async create(req: Request, res: Response) {
        const { nome, email } = req.body;

        const result = await this.usuarioService.cadastrarUsuario(nome, email);

        res.status(201).json(result);
    }

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const { nome, email } = req.body;
        
        const result = await this.usuarioService.atualizarUsuario(id as string, nome, email);

        res.status(200).json(result);
    }

    async remove(req: Request, res: Response) {
        const { id } = req.params;

        const result = await this.usuarioService.removerUsuario(id as string);

        res.status(204).json({message: "Usuário removido com sucesso!"});
    }

    async findAll(req: Request, res: Response) {
        
        const result = await this.usuarioService.listarUsuarios()

        res.status(200).json(result);
    }

    async findById(req: Request, res: Response) {
        const { id } = req.params;

        const result = await this.usuarioService.buscarUsuarioPorId(id as string);

        res.status(200).json(result);
    }
}