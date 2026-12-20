# Página do Grupo Encante — manual do Davi

Este é o site do Grupo Encante. Ele é feito só de HTML, CSS e JavaScript:
não precisa instalar nada, não tem servidor e não tem banco de dados.

## O que tem em cada arquivo

| Arquivo | Para que serve |
|---|---|
| `index.html` | O conteúdo fixo da página (textos das seções, tabelas do guia) |
| `assets/js/config.js` | **O arquivo que você edita no dia a dia**: WhatsApp, vídeos, planos, perguntas, depoimentos |
| `assets/js/app.js` | O que faz a página funcionar. Não precisa mexer |
| `assets/css/style.css` | As cores, fontes e o formato da página. Não precisa mexer |
| `imagens/` | **Onde você coloca as suas fotos e vídeos** |
| `imagens/site/` | Fotos já recortadas e usadas na página (topo, Davi, Maria Clara) |
| `imagens/icones/` | Ícones de reserva para formações sem foto |
| `assets/fotos/` | Imagem de pré-visualização do link (a que aparece no WhatsApp) |
| `assets/icones/` | O ícone que aparece na aba do navegador |

## 1. Como ver a página no computador

1. Abra a pasta `GrupoEncante-page`.
2. Dê dois cliques no arquivo `index.html`.
3. Ela abre no navegador. Depois de qualquer alteração, aperte **Ctrl + F5**
   para o navegador carregar a versão nova.

## 2. O número do WhatsApp

Já está configurado: **(84) 98805-7769**. Ele fica na linha `whatsapp:` do
arquivo `assets/js/config.js`, escrito como `"5584988057769"` (55 + DDD +
número, só dígitos). Se um dia trocar de número, é só mudar ali.

## 3. Como colocar as fotos

1. Salve a foto dentro da pasta `imagens/`.
2. Use nomes simples, sem acento e sem espaço: `grupo-cerimonia.jpg`,
   `davi.jpg`, `trompete.jpg`.
3. Abra o `assets/js/config.js` e escreva o caminho no lugar certo. Exemplos:
   - Foto do topo: `fotoTopo: "imagens/grupo-cerimonia.jpg"`
   - Foto do Davi: dentro de `quemSomos`, `foto: "imagens/davi.jpg"`
   - Foto de um plano: dentro do plano, `foto: "imagens/trompete.jpg"`
4. Salve e recarregue a página.

Dica: fotos muito grandes deixam a página lenta no 4G. O ideal é que cada
foto tenha no máximo uns 1600 pixels de largura e uns 300 KB.

## 4. Como colocar os vídeos

Os quatro cartões de **O Encante ao vivo** reproduzem vídeos hospedados no
próprio site. Só o vídeo escolhido é carregado, ao tocar na capa.

Salve o MP4 em `assets/videos/`. Na lista `videos` de `assets/js/config.js`,
preencha `titulo`, `momento`, `capa` e `arquivo` com os dados do novo vídeo.
Use um caminho como `assets/videos/entrada-da-noiva.mp4` e atualize o campo
opcional `duracao` no formato `2:04`. Prefira vídeos verticais em H.264 com
áudio AAC.

Para comprimir um vídeo grande, instale o programa **HandBrake** (gratuito) ou,
se preferir linha de comando com o ffmpeg instalado, use:

```bash
ffmpeg -i entrada-original.mp4 -vcodec libx264 -crf 28 -preset slow -vf "scale=-2:1080" -acodec aac -b:a 128k -movflags +faststart saida.mp4
```

Se ainda ficar acima de 10 MB, troque `-crf 28` por `-crf 30` (fica um pouco
menor a qualidade e bem menor o arquivo).

## 5. Galeria de casais

A seção **Nossos casais** usa a lista `galeria` de `assets/js/config.js`.
Cada foto tem um `arquivo`, uma descrição `alt` e, se quiser, uma `legenda`.
As miniaturas têm o mesmo formato. Ao tocar, a foto abre inteira. Para ocultar
a seção, deixe `galeria: []`.

**Só publique foto de casal depois que o casal autorizar** — é a mesma regra
dos depoimentos.

## 6. Como mudar formações, perguntas e depoimentos

Tudo isso está no `assets/js/config.js`, com comentário explicando cada parte.

- **Perguntas frequentes:** troque o texto de `resposta` e mude
  `provisorio: true` para `provisorio: false` quando a resposta já for a final.
- **Depoimentos:** a seção só aparece quando houver pelo menos um depoimento.
  Copie o modelo que está no comentário e cole dentro dos colchetes de
  `depoimentos: []`. Só publique com autorização do casal.
- **Formações:** ficam em três partes do config. `bases` são Essencial e
  Harmonia (etapa 1); `destaques` são Metais, Violino e Metais e violino
  (etapa 2). A faixa azul do Encante Completo usa `completo`.
  Para uma foto, use `foto` e `fotoAlt`. Para a dupla de Metais e violino
  ou a grade de seis músicos do Encante Completo, edite a lista `fotos`.
  Cada retrato tem um `arquivo` e uma descrição `alt`. Deixe os preços para o atendimento pelo WhatsApp.

## 7. Se uma alteração não aparecer no site publicado

Os navegadores guardam uma cópia dos arquivos para abrir mais rápido, e às
vezes continuam mostrando a versão antiga. Por isso o `index.html` tem um
número de versão nos endereços dos arquivos, assim:

```
<link rel="stylesheet" href="assets/css/style.css?v=6">
<script defer src="assets/js/config.js?v=6"></script>
<script defer src="assets/js/app.js?v=6"></script>
```

Quando precisar atualizar o cache, aumente os três números de versão
juntos, por exemplo de `?v=6` para `?v=7`.

## 8. Marcas de revisão

A configuração `mostrarMarcasProvisorias: false` oculta as etiquetas.
Confira também o conteúdo dos textos antes de publicar.

## 9. Como publicar no GitHub Pages (grátis)

Faça uma vez:

1. Entre em <https://github.com> e clique em **Sign up**.
2. Crie a conta com o nome de usuário **grupoencante** (se estiver livre).
   Guarde o e-mail e a senha usados.
3. Confirme o e-mail que o GitHub envia.
4. Já dentro do GitHub, clique no **+** no canto superior direito e escolha
   **New repository**.
5. Em **Repository name**, escreva exatamente `grupoencante.github.io`.
6. Deixe marcado **Public**. Não marque nada em "Add a README file".
7. Clique em **Create repository**.
8. Na página que abrir, clique em **uploading an existing file**
   (o link fica no meio do texto).
9. Abra a pasta `GrupoEncante-page` no computador, selecione **o arquivo
   `index.html` e as pastas `assets` e `imagens`** e arraste tudo para a área
   do navegador.
10. Espere terminar de enviar e clique no botão verde **Commit changes**.
11. No menu de cima do repositório, clique em **Settings** e depois, no menu
    da esquerda, em **Pages**.
12. Em **Branch**, escolha **main** e a pasta **/ (root)**. Clique em **Save**.
13. Espere de 1 a 3 minutos e recarregue a página. Vai aparecer o endereço
    **https://grupoencante.github.io**. Esse é o link para colocar na bio.

Para atualizar depois (nova foto, novo vídeo, texto novo):

1. Entre no repositório no GitHub.
2. Clique em **Add file** e depois em **Upload files**.
3. Arraste os arquivos alterados e clique em **Commit changes**.
4. Em poucos minutos o site já mostra a versão nova.

## 10. Domínio próprio (quando você quiser)

O site está pronto para receber um endereço `.com.br` do registro.br: nenhum
caminho da página depende do endereço atual. Quando você registrar o domínio,
me chame que eu explico, passo a passo, o que configurar no registro.br e na
tela **Settings → Pages** do GitHub.

## 11. Conteúdo opcional

- Arquivos MP4 para reproduzir as apresentações dentro da página
- Depoimentos, quando os casais autorizarem
