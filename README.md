# RetroRec 📼

Uma extensão do Chrome para gravar a tela, com ou sem a sua voz: a pessoa escolhe uma aba, uma janela ou um monitor, grava, assiste a uma prévia e decide se quer baixar o vídeo. O visual é inspirado em filmadoras antigas.

Pensado e construído como projeto de aprendizado, com HTML, CSS e JavaScript puro (sem frameworks) e Manifest V3.

## Funcionalidades

- Popup que funciona como um controle remoto: o botão "Gravar" abre a página de gravação em uma nova aba
- Escolha do que gravar pela janela do próprio Chrome: aba, janela ou tela inteira (inclusive com mais de um monitor)
- Gravação com a voz pelo microfone ou sem áudio, conforme a opção "Gravar com microfone" (marcada por padrão)
- Passo a passo curto na própria página de gravação
- Avisos na tela quando a gravação termina ou quando não consegue começar
- Se a gravação falhar, o compartilhamento de tela é encerrado
- Indicador "REC" que pisca enquanto a gravação acontece
- Parar pelo botão da página ou pela barra de compartilhamento do Chrome
- Prévia do vídeo na própria página ao terminar a gravação
- Download em `.webm` somente quando a pessoa clica em **Baixar vídeo**
- O microfone é desligado assim que a gravação termina

## Como instalar

A extensão não está publicada na Chrome Web Store, então é instalada direto da pasta:

1. Clone ou baixe este repositório.
2. No Chrome, abra `chrome://extensions`.
3. Ligue o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e escolha a pasta do projeto.

Não precisa instalar dependências.

## Como usar

1. Clique no ícone da extensão e depois em **Gravar**.
2. Na página que abrir, deixe **Gravar com microfone** marcado ou desmarque para gravar sem áudio.
3. Clique em **Escolher tela**, selecione o que quer gravar e, se pedir, permita o uso do microfone.
4. Para terminar, clique em **Parar gravação**.
5. Assista à prévia na própria página.
6. Se gostar, clique em **Baixar vídeo** para salvar o arquivo `retrorec.webm`. Para gravar de novo, clique em **Escolher tela**.

## Limitações

- O único áudio gravado é o do microfone: o som do computador ainda não é gravado
- Com a opção do microfone marcada, a gravação não começa sem a permissão de uso
- Na prévia e em alguns players, o `.webm` gerado pode não mostrar a duração nem permitir avançar o vídeo
- A prévia não fica salva: ao gravar de novo ou fechar a página, o vídeo que não foi baixado é perdido

## Tecnologias

- HTML5, CSS3 (Flexbox, variáveis CSS, `@keyframes`) e JavaScript puro (`async/await`, `try...catch`)
- Extensão do Chrome com Manifest V3 (`action`, `chrome.tabs`)
- `getDisplayMedia`, `getUserMedia`, `MediaStream` e `MediaRecorder`
- [VT323](https://fonts.google.com/specimen/VT323) (Google Fonts)

## Estrutura do projeto

```
manifest.json     Configuração da extensão
popup.html        Janela que abre pelo ícone
popup.js          Abre a página de gravação
recorder.html     Página de gravação
recorder.js       Captura, gravação, prévia e download
style.css         Estilos do popup e da página, com cores e fonte em variáveis
icons/            Ícones em 16, 48 e 128 px
```

## Roadmap

Funcionalidades planejadas, ainda não implementadas:

- Misturar a voz com o som do computador
- Cortar o início e o fim do vídeo
- Transcrever o áudio

## Prints

### Popup
O ícone abre um controle remoto com um único botão.

<img src="screenshots/popup.png" width="420" alt="Popup do RetroRec aberto pelo ícone da extensão, com o título e o botão Gravar">

### Antes de gravar

![Página de gravação com o passo a passo, a opção Gravar com microfone marcada e o botão Escolher tela](screenshots/pagina.png)

### Gravando
O "REC" pisca e o botão passa a ser o de parar.

![Página durante a gravação, com o indicador REC piscando e o botão Parar gravação](screenshots/gravando.png)

### Prévia
Ao terminar, o vídeo aparece na página, com o botão para baixar.

![Prévia do vídeo gravado em um player, com o botão Baixar vídeo e a mensagem de gravação concluída](screenshots/previa.png)

## Licença

[MIT](LICENSE)

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona). Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/).
