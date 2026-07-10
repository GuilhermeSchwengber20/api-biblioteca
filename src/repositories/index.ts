import { UsuarioRepositoryMemory } from "./memory/UsuarioRepositoryMemory.js";
import { EmprestimoRepositoryMemory } from "./memory/EmprestimoRepositoryMemory.js";
import { LivroRepositoryMemory } from "./memory/LivroRepositoryMemory.js";

export const livroRepository = new LivroRepositoryMemory();
export const emprestimoRepository = new EmprestimoRepositoryMemory()
export const usuarioRepository = new UsuarioRepositoryMemory()
