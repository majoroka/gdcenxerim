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

As instruções de edição e as recomendações de imagens estão em **Documentação**, organizadas por tema, e no [índice do guia](docs/guia-backoffice.md). Atualize a ficha correspondente quando alterar um campo, uma pré-visualização ou a forma como um conteúdo é publicado, e também a ficha **Dimensões recomendadas das imagens** quando mudar uma recomendação.

O Sveltia usa o mesmo OAuth proxy do Worker (`/auth` e `/callback`) que o Decap usava. Não é necessário voltar a configurar o GitHub ou o Worker para migrar. Para configurar um novo ambiente, crie uma OAuth App no GitHub com a callback URL `https://<worker>.workers.dev/callback`, defina os segredos `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` no Worker e atualize `base_url` em `public/admin/config.yml`.

A migração não altera os caminhos dos conteúdos ou das imagens. Depois da publicação, valide primeiro o login, a abertura de uma coleção, a biblioteca de recursos e as pré-visualizações sem guardar alterações. Se for preciso voltar ao Decap, reverta o commit da migração e publique novamente.

### Simplificação das Notícias no backoffice (concluída)

Em **Páginas do site → Todas as notícias**, encontram-se os acessos **Apresentação da página** e **Artigos**, com regresso ao índice e à lista de páginas. A organização segue o mesmo princípio de Eventos, foi validada num piloto local e preserva as fichas, imagens, datas, ligações públicas, secções e pré-visualizações existentes.

## Roadmap

### Biblioteca de imagens e galerias (implementado)

**Saraus de ginástica — arquivo implementado após validação do piloto local.** Cada sarau tem a sua ficha em **Páginas do site → Ginástica → Saraus de ginástica**. As novas imagens carregadas no campo Fotografias ficam em `public/uploads/saraus/ano/data-nome-do-sarau/`; imagens anteriores são reutilizadas pelos caminhos existentes. A compilação gera os atalhos da biblioteca por ano. A página apresenta os três álbuns recentes por defeito, com ligação ao arquivo completo e filtro por ano.

O arquivo apresenta os álbuns do mais recente para o mais antigo e permite filtrar por ano e mostrar mais álbuns. Cada sarau tem uma página própria. A capa é independente da ordem das fotografias. A ordenação pode ser manual ou automática, por data de captura (EXIF) e, na falta desta, por nome do ficheiro. A compilação lê as datas das imagens locais sem alterar os originais. A pré-visualização usa o nome dos novos ficheiros até à próxima compilação.

**Gestão de imagens:** o Sveltia permite pesquisar por nome, navegar por pastas e reutilizar imagens sem duplicar ficheiros. Antes de eliminar um ficheiro, verifique também as referências fora do CMS. Consulte [Biblioteca de imagens e galerias](docs/guia/biblioteca-imagens.md).

**Otimização automática no carregamento — implementada:** os campos de fotografia dos heros, notícias, secções, órgãos sociais e saraus preparam novas imagens localmente no navegador, de acordo com o tipo de utilização. A versão otimizada conserva a data de captura EXIF para a ordenação das galerias. Os ficheiros existentes, os logótipos, a organização das pastas e as pré-visualizações mantêm-se. Consulte [Dimensões recomendadas das imagens](docs/guia/dimensoes-imagens.md).

### Próximas etapas

- **Miniaturas e carregamento das galerias:** avaliar a geração automática de versões próprias para capas e miniaturas leves, com carregamento progressivo e imagens ajustadas ao tamanho do ecrã. As nove fotografias atualmente associadas ao XI Sarau são provisórias e de teste (cerca de 37,6 MB no total); serão substituídas pelo clube por imagens mais leves. Verificar as referências antes de remover os ficheiros substituídos.
- **Galerias de grandes saraus:** avaliar o agrupamento opcional das fotografias por sessão ou atuação, sem alterar a organização dos álbuns mais pequenos.
- **Galerias das restantes atividades e eventos:** reutilizar a organização por álbum, ano e evento validada nos saraus, adaptando-a à navegação e às necessidades de cada atividade.
- **Área de sócios e área reservada:** rever a organização das páginas, os percursos dos utilizadores e as funcionalidades de adesão, acesso e gestão de conta antes de definir as melhorias a implementar.
- **Experiência em telemóvel:** fazer uma revisão transversal da navegação, legibilidade, enquadramento das imagens, formulários e galerias, com pré-visualização e testes nos principais tamanhos de ecrã.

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
