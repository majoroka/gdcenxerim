# GDC Enxerim

Site estático em Astro para o Grupo Desportivo e Cultural do Enxerim, com conteúdos editáveis no Decap CMS e uma API independente em Cloudflare Workers + D1 para contas de sócios/adeptos.

## Estrutura

- `src/` — site Astro e páginas públicas.
- `src/content/` — conteúdo Markdown editável pelo CMS.
- `public/admin/` — configuração e interface do Decap CMS.
- `backend/` — Worker, migrações D1 e configuração de deploy.

## Desenvolvimento local

1. Instale dependências: `npm install`.
2. Copie `.env.example` para `.env`.
3. Inicie o site: `npm run dev`.
4. Noutra consola, execute `npm run worker:dev` para a API local. A base D1 local é criada automaticamente pelo Wrangler.

## Conteúdos e backoffice

O administrador acede a `/admin/`. O Decap CMS grava diretamente no repositório GitHub as notícias, eventos, páginas do site, patrocinadores e restantes conteúdos configurados.

As instruções de edição e as recomendações de imagens estão em **Documentação → Guia de edição** e no [ficheiro do guia](docs/guia-backoffice.md). Atualize a secção correspondente do guia quando alterar um campo, uma pré-visualização ou a forma como um conteúdo é publicado.

O Worker inclui o OAuth proxy compatível com Decap (`/auth` e `/callback`). Para o ativar, crie uma OAuth App no GitHub com a callback URL `https://<worker>.workers.dev/callback`, defina os segredos `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` no Worker e atualize `base_url` em `public/admin/config.yml` com esse URL. Esta intervenção é necessária porque o GitHub OAuth não permite que um site estático guarde com segurança o segredo do cliente.

## Deploy do frontend — Cloudflare Pages

1. No Cloudflare Pages, crie um projeto ligado ao repositório GitHub.
2. Defina o comando de build como `npm run build` e o diretório de saída como `dist`.
3. Adicione a variável `PUBLIC_API_URL` com o URL do Worker publicado, por exemplo `https://gdc-enxerim-api.<conta>.workers.dev`.
4. Faça deploy. Cada alteração no ramo principal gera uma nova publicação.

## Deploy da API e D1

1. Autentique-se: `npx wrangler login`.
2. Crie a base: `npx wrangler d1 create gdc-enxerim`.
3. Copie o `database_id` devolvido para `backend/wrangler.jsonc`.
4. Aplique o esquema: `npx wrangler d1 migrations apply gdc-enxerim --remote --config backend/wrangler.jsonc`.
5. No mesmo ficheiro, substitua `CORS_ORIGIN` pelo domínio final do Pages.
6. Publique a API: `npm run worker:deploy`.
7. Para o CMS, execute `npx wrangler secret put GITHUB_CLIENT_ID --config backend/wrangler.jsonc` e `npx wrangler secret put GITHUB_CLIENT_SECRET --config backend/wrangler.jsonc`.

O Worker usa PBKDF2 SHA-256 com 310 000 iterações, sal aleatório por utilizador e cookies de sessão `HttpOnly`, `Secure` e `SameSite=Lax`. Nunca guarda palavras-passe em texto simples.

> Antes de abrir o site ao público, substitua os contactos, morada, ligações sociais, horários e conteúdos de exemplo pelos dados oficiais do clube.
