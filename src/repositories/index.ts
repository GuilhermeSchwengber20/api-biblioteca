import { UsuarioRepositoryMemory } from "./memory/UsuarioRepositoryMemory.js";
import { EmprestimoRepositoryMemory } from "./memory/EmprestimoRepositoryMemory.js";
import { LivroRepositoryMemory } from "./memory/LivroRepositoryMemory.js";

import { UsuarioRepositoryDrizzle } from "./drizzle/UsuarioRepositoryDrizzle.js";
import { LivroRepositoryDrizzle } from "./drizzle/LivroRepositoryDrizzle.js";
import { EmprestimoRepositoryDrizzle } from "./drizzle/EmprestimoRepositoryDrizzle.js";

export const livroRepository = new LivroRepositoryDrizzle();
export const usuarioRepository = new UsuarioRepositoryDrizzle()
export const emprestimoRepository = new EmprestimoRepositoryDrizzle(usuarioRepository, livroRepository)
