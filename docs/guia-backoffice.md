---
title: Guia de edição do backoffice
---

## Publicar uma alteração

1. Abra `/admin/` no Mac ou no Windows, clique em **Iniciar sessão com GitHub** se for pedido e edite a ficha em **Conteúdos**. Se a interface estiver noutra língua, escolha **Português (Portugal)** nas definições do Sveltia.
2. Confira o texto, as ligações e, quando disponível, a pré-visualização no editor.
3. Clique em **Guardar**. O backoffice grava a alteração no GitHub e o Cloudflare Pages atualiza o site a partir daí. Se ainda estiver a ver a versão anterior, aguarde a conclusão da publicação e recarregue a página.

O site utiliza a fonte **Inter** em todas as páginas. Os textos secundários usam um peso regular ou médio para facilitar a leitura. As definições de tamanho do menu e dos destaques continuam disponíveis nas respetivas fichas.

## HOME — secções e heros

Abra **HOME → HOME — secções e heros**. Nesta ficha pode expandir cada secção, arrastá-la para mudar a ordem, adicionar uma nova ou desligar **Mostrar** para a ocultar sem perder os seus dados. Remover uma secção elimina a sua configuração; as notícias e as imagens utilizadas não são eliminadas. O cabeçalho e o rodapé continuam independentes, nas respetivas áreas.

Use **Adicionar Secções** para escolher entre **Destaques / Heros**, **Últimas notícias**, **Lista de ligações**, **Faixa de chamada** e **Texto e imagem**. Na secção de texto e imagem pode escrever um título e texto, escolher uma imagem opcional, o respetivo texto alternativo e a sua posição no computador, e acrescentar um botão com ligação opcional. No telemóvel os elementos ficam empilhados. Recomenda-se uma imagem de **1200 × 900 px** em WebP ou JPG, idealmente até 300 KB; a imagem é apresentada inteira.

Em **Últimas notícias**, edite o título e o subtítulo. As notícias são criadas em **Páginas do site → Todas as notícias → Artigos** e a secção mostra até quatro das mais recentes. Pode mover ou ocultar a secção sem alterar as notícias.

Em **Destaques / Heros**, expanda **Heros** para editar os slides existentes ou adicionar outro. Cada hero tem título, texto curto, imagem para computador, texto do botão e ligação. Use, por exemplo, `/eventos` para ligar à agenda. Arraste os heros para os ordenar; desligue **Mostrar hero** para ocultar apenas um, ou **Mostrar** para ocultar toda a secção.

Compare o recorte e a leitura do texto nas vistas **Computador** e **Telemóvel** antes de guardar. Se escolher uma imagem para telemóvel, só muda a vista **Telemóvel**. Se a remover, essa vista volta a usar a imagem do computador. Não precisa de alterar os destaques já publicados.

- **Imagem para computador (obrigatória):** para novas composições, recomendamos **1920 × 900 px**. As imagens existentes de 2400 × 1350 px continuam válidas. Prefira WebP, com cerca de 400 KB (referência máxima: 700 KB). Coloque o assunto principal mais à direita para deixar o texto legível à esquerda.
- **Imagem para telemóvel (opcional):** recomendamos **1080 × 1800 px**, em **WebP ou JPG**. Procure ficar perto dos **300 KB** sem perder qualidade; é uma referência, não um limite obrigatório. Também pode usar 1080 × 1350 px, com mais recorte lateral em ecrãs estreitos. Deixe margem à volta do assunto principal. Esta versão é usada em ecrãs até 760 px de largura; se o campo estiver vazio, usa-se a imagem do computador.
- **Apresentação:** escolha **Computador** ou **Telemóvel** para editar as respetivas definições de imagem e texto. Em **Imagem**, escolha **Preencher** (pode recortar) ou **Mostrar inteira** (pode deixar margens escuras). Em **Texto**, escolha posição vertical e alinhamento, e ajuste o tamanho do título e do texto em píxeis. Deixe os tamanhos vazios para usar a dimensão automática.
- **Usar as definições do computador:** nos destaques novos, esta opção está ativa para telemóvel. A imagem para telemóvel continua independente; os tamanhos de texto herdados são limitados para caber no ecrã pequeno. Desative-a para definir as opções de telemóvel separadamente. Ao voltar a ativá-la, as opções independentes ficam guardadas e regressam quando a desativar. Os destaques existentes mantêm as definições anteriores.

Escreva títulos e datas nos campos de texto do slide, em vez de os incorporar na fotografia, para continuarem legíveis nos dois enquadramentos.

Na pré-visualização da ficha HOME, escolha o hero pelos botões apresentados e alterne entre **Computador** e **Telemóvel**. Os textos, imagens, apresentação, ordem e visibilidade das secções e dos heros acompanham as alterações antes de guardar. O cabeçalho, o rodapé e os conteúdos da coleção Notícias mostram a última versão publicada. Depois de guardar, aguarde a publicação do site para ver o resultado público.

## Cabeçalho

Em **Cabeçalho → Identidade do clube**, edite o logótipo, o nome, o lema e o subtítulo opcional. Compare as vistas **Computador** e **Telemóvel** enquanto edita.

- **Tema do cabeçalho:** escolha **Escuro** (predefinido) ou **Claro**. No tema claro, o cabeçalho e o menu de telemóvel ficam brancos, com texto e logótipo a preto. A mudança aparece de imediato nas duas pré-visualizações; depois de publicada, aplica-se ao cabeçalho de todas as páginas. Não precisa de carregar outro logótipo: o ficheiro original e os tamanhos mantêm-se.
- **Logótipo:** use PNG ou WebP com fundo transparente. Cerca de 512 px no lado maior é suficiente. Mantenha as proporções originais e corte as margens transparentes excessivas. Aponte para menos de 150 KB.
- **Tamanho no site:** ajuste o espaço do logótipo de 24 a 120 px no computador e de 24 a 56 px no telemóvel. Cada campo usa 40 px quando fica vazio. O cabeçalho de computador cresce para acomodar a imagem.
- **Nome e lema:** escolha o peso de cada um entre **Normal**, **Médio**, **Seminegrito** e **Negrito**. Pode definir tamanhos diferentes para computador e telemóvel. Se os tamanhos ficarem vazios, o nome usa 21 px no computador e ajusta-se automaticamente à largura do telemóvel; o lema usa 11 px em ambos. No telemóvel, o tamanho do nome pode ser definido entre 10 e 28 px. O peso do lema é Normal por defeito.
- **Quebra de linha:** o nome aparece ao lado do logótipo. No computador, o menu pode passar para outra linha se necessário. No telemóvel, diminua o tamanho do nome se quiser que caiba numa linha. Um nome muito comprido, uma letra muito grande ou a ampliação da página podem ainda originar quebras para evitar cortar o texto. Ajuste o tamanho e confirme ambas as pré-visualizações.
- **Subtítulo:** terceira linha opcional, por exemplo, para a data de fundação. Se ficar vazia, mantém a apresentação anterior. Escolha o tamanho (9–24 px no computador e 9–20 px no telemóvel) e o peso **Normal**, **Médio**, **Seminegrito** ou **Negrito** separadamente em cada dispositivo. Por defeito usa 11 px no computador, 9 px no telemóvel e peso Normal. Os três textos ficam alinhados ao lado do logótipo, dentro da sua altura configurada; a letra reduz-se automaticamente quando necessário. Se o tamanho escolhido não for visível na pré-visualização, aumente o tamanho do logótipo ou diminua o das outras linhas.

- **Alinhamento do lema e subtítulo:** escolha **À esquerda** (predefinido) ou **Centrado**. Na segunda opção, as linhas de texto partilham o mesmo eixo central, mantendo o conjunto ao lado do logótipo em computador e telemóvel. A altura do logótipo e os tamanhos e pesos configurados continuam a ser respeitados.

Em **Cabeçalho → Menu principal**, edite o texto e a ligação de cada item. Pode acrescentar, remover ou arrastar itens para mudar a ordem. Use caminhos como `/eventos` para páginas do site e endereços completos com `https://` para ligações externas. A opção **Destacar com contorno** dá ao item o estilo usado na Área reservada. Desligue **Mostrar no menu** para ocultar um item em computador e telemóvel sem o eliminar: a página continua acessível diretamente e através de outras ligações (por exemplo, as notícias na HOME). Todos os itens existentes são visíveis por defeito.

Escolha um tamanho de 14 a 22 px, o peso **Normal**, **Médio**, **Seminegrito** ou **Negrito**, e o estilo **Como está escrito**, **Maiúsculas**, **Minúsculas** ou **Primeira letra maiúscula**. O peso predefinido é **Médio**, mantendo o aspeto existente. A última opção de estilo apresenta, por exemplo, «Área reservada», mesmo que o texto original da ligação esteja todo em maiúsculas. Estas definições aplicam-se ao computador e ao telemóvel.

Em **Espaçamento dos itens**, ajuste a distância horizontal no computador (4–48 px) e vertical no menu de telemóvel (0–48 px). Os valores vazios mantêm a distância anterior: 8–12 px, adaptada à largura, e 12 px, respetivamente. No site, ao passar o rato por cima de uma ligação ou ao navegar com o teclado, o item recebe o mesmo fundo cinza claro do item ativo.

Use o painel de pré-visualização da ficha **Menu principal** para comparar as duas vistas antes de publicar. A vista de telemóvel mostra o menu aberto para poder ver todos os itens.

## Rodapé

Em **Rodapé → Texto, contactos e redes sociais**, edite o título, a frase de apresentação e os contactos. A morada, o e-mail e o telefone alimentam também a página **Contactos**: basta alterá-los uma vez.

Em **Facebook** e **Instagram**, cole o endereço completo do perfil do clube, começado por `https://`. Deixe um campo vazio para ocultar essa rede. Se ambos estiverem vazios, a secção **Siga o clube** desaparece. A ligação **Backoffice** mantém-se junto ao copyright.

Confira as vistas **Computador** e **Telemóvel** antes de guardar. Os textos, contactos e redes sociais refletem o que está a editar; a faixa **Apoios & Parceiros** mostra os dados publicados das fichas de patrocinadores em **Rodapé**.

## Notícias

Abra **Páginas do site → Todas as notícias**. Em **Apresentação da página**, edite as secções e o hero da página de arquivo. Em **Artigos**, abra uma notícia existente ou clique em **Novo** para criar outra. Ao sair da edição regressa ao respetivo índice ou lista de artigos. Use **Voltar às notícias** e **Voltar a Páginas do site** para navegar entre os níveis.

Preencha o título, a data, um resumo breve e o texto completo em **Corpo**. A página inicial mostra até quatro notícias, com a mais recente em destaque. O botão **Ler mais** abre a notícia completa, com a data, o resumo e o texto da ficha. A ligação **Ver todas as notícias** abre o arquivo completo, da notícia mais recente à mais antiga, com a miniatura à esquerda de cada notícia que tem imagem. As notícias sem imagem aparecem só com texto.

- **Imagem opcional:** 1200 × 675 px (16:9), em WebP ou JPEG, idealmente até 250 KB. A miniatura no arquivo e a imagem na notícia completa preservam toda a fotografia, incluindo ficheiros de outras proporções. Na página inicial, os cartões podem recortar a imagem para preencher o espaço. Deixe margem à volta do assunto e mantenha rostos e texto importante junto ao centro, sobretudo se a notícia ficar no cartão maior.

## Patrocinadores

Em **Rodapé → Patrocinadores**, abra uma ficha para a editar ou escolha **Novo** para acrescentar um patrocinador. Use **Voltar ao Rodapé** para regressar aos dois acessos do rodapé. Cada ficha com **Mostrar no rodapé** ativo aparece em **Apoios & Parceiros** desde que tenha um logótipo ou um nome visível. O nome, o logótipo e o endereço do site são opcionais.

Para mostrar só o logótipo, desative **Mostrar nome no rodapé**. Recomendamos que mantenha o nome na ficha: ajuda a identificá-la no backoffice e descreve o logótipo para pessoas que usam leitores de ecrã, mesmo sem aparecer no site. Se deixar o nome vazio, a ficha recebe um identificador automático e o logótipo terá uma descrição genérica. Uma ficha sem logótipo nem nome visível não aparece no rodapé.

Use **Ordem no rodapé** para ordenar as entidades: os números menores aparecem primeiro, as fichas sem número ficam no fim e os empates são ordenados por nome ou identificador. Para retirar uma entidade do rodapé sem apagar a ficha, desative **Mostrar no rodapé**.

- **Logótipo:** cerca de 512 px no lado maior, em PNG ou WebP transparente, idealmente até 150 KB. Recorte as margens transparentes desnecessárias e mantenha as proporções da marca: margens excessivas podem fazer o logótipo parecer pequeno.

## Eventos e Agenda

Em **Páginas do site → Eventos → Agenda**, abra uma ficha ou crie um evento. Preencha o nome, a data, a categoria e um resumo com o local, a hora e a informação necessária para participar. A lista pública ordena os eventos por data e mostra a categoria, o nome e o resumo. A descrição complementar fica na ficha. Os eventos individuais não têm campo de imagem. Para divulgar um evento com cartaz na página inicial, crie também um hero em **HOME → HOME — secções e heros → Destaques / Heros**.

Em **Páginas do site → Eventos → Apresentação da página**, encontrará as secções **Hero**, **Lista de eventos** e **Multimédia**. Pode alterar a ordem, ocultar as secções ou acrescentar novas. Expanda o Hero para editar o texto pequeno, o título, a descrição, as imagens, o enquadramento e o escurecimento. A imagem para computador é opcional; a recomendação é 1920 × 900 px em WebP ou JPG. Para telemóvel pode indicar outra imagem, recomendando-se 1080 × 1350 px em WebP ou JPG; se ficar vazia usa-se a do computador. Sem imagens mantém-se o fundo azul. A lista de eventos continua alimentada pelas fichas da Agenda.

O escurecimento inicial é 75%; 0 não escurece a imagem e 100 aplica o máximo. O efeito é gradual e mais intenso do lado do texto. Confira a legibilidade nas vistas de computador e telemóvel antes de guardar. Para regressar à agenda ou à lista de páginas, use as ligações de regresso apresentadas no backoffice.

## Páginas do site

Abra a ficha da página que quer atualizar. Em todas as páginas desta coleção, os blocos são geridos em **Secções**, tal como na HOME. Pode alterar os seus conteúdos, arrastar para mudar a ordem ou desligar **Mostrar** para ocultar cada secção sem a apagar. Use **Adicionar Secções** para acrescentar um hero, texto simples, texto em duas colunas, cartões, texto e imagem, faixa de chamada ou lista de ligações.

### Secções de cada página

- **O Clube:** hero, História & Missão, Órgãos Sociais e Instalações.
- **Ginástica:** hero, cartões dos escalões, horários editáveis e formulário de pré-inscrição.
- **Caça:** hero, zona de caça com mapa e próximas datas editáveis.
- **Sócios:** hero, cartões de vantagens, formulário de adesão e informação sobre quotas.
- **Contactos:** hero, contactos e formulário. A morada, o e-mail e o telefone continuam a ser editados em **Rodapé → Texto, contactos e redes sociais**.
- **Eventos → Apresentação da página:** hero, lista de eventos (alimentada pelas fichas da Agenda) e multimédia.
- **Todas as notícias → Apresentação da página:** hero e lista de notícias (alimentada pelas fichas em **Artigos**).

### Tipos de secção

- **Hero:** edite o texto pequeno, título, introdução, imagens, enquadramento e escurecimento nos campos descritos abaixo.
- **Texto simples ou em duas colunas:** altere o título e texto; separe os parágrafos com uma linha em branco e, se quiser, acrescente uma ligação.
- **Cartões:** edite individualmente cada cartão, incluindo o título e texto. Pode acrescentar, reordenar ou ocultar cartões; escolha o estilo compacto ou amplo.
- **Órgãos sociais (O Clube):** expanda a secção e escolha Direção, Assembleia Geral ou Conselho Fiscal. Dentro de **Elementos**, adicione ou edite cada nome, cargo e fotografia opcional. Arraste os elementos ou os órgãos para mudar a ordem e desligue **Mostrar** para os ocultar. A fotografia aparece à esquerda do nome, numa moldura oval branca; sem fotografia aparecem as iniciais. Recomenda-se **600 × 700 px** em WebP ou JPG, de preferência com fundo branco e margem à volta do rosto. Os ficheiros originais não são recortados nem alterados. Confirme o enquadramento nas duas vistas.
- **Texto e imagem:** escolha uma imagem opcional, o texto alternativo e a posição à esquerda ou à direita no computador. No telemóvel, os elementos ficam empilhados. Recomenda-se **1200 × 900 px** em WebP ou JPG; a imagem é apresentada inteira.
- **Faixa de chamada e lista de ligações:** utilize-as para encaminhar o visitante para outras páginas. Use caminhos como `/contactos` ou endereços externos HTTPS.

Pode escolher o fundo das secções de conteúdo. Alterne entre **Computador (1280 px)** e **Telemóvel (375 px)** para verificar o resultado antes de guardar. A ordem, visibilidade, textos, imagens e ligações das secções acompanham a edição. O cabeçalho, o rodapé e as listas automáticas mostram o conteúdo publicado. Os antigos ficheiros de páginas e de heros, incluindo o conteúdo adicional não mostrado no site, permanecem guardados como salvaguarda; para apresentar novo conteúdo, adicione uma secção.

Nos formulários pode editar os textos de apresentação e o botão de envio. Os campos e o funcionamento dos formulários permanecem inalterados; na pré-visualização não enviam dados. Os formulários, o mapa e as listas automáticas são apresentados apenas uma vez por página (a primeira secção visível de cada tipo).

### Heros das páginas

Para o fundo do hero, use os campos **Imagem do hero para computador** e, opcionalmente, **Imagem do hero para telemóvel**. Recomenda-se 1920 × 900 px no computador e 1080 × 1350 px no telemóvel, em WebP ou JPG. Se a imagem de telemóvel ficar vazia, usa-se a do computador; sem imagens, mantém-se o fundo azul.

Escolha o **Enquadramento** separadamente para computador e telemóvel. **Preencher** ocupa todo o espaço, mas pode recortar a imagem, mesmo com as dimensões recomendadas, porque a proporção do espaço varia com o ecrã. **Mostrar inteira** mostra toda a imagem, podendo deixar margens azuis. As imagens originais não são alteradas. Nas páginas existentes, a opção inicial é **Preencher**, preservando o aspeto atual; confirme ambas as vistas na pré-visualização.

Em **Escurecimento do hero (%)**, 75 é o valor inicial; 0 não escurece a imagem e 100 aplica o escurecimento máximo. O efeito é mais intenso junto ao texto e torna-se gradualmente transparente para a direita. Confirme a leitura nas pré-visualizações de computador e telemóvel, pois uma imagem clara pode precisar de maior escurecimento.

Cada ficha em **Páginas do site → Todas as notícias → Artigos** também tem imagens e escurecimento próprios para o hero. A imagem principal da notícia é independente e continua a aparecer no artigo e nas listagens como antes; não é aplicada automaticamente ao hero. Se não selecionar nenhuma imagem de hero, mantém-se o fundo azul.

Na ficha **Sócios**, os campos opcionais **IBAN** e **MB Way** estão em **Dados internos** e não são apresentados na página nem no rodapé. A página continua a encaminhar os pedidos sobre quotas para a secretaria.

Em **Caça**, o mapa continua imediatamente abaixo do texto na secção **Zona de caça e mapa**. A secção completa pode ser reordenada ou ocultada. A pré-visualização do editor mostra a planta estática; a página pública abre em satélite, com um contorno indicativo e a opção **Planta do ICNF**.

A página inicial é editada em **HOME**, separadamente das restantes páginas. Os antigos ficheiros de destaques e da página inicial são mantidos como salvaguarda; a ficha HOME é agora a origem das secções e dos heros.

## Biblioteca de imagens

Abra **Recursos** para pesquisar ficheiros pelo nome e navegar pelas pastas e subpastas. Ao editar uma ficha, abra o seletor de imagens, escolha **Recursos da coleção** ou **Recursos globais**, navegue até à imagem e clique em **Inserir**. Reutilizar uma imagem não cria uma cópia.

Para adicionar ficheiros, clique em **Carregar** na pasta pretendida em **Recursos**, ou carregue a imagem a partir da ficha para a guardar na pasta da coleção. Use nomes descritivos, com hífen entre palavras, como `convivio-verao.webp`.

Antes de eliminar um ficheiro, abra a ficha da imagem em **Recursos** e consulte **Utilizado em**. O filtro **Não utilizado nas entradas** ajuda a procurar candidatos, mas não deteta todas as referências, por exemplo as que estão no código ou em ligações diretas. Verifique-as antes de apagar. No editor, **Remover** no campo da imagem só retira a referência daquela ficha; **Eliminar** em Recursos remove o ficheiro do repositório.

Após a publicação, um ficheiro eliminado deixa de fazer parte da versão atual do site. Um ficheiro que já não seja carregado pelas páginas não acrescenta peso a essas visitas. Para reduzir o peso de uma imagem que continua em uso, comprima-a e substitua-a nas fichas relevantes.

## Manter este guia atualizado

Quando mudar um campo ou a forma como um conteúdo aparece no site, atualize aqui as instruções da secção correspondente. Se alterar uma recomendação de imagem, atualize também a nota junto ao campo de carregamento em `public/admin/config.yml`.

Para acrescentar uma página editorial ao site, coloque o componente em `src/components/pages/<nome>.astro` e use o mesmo `name` na ficha do CMS. A rota pública importa o componente; a compilação gera a rota e o registo de pré-visualização. O componente usa `PageSections.astro` com as secções do ficheiro JSON da página e encaminha a opção `preview`. Os tipos base são partilhados e os tipos específicos ficam em `SpecialPageSection.astro`.
