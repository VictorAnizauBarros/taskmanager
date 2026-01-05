# TaskManager

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-blue.svg)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.x-2D3748.svg)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-336791.svg)](https://www.postgresql.org/)
[![EJS](https://img.shields.io/badge/EJS-3.x-orange.svg)](https://ejs.co/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📋 Descrição

O **TaskManager** é uma aplicação web robusta e escalável para gerenciamento de tarefas pessoais, desenvolvida com foco em simplicidade, segurança e performance. Resolve o problema comum de organização de atividades diárias, oferecendo uma interface intuitiva para criação, edição e acompanhamento de tarefas, com autenticação de usuários para isolamento de dados. Seu diferencial está na arquitetura modular baseada em MVC, integração com ORM Prisma para manipulação eficiente de dados e renderização server-side com EJS, garantindo uma experiência fluida e segura.

Ideal para desenvolvedores que buscam uma base sólida para projetos similares ou para usuários finais que precisam de uma ferramenta confiável para produtividade.

## ✨ Principais Funcionalidades

- **🔐 Autenticação Segura**: Sistema de login e registro com validação de credenciais e proteção contra ataques comuns (ex.: CSRF, SQL injection via ORM).
- **📝 Gerenciamento de Tarefas**: CRUD completo (Criar, Ler, Atualizar, Deletar) de tarefas, com campos como título, descrição, status (pendente/concluída) e data de criação.
- **🎨 Interface Responsiva**: Views renderizadas com EJS, otimizadas para desktop e mobile, com design limpo e acessível.
- **🗄️ Persistência de Dados**: Integração com banco de dados PostgreSQL via Prisma ORM, com migrações automatizadas e schema versionado.
- **🔒 Middlewares de Segurança**: Controle de sessão, validação de entrada e proteção de rotas autenticadas.
- **📊 Relatórios Básicos**: Visualização de tarefas por status, facilitando o acompanhamento de progresso.

## 🛠️ Tecnologias Utilizadas

- **Backend**: Node.js com Express.js para roteamento e middlewares.
- **Banco de Dados**: PostgreSQL com Prisma ORM para modelagem e consultas eficientes.
- **Frontend**: EJS para templates server-side, com CSS básico para estilização.
- **Ferramentas de Desenvolvimento**: NPM para gerenciamento de pacotes, Git para versionamento.
- **Outros**: bcrypt para hash de senhas, express-session para gerenciamento de sessões.

## 🏗️ Arquitetura e Organização do Projeto

O projeto segue uma arquitetura **MVC (Model-View-Controller)** adaptada para aplicações web, promovendo separação de responsabilidades e manutenibilidade:

- **`src/`**: Código fonte principal.
  - **`app.js`**: Configuração central da aplicação Express.
  - **`server.js`**: Inicialização do servidor.
  - **`configs/`**: Configurações de banco de dados e ambiente.
  - **`controllers/`**: Lógica de negócio dividida por domínio (auth, tasks).
  - **`routes/`**: Definição de endpoints RESTful.
  - **`services/`**: Camada de serviços para operações complexas e reutilizáveis.
  - **`middlewares/`**: Middlewares customizados para autenticação, validação e segurança.
  - **`views/`**: Templates EJS para renderização de páginas.
- **`prisma/`**: Schema do banco de dados, migrações e cliente gerado.
- **`public/`**: Assets estáticos (CSS, JS, imagens).
- **`generated/`**: Cliente Prisma gerado automaticamente.

Essa estrutura facilita escalabilidade, testes unitários e colaboração em equipes.

## 📋 Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior): [Download aqui](https://nodejs.org/).
- **PostgreSQL** (versão 15 ou superior): [Download aqui](https://www.postgresql.org/download/).
- **Git**: Para clonagem e versionamento.
- **NPM** ou **Yarn**: Gerenciador de pacotes (incluído com Node.js).

## 🚀 Instalação e Execução

Siga os passos abaixo para configurar e executar o projeto localmente:

1. **Clone o repositório**:

   ```bash
   git clone https://github.com/VictorAnizauBarros/taskmanager.git
   cd taskmanager
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Configure o banco de dados**:

   - Crie um banco PostgreSQL local ou remoto.
   - Atualize o arquivo `prisma/schema.prisma` com suas credenciais de conexão (ex.: DATABASE_URL).
   - Execute as migrações:
     ```bash
     npx prisma migrate dev --name init
     ```
   - Gere o cliente Prisma:
     ```bash
     npx prisma generate
     ```

4. **Configure variáveis de ambiente** (opcional):

   - Crie um arquivo `.env` na raiz com chaves como `SESSION_SECRET`, `DATABASE_URL`, etc.

5. **Execute a aplicação**:
   ```bash
   npm start
   ```
   - Acesse em `http://localhost:3000` (porta padrão configurada em `server.js`).

Para desenvolvimento com hot-reload:

```bash
npm run dev  # Se configurado no package.json
```

## 📖 Como Usar

Após a instalação, acesse a aplicação via navegador:

1. **Registro/Login**: Crie uma conta ou faça login na página inicial.
2. **Dashboard de Tarefas**: Visualize suas tarefas existentes.
3. **Criar Tarefa**: Clique em "Nova Tarefa" e preencha título, descrição e status.
4. **Editar/Deletar**: Use os controles na lista de tarefas para modificar ou remover itens.
5. **Logout**: Encerre a sessão para segurança.

Exemplo de uso via API (se exposta):

```bash
# Listar tarefas (requer autenticação)
GET /api/tasks

# Criar tarefa
POST /api/tasks
Content-Type: application/json
{
  "title": "Estudar Node.js",
  "description": "Revisar conceitos avançados",
  "completed": false
}
```

## 🏆 Boas Práticas e Padrões Adotados

- **Versionamento Semântico**: Commits seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/) (ex.: `feat: add user authentication`).
- **Segurança**: Hash de senhas com bcrypt, validação de entrada para prevenir injeções, e middlewares de autenticação.
- **Código Limpo**: Estrutura modular, nomes descritivos, comentários em português/inglês conforme convenção.
- **Testes**: Estrutura preparada para testes unitários com Jest (adicione no futuro).
- **Documentação**: Código autoexplicativo; README detalhado para onboarding rápido.
- **Performance**: Consultas otimizadas com Prisma, cache básico em sessões.

## 🔮 Roadmap e Melhorias Futuras

- **Integração com APIs Externas**: Sincronização com calendários (Google Calendar).
- **Notificações**: E-mails ou push notifications para lembretes de tarefas.
- **Testes Automatizados**: Cobertura completa com Jest e Supertest.
- **Interface Moderna**: Migração para React ou Vue.js no frontend.
- **Deploy**: Configuração para Docker e plataformas como Heroku/Vercel.
- **Multitenancy**: Suporte a múltiplos usuários com isolamento avançado.

## 🤝 Como Contribuir

Contribuições são bem-vindas! Este é um projeto open-source e seguimos um processo colaborativo:

1. **Fork** o repositório e crie uma branch para sua feature: `git checkout -b feature/nova-funcionalidade`.
2. **Siga os padrões**: Use Conventional Commits e mantenha a estrutura MVC.
3. **Teste suas mudanças**: Execute `npm test` (quando implementado) e verifique manualmente.
4. **Abra um Pull Request**: Descreva claramente as mudanças e referencie issues relacionadas.
5. **Issues**: Reporte bugs ou sugestões na aba [Issues](https://github.com/VictorAnizauBarros/taskmanager/issues).

## 📄 Licença

Este projeto está licenciado sob a [MIT License](https://opensource.org/licenses/MIT) - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Victor Anizau Barros**

- **GitHub**: [VictorAnizauBarros](https://github.com/VictorAnizauBarros)
- **LinkedIn**: [Victor Hugo](https://linkedin.com/in/victor-hugo-anizau-barros-65a775322/)

Para dúvidas ou colaborações, entre em contato!
