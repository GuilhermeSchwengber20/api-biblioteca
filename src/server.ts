// Ver o porque desse .js depois
import {app} from "./app.js"

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor Rodando na porta ${PORT}`)
})