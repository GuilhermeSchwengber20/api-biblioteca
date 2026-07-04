import { Usuario } from "../entities/Usuario.js";
import { IRepository } from "./IRepository.js";

export interface IUsuarioRepository extends IRepository<Usuario>{

    findByEmail(email: string): Promise<Usuario | null>;
}