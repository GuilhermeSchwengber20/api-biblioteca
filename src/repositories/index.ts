import { UsuarioRepositoryMemory } from "./memory/UsuarioRepositoryMemory.js";
import { EmprestimoRepositoryMemory } from "./memory/EmprestimoRepositoryMemory.js";
import { LivroRepositoryMemory } from "./memory/LivroRepositoryMemory.js";

import { UsuarioRepositoryDrizzle } from "./drizzle/UsuarioRepositoryDrizzle.js";
import { LivroRepositoryDrizzle } from "./drizzle/LivroRepositoryDrizzle.js";

export const livroRepository = new LivroRepositoryDrizzle();
export const emprestimoRepository = new EmprestimoRepositoryMemory()
export const usuarioRepository = new UsuarioRepositoryDrizzle()
