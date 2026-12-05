# RetroRec 📼

Uma extensão do Chrome para gravar a tela, com ou sem a sua voz: a pessoa escolhe uma aba, uma janela ou um monitor, grava e o vídeo é baixado automaticamente. O visual é inspirado em filmadoras antigas.

Pensado e construído como projeto de aprendizado, com HTML, CSS e JavaScript puro (sem frameworks) e Manifest V3.

## Funcionalidades

- Popup que funciona como um controle remoto: o botão "Gravar" abre a página de gravação em uma nova aba
- Escolha do que gravar pela janela do próprio Chrome: aba, janela ou tela inteira (inclusive com mais de um monitor)
- Gravação com a voz pelo microfone ou sem áudio, conforme a opção "Gravar com microfone" (marcada por padrão)
- Passo a passo curto na própria página de gravação
- Avisos na tela quando o vídeo é baixado ou quando a gravação não consegue começar
- Se a gravação falhar, o compartilhamento de tela é encerrado
- Indicador "REC" que pisca enquanto a gravação acontece
- Parar pelo botão da página ou pela barra de compartilhamento do Chrome
- Download automático do vídeo em `.webm` ao final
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
5. O arquivo `retrorec.webm` vai para a pasta de downloads. Para assistir, arraste o arquivo para uma aba do Chrome.

## Limitações

- O único áudio gravado é o do microfone: o som do computador ainda não é gravado
- Com a opção do microfone marcada, a gravação não começa sem a permissão de uso
- Em alguns players, o `.webm` gerado pode não mostrar a duração nem permitir avançar o vídeo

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
recorder.js       Captura, gravação e download
style.css         Estilos do popup e da página, com cores e fonte em variáveis
icons/            Ícones em 16, 48 e 128 px
```

## Roadmap

Funcionalidades planejadas, ainda não implementadas:

- Misturar a voz com o som do computador
- Pré-visualizar o vídeo e cortar o início e o fim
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

## Licença

[MIT](LICENSE)

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona). Portfólio: [nathaliadebona.github.io/portfolio](https://nathaliadebona.github.io/portfolio/).
