import { Emprestimo } from "../entities/Emprestimo";
import { IRepository } from "./IRepository";

export interface IEmprestimoRepository extends IRepository<Emprestimo> {
    findAllByUserId(userId: string): Promise<Emprestimo[] | null>;

}