# GDC Enxerim

Site estático em Astro para o Grupo Desportivo e Cultural do Enxerim, com conteúdos editáveis no Sveltia CMS e uma API independente em Cloudflare Workers + D1 para contas de sócios/adeptos.

## Estrutura

- `src/` — site Astro e páginas públicas.
- `src/content/` — conteúdo Markdown editável pelo CMS.
- `public/admin/` — configuração e interface do Sveltia CMS.
- `backend/` — Worker, migrações D1 e configuração de deploy.

## Desenvolvimento local

1. Instale dependências: `npm install`.
2. Copie `.env.example` para `.env`.
3. Inicie o site: `npm run dev`.
4. Noutra consola, execute `npm run worker:dev` para a API local. A base D1 local é criada automaticamente pelo Wrangler.

### Mapa da ZCM Enxerim

Na página `/atividades/caca/#zcm-heading`, o mapa abre em **Satélite**, com uma linha indicativa sobre as imagens [OrtoSat2023 da DGT](https://smos.dgterritorio.gov.pt/cartografia-de-base), servidas por WMS. **Planta do ICNF** mostra um recorte do [despacho ICNF n.º 21769/2025](https://www.icnf.pt/api/file/doc/7c07d1ad00a2ce34#page=2), com 9 148 ha, e permanece disponível se o serviço de satélite falhar. Nas duas vistas pode ampliar, mover e repor o enquadramento.

A vista de satélite usa apenas o processo 3437 da [camada «Zonas de caça» do ICNF](https://sigservices.icnf.pt/server/rest/services/BDG/zonas_caca/MapServer/0), consultada em 4 de dezembro de 2026. O ficheiro local guarda os anéis desse polígono em WGS84. No piloto, o equivalente em EPSG:3763 media 9 810,55 ha (mais 662,55 ha do que no despacho). Por essa divergência, o traçado é apresentado como indicativo; para a delimitação oficial, consultar a planta. O mapa não substitui a sinalização no terreno.

## Conteúdos e backoffice

O administrador acede a `/admin/` num navegador no Mac ou no Windows e inicia sessão com GitHub. O Sveltia CMS grava diretamente no ramo `main` as notícias, eventos, páginas do site, patrocinadores e restantes conteúdos configurados. As vistas de computador e telemóvel no editor mostram o aspeto do site e não exigem usar o backoffice num telemóvel.

As instruções de edição e as recomendações de imagens estão em **Documentação → Guia de edição** e no [ficheiro do guia](docs/guia-backoffice.md). Atualize a secção correspondente do guia quando alterar um campo, uma pré-visualização ou a forma como um conteúdo é publicado.

O Sveltia usa o mesmo OAuth proxy do Worker (`/auth` e `/callback`) que o Decap usava. Não é necessário voltar a configurar o GitHub ou o Worker para migrar. Para configurar um novo ambiente, crie uma OAuth App no GitHub com a callback URL `https://<worker>.workers.dev/callback`, defina os segredos `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` no Worker e atualize `base_url` em `public/admin/config.yml`.

A migração não altera os caminhos dos conteúdos ou das imagens. Depois da publicação, valide primeiro o login, a abertura de uma coleção, a biblioteca de recursos e as pré-visualizações sem guardar alterações. Se for preciso voltar ao Decap, reverta o commit da migração e publique novamente.

## Roadmap — simplificação das Notícias no backoffice

**Por implementar.** Aplicar às Notícias o mesmo princípio de organização já utilizado em Eventos: reunir a configuração da página «Todas as notícias» e a gestão das fichas dos artigos num único percurso intuitivo, evitando acessos redundantes no menu lateral.

- Definir o percurso final de navegação e um regresso claro à página de origem.
- Preservar todas as fichas, imagens, datas, ligações públicas, secções e pré-visualizações em computador e telemóvel.
- Validar a organização num piloto local antes de aplicar ao backoffice.

## Roadmap — biblioteca de imagens e galerias

**Por implementar.** A migração para o Sveltia disponibiliza navegação por pastas e reutilização de imagens. A criação e a ordenação de álbuns no site continuam no roadmap.

- **Começar pelos saraus de ginástica:** organizar por ano e por evento, com um álbum por sarau. Para álbuns grandes, avaliar grupos opcionais por sessão ou atuação.
- **Ordenar a galeria pública:** mostrar primeiro os álbuns mais recentes. Em cada álbum, permitir escolher a capa e reordenar as fotografias no backoffice, sem renomear nem mover ficheiros. Usar a data da fotografia quando disponível e o nome do ficheiro como alternativa para a ordem inicial.
- **Gerir imagens no backoffice:** pesquisar e navegar por pastas, reutilizar sem duplicar e verificar as referências, incluindo as que estão fora do CMS, antes de eliminar um ficheiro.
- **Experimentar com um álbum de teste:** usar apenas imagens de exemplo para validar capa, ordem e apresentação da galeria. Nenhuma imagem existente será movida ou eliminada nesta fase.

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
