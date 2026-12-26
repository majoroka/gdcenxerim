---
title: "Biblioteca de imagens e galerias"
---

## Biblioteca de imagens

Abra **Recursos** para pesquisar ficheiros pelo nome e navegar pelas pastas e subpastas. Ao editar uma ficha, abra o seletor de imagens, escolha **Recursos da coleção** ou **Recursos globais**, navegue até à imagem e clique em **Inserir**. Reutilizar uma imagem não cria uma cópia.

Para adicionar ficheiros, clique em **Carregar** na pasta pretendida em **Recursos**, ou carregue a imagem a partir da ficha para a guardar na pasta da coleção. Use nomes descritivos, com hífen entre palavras, como `convivio-verao.webp`.

Antes de eliminar um ficheiro, abra a ficha da imagem em **Recursos** e consulte **Utilizado em**. O filtro **Não utilizado nas entradas** ajuda a procurar candidatos, mas não deteta todas as referências, por exemplo as que estão no código ou em ligações diretas. Verifique-as antes de apagar. No editor, **Remover** no campo da imagem só retira a referência daquela ficha; **Eliminar** em Recursos remove o ficheiro do repositório.

Após a publicação, um ficheiro eliminado deixa de fazer parte da versão atual do site. Um ficheiro que já não seja carregado pelas páginas não acrescenta peso a essas visitas. Para reduzir o peso de uma imagem que continua em uso, comprima-a e substitua-a nas fichas relevantes.

## Otimização automática

Nos campos de fotografia dos heros, notícias, secções de texto e imagem, órgãos sociais e álbuns dos saraus, use **Carregar imagem** ou **Carregar fotografias** para selecionar os originais. Também pode arrastar ficheiros para a área de carregamento. O backoffice prepara uma versão mais leve no próprio navegador, preferencialmente em WebP, e mostra a redução de peso antes de guardar. Aguarde a conclusão do processamento.

As fotografias são redimensionadas proporcionalmente, sem recorte nem ampliação. A dimensão depende do tipo de campo (consulte **Documentação → Dimensões recomendadas das imagens**). Se a conversão não for possível ou não reduzir o peso, é mantido o ficheiro original. Imagens animadas e formatos não suportados não são convertidos.

A versão otimizada conserva a data e hora de captura EXIF (`DateTimeOriginal`), quando disponíveis, para a ordenação cronológica. Os restantes metadados pessoais, como a localização GPS, não são copiados na conversão. Quando um ficheiro é mantido intacto, conserva todos os seus metadados; verifique sempre se não contém informação sensível.

Os ficheiros existentes e os originais no computador nunca são alterados. Em **Procurar**, reutilizar uma imagem já guardada não a comprime de novo nem cria uma cópia. Os logótipos, carregamentos diretos na biblioteca **Recursos** e imagens inseridas no corpo de texto mantêm o funcionamento anterior. Para beneficiar da otimização automática, carregue nos campos de fotografia das fichas.

## Saraus de ginástica

Em **Páginas do site → Ginástica → Saraus de ginástica**, abra ou crie a ficha de cada sarau. A apresentação da página continua em **Ginástica → Apresentação da página**.

Use fotografias autorizadas para publicação e remova dados de localização sensíveis antes de as carregar. Ocultar um álbum retira-o da página, mas não impede o acesso direto aos ficheiros.

1. Clique em **Novo** e indique o nome e a data do sarau **antes de carregar as fotografias**. O ano da data, e não o ano do carregamento, determina a pasta.
2. Em **Fotografias**, clique em **Carregar fotografias** para adicionar uma ou várias fotografias e aguarde a otimização automática. Ao guardar, os ficheiros novos são organizados em `uploads/saraus/ano/data-nome-do-sarau/`. Para reutilizar uma imagem, clique em **Procurar** e escolha **Recursos do campo**, **Recursos globais** ou o ano correspondente. Os ficheiros anteriores mantêm as referências originais.
3. Em **Ordem das fotografias**, escolha **Manual** para arrastar as miniaturas ou usar as setas junto a cada fotografia. Em **Automática**, aparecem primeiro as imagens com data de captura, por ordem cronológica, e depois as restantes, pelo nome do ficheiro.
4. Em **Capa**, escolha a imagem que representa o sarau. Esta escolha não altera a sequência. Se deixar o campo vazio, a primeira fotografia passa a ser a capa.
5. Confira o resultado em **Computador** e **Telemóvel**. Desligue **Mostrar álbum** para ocultar esse sarau no site ou **Mostrar** na secção para ocultar a apresentação dos álbuns na página Ginástica, mantendo o arquivo e as imagens.

**Imagens novas:** na ordem automática, a pré-visualização usa o nome do ficheiro enquanto a data de captura não estiver disponível. O site lê a data guardada na fotografia (EXIF) durante a compilação, pelo que a ordem pode mudar após a publicação.

Na biblioteca de imagens, os atalhos **Saraus · ano** são atualizados na compilação. Abra o ano e a pasta do sarau. Um ano novo que ainda não tenha o seu atalho pode ser consultado em **Ginástica** até à compilação seguinte. As fotografias que já estavam noutras pastas mantêm a sua localização original. Os caminhos das fichas existentes não precisam de ser alterados ao corrigir o nome ou a data do evento.

Na página de Ginástica aparecem três saraus recentes por defeito (configurável até seis), com acesso a **Ver todos os saraus**. No arquivo, filtre por ano ou mostre mais álbuns. Abra a ficha pública do sarau e selecione uma fotografia para a ampliar. Use as setas para navegar e **×** ou **Esc** para voltar à galeria.
