# Portfólio Developer

Portfólio de desenvolvedor modular e escalável construído com React, Vite, TypeScript, Supabase e shadcn/ui.

## Tecnologias

- **React 18** com **Vite**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Magic UI**
- **Supabase** (autenticação e banco de dados)
- **React Router**
- **Zod** (validação de schemas)
- **Joi** (validação de variáveis de ambiente)
- **Framer Motion**

## Estrutura do Projeto

```
src/
├── api/                    # Camada de API
│   ├── github/            # Integração GitHub API
│   └── supabase/          # Cliente Supabase
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes shadcn/ui
│   ├── magic/            # Componentes Magic UI
│   ├── layout/           # Header, Footer, Layout
│   ├── auth/             # Componentes de autenticação
│   ├── project/          # Componentes de projetos
│   ├── blog/             # Componentes de blog
│   └── comment/          # Componentes de comentários
├── pages/                # Páginas da aplicação
├── repositories/         # Camada de repositório
├── services/             # Camada de serviço
├── schemas/              # Schemas Zod
├── hooks/                # Custom hooks
├── lib/                  # Utilitários
├── types/                # TypeScript types
└── contexts/             # React Contexts
```

## Configuração

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
VITE_GITHUB_USERNAME=kevinDsousa
VITE_GITHUB_TOKEN=seu_token_github_opcional
```

### 3. Configurar banco de dados Supabase

Execute o arquivo `supabase-schema.sql` no SQL Editor do Supabase para criar as tabelas e políticas RLS.

### 4. Executar o projeto

```bash
pnpm dev
```

## Funcionalidades

- ✅ Autenticação com Supabase
- ✅ Integração com GitHub API
- ✅ Sistema de projetos
- ✅ Blog/Trajetória
- ✅ Sistema de comentários
- ✅ Dark mode com persistência
- ✅ Design responsivo
- ✅ Componentes animados com Magic UI

## Scripts

- `pnpm dev` - Inicia o servidor de desenvolvimento
- `pnpm build` - Cria build de produção
- `pnpm preview` - Preview do build de produção
- `pnpm lint` - Executa o linter
