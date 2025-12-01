# Setup do Banco de Dados Supabase

## Passos para Configurar

1. Acesse o SQL Editor no painel do Supabase
2. Execute o conteúdo do arquivo `supabase-schema.sql`
3. Verifique se todas as tabelas foram criadas:
   - `projects`
   - `user_profiles`
   - `blog_posts`
   - `comments`

## Políticas RLS (Row Level Security)

As políticas RLS já estão configuradas no arquivo SQL:

- **Projects**: Leitura pública, escrita apenas para autenticados
- **User Profiles**: Leitura pública, escrita apenas pelo próprio usuário
- **Blog Posts**: Leitura de posts publicados, escrita/edição apenas pelo autor
- **Comments**: Leitura pública, escrita/edição apenas pelo autor

## Variáveis de Ambiente

Configure no arquivo `.env`:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
VITE_GITHUB_USERNAME=kevinDsousa
VITE_GITHUB_TOKEN=seu_token_opcional
```

