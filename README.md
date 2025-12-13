# BarberConnect 💈

## Visão Geral

**BarberConnect** é uma aplicação web desenvolvida em **Ruby on Rails**, voltada para o gerenciamento completo de barbearias. O sistema permite o cadastro e a administração de **usuários**, **proprietários**, **funcionários**, **serviços** e **informações da barbearia**, além de disponibilizar uma **API RESTful** para integração com outras aplicações (front-end, mobile, etc.).

O projeto segue boas práticas do padrão **MVC (Model–View–Controller)**, com separação clara de responsabilidades, validações centralizadas e organização modular.

> 📌 Neste repositório está versionada principalmente a pasta **`app/`**, onde se encontra toda a lógica da aplicação.

---

## 🚀 Tecnologias Utilizadas

* Ruby 3.x
* Ruby on Rails 7.x
* ActiveRecord (ORM)
* MySQL / PostgreSQL (compatível)
* HTML5 / CSS3
* API RESTful (JSON)
* Docker (opcional)

---

## 📋 Pré-requisitos

Antes de iniciar o projeto, certifique-se de ter instalado:

* Ruby 3.x
* Rails 7.x
* Bundler
* Banco de dados MySQL ou PostgreSQL
* Node.js (para assets, se necessário)
* Docker e Docker Compose (opcional)

---

## 🔧 Configuração do Ambiente

### 1️⃣ Clone o repositório

```bash
git clone https://github.com/fiilipe-sh/BarberConnect.git
cd BarberConnect
```

### 2️⃣ Instale as dependências

```bash
bundle install
```

### 3️⃣ Configure o banco de dados

Edite o arquivo `config/database.yml` com as credenciais do seu banco de dados.

Crie e migre o banco:

```bash
rails db:create
rails db:migrate
```

### 4️⃣ Execute a aplicação

```bash
rails server
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

## 🏗️ Estrutura do Projeto

```text
app/
├── assets/                 # Arquivos CSS e imagens
│   ├── images/
│   └── stylesheets/
│       ├── application.css
│       ├── tela_login.css
│       ├── home.css
│       └── dash.css
│
├── controllers/            # Controllers da aplicação
│   ├── autenticacao_controller.rb
│   ├── cadastro_controller.rb
│   ├── gerente_controller.rb
│   ├── pagamentos_controller.rb
│   ├── pages_controller.rb
│   └── api/
│       └── v1/
│           ├── usuarios_controller.rb
│           ├── barbearias_controller.rb
│           ├── funcionarios_controller.rb
│           └── servicos_controller.rb
│
├── models/                 # Models e regras de negócio
│   ├── cliente_cadastro.rb
│   ├── funcionario_barbearia.rb
│   ├── informacao_barbearia.rb
│   ├── proprietario_barbearia.rb
│   ├── servico_barbearia.rb
│   └── concerns/
│       ├── cliente_validations.rb
│       ├── fucionario_validations.rb
│       ├── produtos_validations.rb
│       └── servico_validations.rb
│
├── views/                  # Views (HTML/ERB)
│   ├── api/
│   └── layouts/
│
└── helpers/                # Helpers da aplicação
```

---

## 🧠 Arquitetura

O projeto utiliza o padrão **MVC**, com a seguinte divisão:

* **Model**: Representa as entidades do sistema e regras de negócio
* **Controller**: Responsável por receber requisições HTTP e retornar respostas
* **View (ERB)**: Camada de apresentação usando arquivos `.html.erb`
* **API REST**: Controllers versionados (`api/v1`) retornando JSON
* **Concerns**: Módulos reutilizáveis para validações e regras compartilhadas

### 📂 Arquitetura de Views (ERB)

A camada de **Views** é composta **exclusivamente por arquivos `.html.erb`**, responsáveis pela renderização das telas HTML da aplicação. Todas as views seguem a convenção do Rails, organizadas por controller.

```text
app/views/
├── layouts/
│   └── *.html.erb            # Layout principal da aplicação
│
├── pages/
│   └── *.html.erb            # Páginas públicas (home, dashboard, etc.)
│
├── autenticacao/
│   └── *.html.erb            # Telas de login e autenticação
│
├── cadastro/
│   └── *.html.erb            # Telas de cadastro de usuários
│
├── gerente/
│   └── *.html.erb            # Telas do painel do gerente
│
└── api/
    └── v1/
        └── (sem ERB)         # API REST retorna apenas JSON
```

📌 **Observações importantes:**

* Todas as telas HTML da aplicação estão implementadas como **ERB (`.html.erb`)**
* Cada pasta em `views/` corresponde diretamente a um **controller**
* Controllers dentro de `api/v1` **não utilizam ERB**, pois retornam apenas JSON
* O layout global é definido em `layouts/application.html.erb`

---

## 📡 API RESTful

A API segue versionamento em `/api/v1` e retorna dados no formato **JSON**.

### 🔑 Usuários

| Método | Endpoint               | Descrição             |
| ------ | ---------------------- | --------------------- |
| POST   | `/api/v1/usuarios`     | Criar usuário         |
| GET    | `/api/v1/usuarios`     | Listar usuários       |
| GET    | `/api/v1/usuarios/:id` | Buscar usuário por ID |
| PUT    | `/api/v1/usuarios/:id` | Atualizar usuário     |
| DELETE | `/api/v1/usuarios/:id` | Remover usuário       |

### 💈 Barbearias

| Método | Endpoint                 | Descrição           |
| ------ | ------------------------ | ------------------- |
| POST   | `/api/v1/barbearias`     | Criar barbearia     |
| GET    | `/api/v1/barbearias`     | Listar barbearias   |
| GET    | `/api/v1/barbearias/:id` | Buscar barbearia    |
| PUT    | `/api/v1/barbearias/:id` | Atualizar barbearia |
| DELETE | `/api/v1/barbearias/:id` | Remover barbearia   |

### 👥 Funcionários

| Método | Endpoint                   | Descrição             |
| ------ | -------------------------- | --------------------- |
| POST   | `/api/v1/funcionarios`     | Criar funcionário     |
| GET    | `/api/v1/funcionarios`     | Listar funcionários   |
| PUT    | `/api/v1/funcionarios/:id` | Atualizar funcionário |
| DELETE | `/api/v1/funcionarios/:id` | Remover funcionário   |

### ✂️ Serviços

| Método | Endpoint               | Descrição         |
| ------ | ---------------------- | ----------------- |
| POST   | `/api/v1/servicos`     | Criar serviço     |
| GET    | `/api/v1/servicos`     | Listar serviços   |
| PUT    | `/api/v1/servicos/:id` | Atualizar serviço |
| DELETE | `/api/v1/servicos/:id` | Remover serviço   |

---

## 🛠️ Funcionalidades

* ✅ Cadastro e autenticação de usuários
* ✅ Gerenciamento de proprietários e funcionários
* ✅ CRUD completo de serviços
* ✅ Informações da barbearia
* ✅ Validações centralizadas com Concerns
* ✅ API RESTful versionada
* ✅ Organização MVC

---

## 🐳 Docker (Opcional)

O projeto conta com suporte a Docker para facilitar a execução.

```bash
docker-compose up -d
```

---

## 🧪 Testes

```bash
rails test
```

---

## 👤 Autor

Desenvolvido por **Ruth Constantino**
GitHub: [@fiilipe-sh](https://github.com/fiilipe-sh)

---

## 📝 Licença

Projeto desenvolvido para fins acadêmicos e educacionais.
