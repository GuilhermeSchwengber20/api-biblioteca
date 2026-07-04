import { Emprestimo } from "../entities/Emprestimo.js";
import { IRepository } from "./IRepository.js";

export interface IEmprestimoRepository extends IRepository<Emprestimo> {
    findAllByUserId(userId: string): Promise<Emprestimo[] | null>;

}