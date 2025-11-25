# 📚 Catálogo de Produtos e Categorias — API REST com Node.js + Express + Sequelize

Este projeto é uma API REST criada para gerenciar um catálogo simples de **Categorias** e **Produtos**, incluindo CRUD completo de ambas as entidades e o relacionamento 1:N (uma categoria possui vários produtos).

O projeto foi desenvolvido seguindo boas práticas de organização, utilizando:
- Node.js
- Express
- Sequelize
- MySQL (ou outro banco SQL)
- dotenv
- Migrations + Models + Controllers + Routes

---

## 🚀 Funcionalidades

### ✔️ Categorias
- **POST /categories** — Criar categoria  
- **GET /categories** — Listar categorias  
- **GET /categories/:id** — Buscar categoria por ID  
- **PUT /categories/:id** — Atualizar categoria  
- **DELETE /categories/:id** — Deletar categoria  

### ✔️ Produtos
- **POST /products** — Criar produto (inclui *categoryId*)  
- **GET /products** — Listar produtos  
- **GET /products/:id** — Buscar produto por ID  
- **PUT /products/:id** — Atualizar produto  
- **DELETE /products/:id** — Deletar produto  

### ✔️ Relacionamento
- **Uma Categoria tem vários Produtos (1:N)**  
- **Um Produto pertence a uma Categoria**  

### ✔️ Middleware
- Middleware simples de log exibindo método e rota:  
[POST] /products

yaml
Copiar código

---

## 🗂️ Estrutura do Projeto

src/
├── config/
│ └── database.js
├── controllers/
│ ├── CategoryController.js
│ └── ProductController.js
├── database/
│ ├── migrations/
│ ├── models/
├── middlewares/
│ └── logger.js
├── routes/
│ ├── categoryRoutes.js
│ └── productRoutes.js
└── server.js

yaml
Copiar código

---

## 🔧 Como rodar o projeto

### 1️⃣ Instalar dependências

```bash
npm install
2️⃣ Criar o arquivo .env
Crie o arquivo .env na raiz contendo:

ini
Copiar código
DB_HOST=localhost
DB_USER=
DB_PASS=
DB_NAME=
DB_DIALECT=mysql
⚠️ ATENÇÃO:
O arquivo .env NÃO deve ser enviado ao GitHub.
Inclua no projeto apenas o arquivo: .env.example

3️⃣ Rodar as migrations
bash
Copiar código
npx sequelize-cli db:migrate
4️⃣ Iniciar o servidor
🔥 Modo desenvolvimento (principal):
bash
Copiar código
npm run dev
Modo padrão (se configurado):
bash
Copiar código
npm start
O servidor iniciará em:

arduino
Copiar código
http://localhost:3000
🧪 Testar a API
Você pode usar:

Postman

Insomnia

Thunder Client

cURL

📄 Licença
Projeto livre para estudos, melhorias e fins educacionais.

👨‍💻 Autor
Desenvolvido por Guilhermy Deveza.