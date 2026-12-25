# ✂️ ProCorte

> Plataforma SaaS para gestão e automação de barbearias.

O **ProCorte** é uma plataforma desenvolvida para modernizar a gestão de barbearias, centralizando agendamentos, clientes, profissionais e notificações em um único sistema.

O projeto busca simplificar a rotina dos estabelecimentos, reduzir o trabalho manual e proporcionar uma melhor experiência para os clientes.

---

## 🚀 Funcionalidades

### Gestão de agendamentos
- Criação e gerenciamento de agendamentos.
- Visualização da agenda dos profissionais.
- Controle de horários disponíveis.
- Gerenciamento de cancelamentos.
- Acompanhamento de atendimentos.

### Gestão de clientes
- Cadastro de clientes.
- Histórico de agendamentos.
- Identificação de clientes recorrentes.
- Programa de fidelidade.

### Automação via WhatsApp
- Confirmação de agendamentos.
- Lembretes automáticos.
- Notificações de atendimento.
- Atualização da posição na fila.
- Comunicação entre a barbearia e seus clientes.

### Dashboard administrativo
- Visão geral do estabelecimento.
- Indicadores de desempenho.
- Gerenciamento de profissionais.
- Controle de serviços.
- Acompanhamento de agendamentos.

---

## 🛠️ Tecnologias

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Shadcn/ui

### Backend
- Node.js
- NestJS
- TypeScript
- Prisma ORM

### Banco de dados
- PostgreSQL

### Integrações
- WhatsApp
- API REST

---

## 🏗️ Arquitetura

O ProCorte utiliza uma arquitetura modular, separando as responsabilidades entre frontend, backend e serviços de integração.

```text
                ┌─────────────────────┐
                │    ProCorte Web     │
                │       Next.js       │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │    ProCorte API     │
                │       NestJS        │
                └──────────┬──────────┘
                           │
                ┌──────────┴──────────┐
                ▼                     ▼
       ┌─────────────────┐   ┌─────────────────┐
       │   PostgreSQL    │   │ WhatsApp Service│
       │   Prisma ORM    │   │   Integration   │
       └─────────────────┘   └─────────────────┘
```

### Princípios arquiteturais

- Separação de responsabilidades.
- Arquitetura modular.
- Escalabilidade.
- Reutilização de código.
- Integração entre serviços.
- Manutenibilidade.

---

## 📂 Estrutura do projeto

```text
procorte-web/
├── app/
├── components/
├── hooks/
├── lib/
├── services/
├── types/
├── public/
└── package.json
```

---

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de possuir:

- Node.js
- pnpm
- Git
- API do ProCorte em execução

---

## 💻 Executando localmente

### 1. Clone o repositório

```bash
git clone <repository-url>
```

### 2. Acesse o projeto

```bash
cd procorte-web
```

### 3. Instale as dependências

```bash
pnpm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto e configure as variáveis necessárias para integração com a API.

### 5. Inicie o servidor

```bash
pnpm dev
```

Acesse:

http://localhost:3000

---

## 📱 Design

A interface foi desenvolvida seguindo uma abordagem **Mobile First**, priorizando a experiência dos profissionais que utilizam o sistema diariamente pelo celular.

O design conta com:

- Interface minimalista.
- Tema escuro.
- Layout responsivo.
- Navegação intuitiva.
- Componentes reutilizáveis.
- Foco em usabilidade.

---

## 🎯 Objetivos do projeto

- Digitalizar a gestão de barbearias.
- Reduzir faltas por meio de lembretes automáticos.
- Automatizar processos operacionais.
- Melhorar a experiência dos clientes.
- Centralizar informações em um único sistema.
- Facilitar a tomada de decisões através de métricas.

---

## 🔮 Roadmap

- [ ] Programa de fidelidade
- [ ] Relatórios financeiros
- [ ] Gestão de comissões
- [ ] Pagamentos via Pix
- [ ] Agendamento público por QR Code
- [ ] Inteligência artificial no atendimento
- [ ] Analytics avançado
- [ ] Suporte a múltiplas unidades

---

## 👨‍💻 Autor

Desenvolvido por **Jonas**.

Backend Developer | Software Developer

---

## 📄 Licença

Consulte o responsável pelo projeto para informações sobre uso e distribuição.