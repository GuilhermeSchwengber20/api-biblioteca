import express, { Request, Response } from "express"
import { errorHandler } from "./middlewares/errorHandler.js"
import livroRoutes from "../src/routes/livro.routes.js";
import usuarioRoutes from "../src/routes/usuario.routes.js"
import emprestimoRoutes from "../src/routes/emprestimo.routes.js" 

const app = express()

app.use(express.json())

app.get("/", (req: Request, res: Response) => {
    console.log("It Works!")
})

app.use(livroRoutes);
app.use(usuarioRoutes);
app.use(emprestimoRoutes)

app.use(errorHandler);
export { app };