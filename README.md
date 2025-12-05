# Pipelore - Sistema de Ordens de Serviço de Reparo

Sistema completo de gerenciamento de ordens de serviço de reparo em condomínios, desenvolvido com Next.js 15, React 19, TypeScript 5 e Drizzle ORM.

## 🎯 Funcionalidades

- ✅ **Cadastro de Ordens de Serviço** - Criação completa com todos os campos obrigatórios
- ✅ **Listagem Geral** - Visualização de todas as ordens cadastradas
- ✅ **Filtros por Status** - Filtro dinâmico (Aberta, Em Andamento, Concluída, Cancelada)
- ✅ **Edição** - Atualização de ordens existentes
- ✅ **Exclusão** - Remoção com modal de confirmação
- ✅ **API REST** - Endpoint especial `/api/repair-orders/late` para ordens atrasadas
- ✅ **Indicador Visual** - Destaque automático para ordens atrasadas
- ✅ **Server Actions** - Formulários otimizados com Server Actions do Next.js

## 🛠️ Stack Tecnológica

### Core
- **Next.js 15+** - Framework React com App Router
- **React 19+** - Biblioteca UI
- **TypeScript 5+** - Tipagem estática
- **Drizzle ORM** - ORM type-safe para PostgreSQL

### Estilização
- **TailwindCSS** - Framework CSS utility-first
- **Lucide React** - Ícones modernos

### Validação e Utilidades
- **Zod** - Validação de schemas
- **date-fns** - Manipulação de datas
- **clsx + tailwind-merge** - Gerenciamento de classes CSS

### Testes
- **Vitest** - Framework de testes unitários
- **Testing Library** - Testes de componentes React

### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers
- **PostgreSQL 16** - Banco de dados

## 📦 Modelo de Dados

### Tabela: `repair_orders`

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | UUID | Sim | Identificador único (gerado automaticamente) |
| `title` | VARCHAR(255) | Sim | Título da ordem de serviço |
| `description` | TEXT | Sim | Descrição detalhada do problema |
| `location` | VARCHAR(255) | Sim | Localização do reparo |
| `priority` | ENUM | Sim | Prioridade: LOW, MEDIUM, HIGH, URGENT |
| `status` | ENUM | Sim | Status: OPEN, IN_PROGRESS, COMPLETED, CANCELLED |
| `dueDate` | TIMESTAMP | Sim | Data de vencimento |
| `completedAt` | TIMESTAMP | Não | Data de conclusão (preenchido automaticamente) |
| `createdAt` | TIMESTAMP | Sim | Data de criação (automático) |
| `updatedAt` | TIMESTAMP | Sim | Data de atualização (automático) |

## 🚀 Instalação e Configuração

### Pré-requisitos

- Node.js 18+ instalado
- PostgreSQL 16+ (ou Docker)
- npm ou yarn

### 1. Clone o Repositório

```bash
git clone https://github.com/thiagocdmr/pipelore-repair-orders
cd pipelore-repair-orders
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais:

```env
# Para Docker Compose (desenvolvimento) - porta 5433
DATABASE_URL="postgresql://pipelore:pipelore_password@localhost:5433/pipelore_repair_orders"

# Para PostgreSQL local (alternativo) - porta 5432
# DATABASE_URL="postgresql://user:password@localhost:5432/pipelore_repair_orders"
```

### 4. Configure o Banco de Dados

#### Opção A: Usando Docker (Recomendado)

```bash
# Inicie apenas o PostgreSQL
docker-compose -f docker-compose.dev.yml up -d

# Aguarde o banco inicializar (cerca de 10 segundos)
```

A string de conexão será:
```
DATABASE_URL="postgresql://pipelore:pipelore_password@localhost:5433/pipelore_repair_orders"
```

#### Opção B: PostgreSQL Local

Certifique-se de ter o PostgreSQL instalado e crie o banco de dados:

```sql
CREATE DATABASE pipelore_repair_orders;
```

### 5. Execute as Migrações

```bash
# Gerar migrações
npm run db:generate

# Aplicar migrações
npm run db:migrate

# OU usar push (desenvolvimento)
npm run db:push
```

### 6. Inicie o Servidor de Desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## 🐳 Docker

### Desenvolvimento (apenas banco de dados)

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### Produção (aplicação completa)

```bash
# Build e start
docker-compose up -d

# Logs
docker-compose logs -f

# Stop
docker-compose down
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000)

## 🧪 Testes

### Executar Todos os Testes

```bash
npm test
```

### Executar com Interface Gráfica

```bash
npm run test:ui
```

### Gerar Relatório de Cobertura

```bash
npm run test:coverage
```

### Estrutura de Testes

```
src/
├── lib/__tests__/
│   ├── validations.test.ts    # Testes de validação Zod
│   └── utils.test.ts           # Testes de funções utilitárias
├── app/api/repair-orders/late/__tests__/
│   └── route.test.ts           # Testes da API REST
└── test/
    └── setup.ts                # Configuração global dos testes
```

## 📁 Estrutura do Projeto

```
pipelore-repair-orders/
├── src/
│   ├── app/                    # App Router do Next.js
│   │   ├── actions/            # Server Actions
│   │   │   └── repair-orders.ts
│   │   ├── api/                # API Routes
│   │   │   └── repair-orders/
│   │   │       └── late/
│   │   │           └── route.ts
│   │   ├── layout.tsx          # Layout raiz
│   │   ├── page.tsx            # Página inicial
│   │   └── globals.css         # Estilos globais
│   ├── components/             # Componentes React
│   │   ├── repair-order-form.tsx
│   │   ├── repair-orders-list.tsx
│   │   └── delete-confirmation-modal.tsx
│   ├── db/                     # Configuração do banco
│   │   ├── index.ts            # Cliente Drizzle
│   │   ├── schema.ts           # Schema do banco
│   │   └── migrate.ts          # Script de migração
│   ├── lib/                    # Utilitários
│   │   ├── utils.ts            # Funções auxiliares
│   │   └── validations.ts      # Schemas Zod
│   └── test/                   # Configuração de testes
│       └── setup.ts
├── drizzle/                    # Migrações geradas
├── public/                     # Arquivos estáticos
├── .env.example                # Exemplo de variáveis de ambiente
├── docker-compose.yml          # Docker Compose (produção)
├── docker-compose.dev.yml      # Docker Compose (desenvolvimento)
├── Dockerfile                  # Dockerfile da aplicação
├── drizzle.config.ts           # Configuração do Drizzle
├── next.config.js              # Configuração do Next.js
├── tailwind.config.ts          # Configuração do Tailwind
├── tsconfig.json               # Configuração do TypeScript
├── vitest.config.ts            # Configuração do Vitest
└── package.json                # Dependências e scripts
```

## 🔌 API REST

### Endpoint: Ordens Atrasadas

**GET** `/api/repair-orders/late`

Retorna todas as ordens de serviço com `dueDate` menor que a data atual e que não estão concluídas ou canceladas.

#### Exemplo de Requisição

```bash
curl http://localhost:3000/api/repair-orders/late
```

#### Exemplo de Resposta

```json
[
  {
    "id": "uuid-here",
    "title": "Reparo no elevador",
    "description": "Elevador parou de funcionar",
    "location": "Bloco A",
    "priority": "URGENT",
    "status": "IN_PROGRESS",
    "dueDate": "2024-11-30T00:00:00.000Z",
    "completedAt": null,
    "createdAt": "2024-11-25T10:00:00.000Z",
    "updatedAt": "2024-11-25T10:00:00.000Z"
  }
]
```

## 🎨 Arquitetura

### Padrões Utilizados

- **Server Components** - Componentes renderizados no servidor por padrão
- **Server Actions** - Mutações de dados sem necessidade de API Routes
- **Arquitetura Limpa** - Separação clara de responsabilidades
- **Type Safety** - Tipagem forte em toda a aplicação
- **Validação em Camadas** - Validação no frontend e backend

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento
npm run build            # Build de produção
npm run start            # Inicia servidor de produção
npm run lint             # Executa ESLint

# Banco de Dados
npm run db:generate      # Gera migrações do Drizzle
npm run db:migrate       # Executa migrações
npm run db:push          # Push direto do schema (dev)
npm run db:studio        # Abre Drizzle Studio

# Testes
npm test                 # Executa testes
npm run test:ui          # Interface gráfica dos testes
npm run test:coverage    # Relatório de cobertura
```