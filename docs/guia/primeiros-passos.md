---
title: "Primeiros passos e publicação"
---

## Publicar uma alteração

1. Abra `/admin/` no Mac ou no Windows, clique em **Iniciar sessão com GitHub** se for pedido e edite a ficha em **Conteúdos**. Se a interface estiver noutra língua, escolha **Português (Portugal)** nas definições do Sveltia.
2. Confira o texto, as ligações e, quando disponível, a pré-visualização no editor.
3. Clique em **Guardar**. O backoffice grava a alteração no GitHub e o Cloudflare Pages atualiza o site a partir daí. Se ainda estiver a ver a versão anterior, aguarde a conclusão da publicação e recarregue a página.

O site utiliza a fonte **Inter** em todas as páginas. Os textos secundários usam um peso regular ou médio para facilitar a leitura. As definições de tamanho do menu e dos destaques continuam disponíveis nas respetivas fichas.

## Manter este guia atualizado

Quando mudar um campo ou a forma como um conteúdo aparece no site, atualize aqui as instruções da secção correspondente. Se alterar uma recomendação de imagem, atualize também a nota junto ao campo de carregamento em `public/admin/config.yml`.

Para acrescentar uma página editorial ao site, coloque o componente em `src/components/pages/<nome>.astro` e use o mesmo `name` na ficha do CMS. A rota pública importa o componente; a compilação gera a rota e o registo de pré-visualização. O componente usa `PageSections.astro` com as secções do ficheiro JSON da página e encaminha a opção `preview`. Os tipos base são partilhados e os tipos específicos ficam em `SpecialPageSection.astro`.
