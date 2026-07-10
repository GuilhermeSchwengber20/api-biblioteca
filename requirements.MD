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


Finalizar a integraçao com o banco de dados, talvez criar DTO's depois criar uma documentação de tudo que usamos e aprendemos no projeto

- Docker
- PostgreSQL (com Docker) (Aprender como fazer)
- Repositories com PostgreSQL
- Prisma ORM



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