import { UsuarioRepositoryMemory } from "./UsuarioRepositoryMemory.js";
import { EmprestimoRepositoryMemory } from "./EmprestimoRepositoryMemory.js";
import { LivroRepositoryMemory } from "./LivroRepositoryMemory.js";


export const livroRepository = new LivroRepositoryMemory();
export const emprestimoRepository = new EmprestimoRepositoryMemory()
export const usuarioRepository = new UsuarioRepositoryMemory()
