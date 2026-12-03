---
title: Guia de edição do backoffice
---

## Publicar uma alteração

1. Abra a secção do conteúdo que quer alterar e edite a ficha.
2. Confira o texto, as ligações e, quando disponível, a pré-visualização no editor.
3. Clique em **Publicar**. O backoffice guarda a alteração no GitHub e o Cloudflare Pages atualiza o site a partir daí. Se ainda estiver a ver a versão anterior, aguarde a conclusão da publicação e recarregue a página.

## Destaques da Home

Cada ficha corresponde a um slide. Preencha o título, um texto curto, a imagem de fundo, o texto do botão e a respetiva ligação. Use, por exemplo, `/eventos` para ligar à agenda.

- **Ordem:** use números diferentes para os slides. O menor aparece primeiro.
- **Ativo:** desligue para ocultar o slide e guardar o conteúdo para mais tarde. A lista indica o estado junto ao título.
- **Imagem de fundo:** 2400 × 1350 px (16:9). Prefira WebP, com cerca de 400 KB se mantiver boa qualidade. Use 700 KB como referência máxima. Deixe margem à volta do assunto principal, pois o enquadramento muda no telemóvel. Escreva títulos e datas nos campos do slide para continuarem legíveis mesmo quando a imagem é cortada.

## Identidade do clube

Em **Cabeçalho**, edite o logótipo, o nome e o lema. Pode ajustar o peso do nome e as maiúsculas do lema. Compare as vistas **Computador** e **Telemóvel** enquanto edita.

- **Logótipo:** use PNG ou WebP com fundo transparente. Cerca de 512 px no lado maior é suficiente. Mantenha as proporções originais e corte as margens transparentes excessivas. Aponte para menos de 150 KB.
- **Tamanho no site:** ajuste o espaço do logótipo de 24 a 120 px no computador e de 24 a 56 px no telemóvel. Cada campo usa 40 px quando fica vazio. O cabeçalho de computador cresce para acomodar a imagem.

Em **Menu principal**, edite o texto e a ligação de cada item. Pode acrescentar, remover ou arrastar itens para mudar a ordem. Use caminhos como `/eventos` para páginas do site e endereços completos com `https://` para ligações externas. A opção **Destacar com contorno** dá ao item o estilo usado na Área reservada.

Escolha um tamanho de 14 a 22 px e o estilo **Como está escrito**, **Maiúsculas**, **Minúsculas** ou **Primeira letra maiúscula**. A última opção apresenta, por exemplo, «Área reservada», mesmo que o texto original da ligação esteja todo em maiúsculas. O tamanho e o estilo aplicam-se ao computador e ao telemóvel.

Use o painel de pré-visualização da ficha **Menu principal** para comparar as duas vistas antes de publicar. A vista de telemóvel mostra o menu aberto para poder ver todos os itens.

## Notícias

Preencha o título, a data, um resumo breve e o texto completo em **Corpo**. A página inicial mostra até quatro notícias, com a mais recente em destaque. O botão **Ler mais** abre a notícia completa, com a data, o resumo e o texto da ficha. A ligação **Ver todas as notícias** abre o arquivo completo, da notícia mais recente à mais antiga, com a miniatura à esquerda de cada notícia que tem imagem. As notícias sem imagem aparecem só com texto.

- **Imagem opcional:** 1200 × 675 px (16:9), em WebP ou JPEG, idealmente até 250 KB. A miniatura no arquivo e a imagem na notícia completa preservam toda a fotografia, incluindo ficheiros de outras proporções. Na página inicial, os cartões podem recortar a imagem para preencher o espaço. Deixe margem à volta do assunto e mantenha rostos e texto importante junto ao centro, sobretudo se a notícia ficar no cartão maior.

## Patrocinadores

Preencha o nome oficial, carregue o logótipo e, se existir, indique o endereço completo do site do patrocinador. A coleção serve para guardar estes dados. A lista atual de apoios no rodapé é definida no código.

- **Logótipo:** cerca de 512 px no lado maior, em PNG ou WebP transparente, idealmente até 150 KB. Mantenha as proporções da marca.

## Eventos e Agenda

Preencha o nome, a data, a categoria e um resumo com o local, a hora e a informação necessária para participar. A lista pública ordena os eventos por data e mostra a categoria, o nome e o resumo. A descrição complementar fica na ficha. Esta secção não tem campo de imagem. Para divulgar um evento com cartaz na página inicial, crie também um slide em **Destaques da Home**.

## Páginas do site

Abra a ficha da página que quer atualizar. O nome interno identifica a ficha no editor. Os campos de destaque e de secção alimentam os blocos correspondentes conforme a página. Na ficha **Página inicial**, o título da secção aparece acima das notícias. O conteúdo do slider é gerido em **Destaques da Home**. Elementos como os horários da ginástica e a composição dos órgãos sociais continuam definidos no código. As fichas não têm campos de imagem próprios.

## Contactos e definições

Atualize a morada, o e-mail, o telefone e os endereços das redes sociais. A morada, o e-mail e o telefone aparecem nos contactos e no rodapé. As ligações sociais aparecem no rodapé. A página de sócios ainda encaminha as informações sobre pagamentos para a secretaria.

## Biblioteca de imagens

Para guardar uma imagem na pasta certa, abra a ficha que a vai usar e clique em **Enviar novo** no seletor de imagens. Os novos ficheiros são guardados por secção em **Notícias**, **Destaques**, **Identidade** ou **Patrocinadores**. A biblioteca geral **Mídia** dá acesso aos ficheiros antigos na pasta comum. Para voltar a usar uma dessas imagens a partir de outra pasta, copie o seu endereço público e use **Substituir com uma URL**. Use nomes descritivos, com hífen entre palavras, como `convivio-verao.webp`.

Para apagar um ficheiro, abra a biblioteca a partir da ficha da secção correspondente ou use **Mídia** para as imagens da pasta comum. Selecione o ficheiro e clique em **Excluir selecionado**. Confirme primeiro se nenhuma notícia, destaque, página ou logótipo ainda o usa. Se estiver em uso, substitua ou retire primeiro a imagem em todas as fichas que a referenciam e publique essas alterações. **Remover imagem**, no campo de uma ficha, retira apenas a ligação nessa ficha.

Após a publicação, um ficheiro eliminado deixa de fazer parte da versão atual do site. Um ficheiro que já não seja carregado pelas páginas não acrescenta peso a essas visitas. Para reduzir o peso de uma imagem que continua em uso, comprima-a e substitua-a nas fichas relevantes.

## Manter este guia atualizado

Quando mudar um campo ou a forma como um conteúdo aparece no site, atualize aqui as instruções da secção correspondente. Se alterar uma recomendação de imagem, atualize também a nota junto ao campo de carregamento em `public/admin/config.yml`.
