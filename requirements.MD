Objetivo do projeto: Consolidar conhecimentos sobre OOP, typescript e API's

Livro {
    _id
    _titulo
    _autor
    _ISBN
    _quantidadeDisponivel

    emprestar()
    devolver()
    temQuantidadeDisponivel()
}

Usuario {
    _id
    _nome
    _email

    alterarEmail()
    alterarNome()
}


Emprestimo {
    _id
    _usuario
    _dataEmprestimo
    _dataDevolucao
    _status
    _livro



    marcarComoDevolvido()
    estaAtrasado()

}



Chego Para Emprestar um livro na biblioteca

1. Busca Usuario no Banco (LivroService chama UsuarioRepository e verifica o retorno)
    1.1 usuario Existe
        1.1.1 LivroService busca livro e verifica se existe
            1.1.1.1 se o livro existe LivroService verifica se esta disponivel para emprestimo
                1.1.1.1.1 se esta disponivel para emprestimo LivroService cria um emprestimo
            1.1.1.2 se nao estiver disponivel mensagem informando que não esta disponvel
        1.1.2 Não existe livro
            mensagem informado que não existe livro
    1.2 Usuario não existe


Busca Usuario no Banco (LivroService chama Usuario Repository)
Verifica se o usuario Existe
Verifica se o usuario possui emprestimo disponivel (se nao possui mais que 3 emprestimos) (Não sei onde validar isso ainda)
Buscar o livro (LivroRepository)
verificar livro existe (LivroService)
verificar se disponivel para emprestimo (Livro Entity)
criar emprestimo(Pegando informações do livro)
diminuir quantidade de livro disponivel (Entity)
salvar livro no banco (chamar LivroRepository)
salvar Emprestimo no banco (chamar EmprestimoRepository)


devolver livro
Busca emprestimo
verifica se existe emprestimo
verifica se ja foi devolvido ou esta ativo
realiza devolução marcando o status como devolvido

cada usuario pode ter 3 emprestimos ativos, entao ao emprestar adicionar essa validação tambem

// Esta retornando as propriedades com _ na frente (private)

ENDPOINTS

Livros
POST   /livros
GET    /livros
GET    /livros/:id
PUT    /livros/:id
DELETE /livros/:id

Usuario
POST   /usuarios
GET    /usuarios
GET    /usuarios/:id
PUT    /usuarios/:id
DELETE /usuarios/:id

Emprestimo
POST   /emprestimos
PATCH  /emprestimos/:id/devolucao
GET    /emprestimos
GET    /emprestimos/:id
GET    /usuarios/:id/emprestimos

Ver esses status de quando da um erro diferente de nao encontrado 