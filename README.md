# 📚 API Biblioteca

## 📖 Sobre o projeto
Essa API foi desenvolvida com o objetivo de consolidar meus conhecimentos no desenvolvimento backend utilizando tecnologias como TypeScript e Node.js. Durante seu desenvolvimento me dediquei a aplicar conceitos fundamentais como Programação Orientada a Objetos (POO), arquitetura em camadas, separação de responsabilidades e boas práticas de desenvolvimento.

Além das funcionalidades de gerenciamento de livros, usuários e empréstimos, o projeto serviu como ambiente de estudo para tecnologias e ferramentas utilizadas no mercado, como Express, PostgreSQL, Drizzle ORM, Docker, validação de dados e tratamento centralizado de erros.

O foco deste projeto não foi apenas criar uma API funcional, mas também desenvolver uma base de código organizada, de fácil manutenção e preparada para evoluções futuras.

## 🧠 Conceitos aplicados

Durante o desenvolvimento deste projeto foram aplicados conceitos e práticas comuns no desenvolvimento de aplicações backend modernas, com foco em código limpo, organização e manutenibilidade.

* Programação Orientada a Objetos (POO)
* Arquitetura em camadas (Controller, Service e Repository)
* Repository Pattern
* Injeção de Dependência
* Separação de responsabilidades (Single Responsibility Principle)
* Entidades de domínio
* Validação de requisições com Zod
* Tratamento centralizado de erros com Middlewares
* Persistência de dados com PostgreSQL
* Migrations e acesso ao banco utilizando Drizzle ORM
* Containerização da aplicação com Docker e Docker Compose

## 🚀 Como executar o projeto
## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd api-biblioteca
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto utilizando o `.env.example` como referência.

```env
POSTGRES_USER=your_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=your_database

DATABASE_URL=postgresql://user:password@localhost:5432/database
DATABASE_DOCKER_URL=postgresql://user:password@postgres:5432/database

PORT=3000
```

### 4. Inicie a aplicação

Suba a API e o banco de dados PostgreSQL utilizando Docker.

```bash
docker compose up --build --watch
```

### 5. Execute as migrations

Com os containers em execução, aplique as migrations do banco de dados.

```bash
npm run db:migrate
```

### 6. Acesse a API

A API estará disponível em:

```text
http://localhost:3000
```

## 🏗️ Arquitetura

O projeto foi pensando seguindo uma arquitetura em camadas, onde cada componente possui uma responsabilidade bem definida. Essa organização torna mais fácil a manutenção, os testes e a evolução da API.

```text
HTTP Request
     │
     ▼
 Controllers
     │
     ▼
  Services
     │
     ▼
Repositories
     │
     ▼
 Drizzle ORM
     │
     ▼
 PostgreSQL
```

### Entities

Representam o domínio da aplicação e concentram as regras de negócio relacionadas aos objetos do sistema, evitando que essa responsabilidade fique distribuída entre outras camadas.

### Controllers

Responsáveis por receber as requisições HTTP, extrair os dados da requisição, delegar o processamento para os Services e retornar a resposta ao cliente.

### Services

Implementam os casos de uso da aplicação. São responsáveis por orquestrar as regras de negócio, validar o fluxo da operação e coordenar a comunicação entre entidades e repositórios.

### Repositories

Abstraem o acesso aos dados da aplicação. Dessa forma, as regras de negócio permanecem independentes da tecnologia utilizada para persistência, permitindo trocar a implementação (memória, PostgreSQL, etc.) sem impactar os Services.

### Database

Responsável pela persistência dos dados utilizando PostgreSQL, com acesso realizado através do Drizzle ORM e gerenciamento da estrutura do banco por meio de migrations.

## 📚 Endpoints

### Livros

| Método   | Endpoint      | Descrição                     |
| -------- | ------------- | ----------------------------- |
| `POST`   | `/livros`     | Cadastra um novo livro        |
| `GET`    | `/livros`     | Lista todos os livros         |
| `GET`    | `/livros/:id` | Busca um livro pelo ID        |
| `PUT`    | `/livros/:id` | Atualiza os dados de um livro |
| `DELETE` | `/livros/:id` | Remove um livro               |

### Usuários

| Método   | Endpoint                    | Descrição                          |
| -------- | --------------------------- | ---------------------------------- |
| `POST`   | `/usuarios`                 | Cadastra um novo usuário           |
| `GET`    | `/usuarios`                 | Lista todos os usuários            |
| `GET`    | `/usuarios/:id`             | Busca um usuário pelo ID           |
| `PUT`    | `/usuarios/:id`             | Atualiza os dados de um usuário    |
| `DELETE` | `/usuarios/:id`             | Remove um usuário                  |
| `GET`    | `/usuarios/:id/emprestimos` | Lista os empréstimos de um usuário |

### Empréstimos

| Método  | Endpoint                     | Descrição                             |
| ------- | ---------------------------- | ------------------------------------- |
| `POST`  | `/emprestimos`               | Realiza um novo empréstimo            |
| `GET`   | `/emprestimos`               | Lista todos os empréstimos            |
| `GET`   | `/emprestimos/:id`           | Busca um empréstimo pelo ID           |
| `PATCH` | `/emprestimos/:id/devolucao` | Registra a devolução de um empréstimo |

## 🔮 Melhorias futuras

* Implementação de autenticação e autorização com JWT.
* Controle de permissões por perfil de usuário.
* Documentação interativa da API utilizando Swagger/OpenAPI.
* Testes unitários e de integração.
* Paginação, filtros e ordenação nas listagens.
* Logs estruturados para monitoramento da aplicação.
* Containerização completa do ambiente de desenvolvimento e produção.
* Pipeline de CI/CD para execução automática de testes e deploy.
* Cache para consultas frequentes utilizando Redis.
* Separação entre DTOs e Mappers para maior desacoplamento entre domínio e persistência.
* Melhor tratamento de concorrência e transações durante empréstimos e devoluções.
* Implementação de observabilidade com métricas e monitoramento.

