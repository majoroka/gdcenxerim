---
title: Guia de edição do backoffice
---

## Publicar uma alteração

1. Abra `/admin/` no Mac ou no Windows, clique em **Iniciar sessão com GitHub** se for pedido e edite a ficha em **Conteúdos**. Se a interface estiver noutra língua, escolha **Português (Portugal)** nas definições do Sveltia.
2. Confira o texto, as ligações e, quando disponível, a pré-visualização no editor.
3. Clique em **Guardar**. O backoffice grava a alteração no GitHub e o Cloudflare Pages atualiza o site a partir daí. Se ainda estiver a ver a versão anterior, aguarde a conclusão da publicação e recarregue a página.

O site utiliza a fonte **Inter** em todas as páginas. Os textos secundários usam um peso regular ou médio para facilitar a leitura. As definições de tamanho do menu e dos destaques continuam disponíveis nas respetivas fichas.

## Destaques da Home

Cada ficha corresponde a um slide. Preencha o título, um texto curto, a imagem para computador, o texto do botão e a respetiva ligação. Use, por exemplo, `/eventos` para ligar à agenda.

Compare o recorte e a leitura do texto nas vistas **Computador** e **Telemóvel** antes de guardar. Se escolher uma imagem para telemóvel, só muda a vista **Telemóvel**. Se a remover, essa vista volta a usar a imagem do computador. Não precisa de alterar os destaques já publicados.

- **Ordem:** use números diferentes para os slides. O menor aparece primeiro.
- **Ativo:** desligue para ocultar o slide e guardar o conteúdo para mais tarde. A lista indica o estado junto ao título.
- **Imagem para computador (obrigatória):** para novas composições, recomendamos **1920 × 900 px**. As imagens existentes de 2400 × 1350 px continuam válidas. Prefira WebP, com cerca de 400 KB (referência máxima: 700 KB). Coloque o assunto principal mais à direita para deixar o texto legível à esquerda.
- **Imagem para telemóvel (opcional):** recomendamos **1080 × 1800 px**, em **WebP ou JPG**. Procure ficar perto dos **300 KB** sem perder qualidade; é uma referência, não um limite obrigatório. Também pode usar 1080 × 1350 px, com mais recorte lateral em ecrãs estreitos. Deixe margem à volta do assunto principal. Esta versão é usada em ecrãs até 760 px de largura; se o campo estiver vazio, usa-se a imagem do computador.
- **Apresentação:** escolha **Computador** ou **Telemóvel** para editar as respetivas definições de imagem e texto. Em **Imagem**, escolha **Preencher** (pode recortar) ou **Mostrar inteira** (pode deixar margens escuras). Em **Texto**, escolha posição vertical e alinhamento, e ajuste o tamanho do título e do texto em píxeis. Deixe os tamanhos vazios para usar a dimensão automática.
- **Usar as definições do computador:** nos destaques novos, esta opção está ativa para telemóvel. A imagem para telemóvel continua independente; os tamanhos de texto herdados são limitados para caber no ecrã pequeno. Desative-a para definir as opções de telemóvel separadamente. Ao voltar a ativá-la, as opções independentes ficam guardadas e regressam quando a desativar. Os destaques existentes mantêm as definições anteriores.

Escreva títulos e datas nos campos de texto do slide, em vez de os incorporar na fotografia, para continuarem legíveis nos dois enquadramentos.

Para mudar um slide, abra a sua ficha em **Destaques da Home** e altere **Título**, **Texto** e **Texto do botão**. A pré-visualização dessa ficha acompanha as alterações antes de guardar. Os campos antigos em **Páginas do site → Página inicial** não alteram os slides; a pré-visualização dessa página mostra os destaques da última publicação. Depois de guardar, aguarde a publicação do site para ver o resultado público.

## Identidade do clube

Em **Cabeçalho**, edite o logótipo, o nome e o lema. Compare as vistas **Computador** e **Telemóvel** enquanto edita.

- **Tema do cabeçalho:** escolha **Escuro** (predefinido) ou **Claro**. No tema claro, o cabeçalho e o menu de telemóvel ficam brancos, com texto e logótipo a preto. A mudança aparece de imediato nas duas pré-visualizações; depois de publicada, aplica-se ao cabeçalho de todas as páginas. Não precisa de carregar outro logótipo: o ficheiro original e os tamanhos mantêm-se.
- **Logótipo:** use PNG ou WebP com fundo transparente. Cerca de 512 px no lado maior é suficiente. Mantenha as proporções originais e corte as margens transparentes excessivas. Aponte para menos de 150 KB.
- **Tamanho no site:** ajuste o espaço do logótipo de 24 a 120 px no computador e de 24 a 56 px no telemóvel. Cada campo usa 40 px quando fica vazio. O cabeçalho de computador cresce para acomodar a imagem.
- **Nome e lema:** escolha o peso de cada um entre **Normal**, **Médio**, **Seminegrito** e **Negrito**. Pode definir tamanhos diferentes para computador e telemóvel. Se os tamanhos ficarem vazios, o nome usa 21 px no computador e ajusta-se automaticamente à largura do telemóvel; o lema usa 11 px em ambos. No telemóvel, o tamanho do nome pode ser definido entre 10 e 28 px. O peso do lema é Normal por defeito.
- **Quebra de linha:** o nome aparece ao lado do logótipo. No computador, o menu pode passar para outra linha se necessário. No telemóvel, diminua o tamanho do nome se quiser que caiba numa linha. Um nome muito comprido, uma letra muito grande ou a ampliação da página podem ainda originar quebras para evitar cortar o texto. Ajuste o tamanho e confirme ambas as pré-visualizações.

Em **Menu principal**, edite o texto e a ligação de cada item. Pode acrescentar, remover ou arrastar itens para mudar a ordem. Use caminhos como `/eventos` para páginas do site e endereços completos com `https://` para ligações externas. A opção **Destacar com contorno** dá ao item o estilo usado na Área reservada.

Escolha um tamanho de 14 a 22 px, o peso **Normal**, **Médio**, **Seminegrito** ou **Negrito**, e o estilo **Como está escrito**, **Maiúsculas**, **Minúsculas** ou **Primeira letra maiúscula**. O peso predefinido é **Médio**, mantendo o aspeto existente. A última opção de estilo apresenta, por exemplo, «Área reservada», mesmo que o texto original da ligação esteja todo em maiúsculas. Estas definições aplicam-se ao computador e ao telemóvel.

Use o painel de pré-visualização da ficha **Menu principal** para comparar as duas vistas antes de publicar. A vista de telemóvel mostra o menu aberto para poder ver todos os itens.

## Rodapé

Em **Rodapé → Rodapé do site**, edite o título, a frase de apresentação e os contactos. A morada, o e-mail e o telefone alimentam também a página **Contactos**: basta alterá-los uma vez.

Em **Facebook** e **Instagram**, cole o endereço completo do perfil do clube, começado por `https://`. Deixe um campo vazio para ocultar essa rede. Se ambos estiverem vazios, a secção **Siga o clube** desaparece. A ligação **Backoffice** mantém-se junto ao copyright.

Confira as vistas **Computador** e **Telemóvel** antes de guardar. Os textos, contactos e redes sociais refletem o que está a editar; a faixa **Apoios & Parceiros** mostra os dados publicados da coleção **Patrocinadores**.

## Notícias

Preencha o título, a data, um resumo breve e o texto completo em **Corpo**. A página inicial mostra até quatro notícias, com a mais recente em destaque. O botão **Ler mais** abre a notícia completa, com a data, o resumo e o texto da ficha. A ligação **Ver todas as notícias** abre o arquivo completo, da notícia mais recente à mais antiga, com a miniatura à esquerda de cada notícia que tem imagem. As notícias sem imagem aparecem só com texto.

- **Imagem opcional:** 1200 × 675 px (16:9), em WebP ou JPEG, idealmente até 250 KB. A miniatura no arquivo e a imagem na notícia completa preservam toda a fotografia, incluindo ficheiros de outras proporções. Na página inicial, os cartões podem recortar a imagem para preencher o espaço. Deixe margem à volta do assunto e mantenha rostos e texto importante junto ao centro, sobretudo se a notícia ficar no cartão maior.

## Patrocinadores

Cada ficha com **Mostrar no rodapé** ativo aparece em **Apoios & Parceiros**. O nome é obrigatório; o logótipo e o endereço do site são opcionais. Use **Ordem no rodapé** para ordenar as entidades: os números menores aparecem primeiro, as fichas sem número ficam no fim e os empates são ordenados por nome. Para retirar uma entidade do rodapé sem apagar a ficha, desative **Mostrar no rodapé**.

- **Logótipo:** cerca de 512 px no lado maior, em PNG ou WebP transparente, idealmente até 150 KB. Mantenha as proporções da marca.

## Eventos e Agenda

Preencha o nome, a data, a categoria e um resumo com o local, a hora e a informação necessária para participar. A lista pública ordena os eventos por data e mostra a categoria, o nome e o resumo. A descrição complementar fica na ficha. Esta secção não tem campo de imagem. Para divulgar um evento com cartaz na página inicial, crie também um slide em **Destaques da Home**.

## Páginas do site

Abra a ficha da página que quer atualizar. O nome interno identifica a ficha no editor. Os campos de destaque e de secção alimentam os blocos correspondentes conforme a página. Elementos como os horários da ginástica e a composição dos órgãos sociais continuam definidos no código. As fichas não têm campos de imagem próprios.

Em **O Clube**, **Ginástica**, **Caça**, **Sócios** e **Contactos**, alterne entre **Computador** e **Telemóvel** para ver no layout da página os textos atualizados antes de guardar. Os blocos fixos mostram a versão publicada e os formulários não enviam dados na pré-visualização. **Nome interno** e **Conteúdo adicional** não aparecem nessas páginas. Em **Contactos**, o **Texto da secção** também não aparece; a morada, o e-mail e o telefone são editados em **Rodapé → Rodapé do site**.

Na ficha **Sócios**, os campos opcionais **IBAN** e **MB Way** não são apresentados na página nem no rodapé. A página continua a encaminhar os pedidos sobre quotas para a secretaria.

Em **Caça**, o mapa é um bloco fixo imediatamente abaixo do texto da zona de caça. A pré-visualização do editor mostra a planta estática; a página pública abre em satélite, com um contorno indicativo e a opção **Planta do ICNF**.

Na ficha **Página inicial**, edite o **Subtítulo de «Últimas notícias»** e alterne entre **Computador** e **Telemóvel** para ver como fica na página. Só o subtítulo muda enquanto escreve. O cabeçalho, o primeiro slide ativo e as notícias vêm da versão publicada; para pré-visualizar uma alteração a um slide antes de guardar, use **Destaques da Home**.

Os campos antigos da ficha inicial estão marcados com **não aparece no site**. Os seus valores continuam guardados, mas alterá-los não muda a página pública.

## Biblioteca de imagens

Abra **Recursos** para pesquisar ficheiros pelo nome e navegar pelas pastas e subpastas. Ao editar uma ficha, abra o seletor de imagens, escolha **Recursos da coleção** ou **Recursos globais**, navegue até à imagem e clique em **Inserir**. Reutilizar uma imagem não cria uma cópia.

Para adicionar ficheiros, clique em **Carregar** na pasta pretendida em **Recursos**, ou carregue a imagem a partir da ficha para a guardar na pasta da coleção. Use nomes descritivos, com hífen entre palavras, como `convivio-verao.webp`.

Antes de eliminar um ficheiro, abra a ficha da imagem em **Recursos** e consulte **Utilizado em**. O filtro **Não utilizado nas entradas** ajuda a procurar candidatos, mas não deteta todas as referências, por exemplo as que estão no código ou em ligações diretas. Verifique-as antes de apagar. No editor, **Remover** no campo da imagem só retira a referência daquela ficha; **Eliminar** em Recursos remove o ficheiro do repositório.

Após a publicação, um ficheiro eliminado deixa de fazer parte da versão atual do site. Um ficheiro que já não seja carregado pelas páginas não acrescenta peso a essas visitas. Para reduzir o peso de uma imagem que continua em uso, comprima-a e substitua-a nas fichas relevantes.

## Manter este guia atualizado

Quando mudar um campo ou a forma como um conteúdo aparece no site, atualize aqui as instruções da secção correspondente. Se alterar uma recomendação de imagem, atualize também a nota junto ao campo de carregamento em `public/admin/config.yml`.

Para acrescentar uma página editorial ao site, coloque o componente partilhado em `src/components/pages/<nome>.astro` e use o mesmo `name` na ficha do CMS. A rota pública importa o componente; a compilação gera a rota e o registo de pré-visualização. O componente recebe a opção `preview`, usa o layout `EditorialPage.astro` e assinala os textos editáveis com `data-preview-field` apenas nesse modo. Não é preciso criar um modelo novo em JavaScript.
