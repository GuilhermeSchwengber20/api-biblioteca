import { LivroRepositoryMemory } from "../repositories/LivroRepositoryMemory.js";
import { EmprestimoRepositoryMemory } from "../repositories/EmprestimoRepositoryMemory.js";
import { UsuarioRepositoryMemory } from "../repositories/UsuarioRepositoryMemory.js";
import { EmprestimoService } from "../services/EmprestimoService.js";
import { EmprestimoController } from "../controllers/EmprestimoController.js";

const livroRepository = new LivroRepositoryMemory();
const emprestimoRepository = new EmprestimoRepositoryMemory();
const usuarioRepository = new UsuarioRepositoryMemory();

const service = new EmprestimoService(livroRepository, emprestimoRepository, usuarioRepository)

const controller = new EmprestimoController(service);

export { controller }