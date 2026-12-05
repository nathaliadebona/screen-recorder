const escolherBtn = document.getElementById('escolher-btn');
const indicadorRec = document.getElementById('indicador-rec');
const pararBtn = document.getElementById('parar-btn');
const mensagem = document.getElementById('mensagem');
const usarMicrofone = document.getElementById('usar-microfone');
const previa = document.getElementById('previa');
const baixarLink = document.getElementById('baixar-link');

escolherBtn.addEventListener('click', async () => {
    mensagem.textContent = '';
    previa.hidden = true;
    baixarLink.hidden = true;

    let stream;

    try {
        stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true
        });

        let microfone;

        if (usarMicrofone.checked) {
            microfone = await navigator.mediaDevices.getUserMedia({
                audio: true
            });
        }

        const mesa = new AudioContext();
        const saida = mesa.createMediaStreamDestination();

        if (stream.getAudioTracks().length > 0) {
            const somDoComputador = mesa.createMediaStreamSource(stream);
            somDoComputador.connect(saida);
        }

        if (microfone) {
            const suaVoz = mesa.createMediaStreamSource(microfone);
            suaVoz.connect(saida);
        }

        const pedacos = [];
        const faixas = [...stream.getVideoTracks()];

        if (stream.getAudioTracks().length > 0 || microfone) {
            faixas.push(...saida.stream.getAudioTracks());
        }

        const combinado = new MediaStream(faixas);

        const gravador = new MediaRecorder(combinado);

        gravador.addEventListener('dataavailable', (event) => {
            pedacos.push(event.data);
        });

        gravador.addEventListener('stop', () => {
            const video = new Blob(pedacos, { type: 'video/webm' });
            const endereco = URL.createObjectURL(video);

            previa.src = endereco; 
            previa.hidden = false;

            baixarLink.href = endereco;
            baixarLink.hidden = false;

            indicadorRec.classList.remove('gravando');

            pararBtn.hidden = true;
            escolherBtn.hidden = false;
            usarMicrofone.disabled = false;

            if (microfone) {
                microfone.getTracks().forEach(track => track.stop());
            }

            mesa.close();
            
            mensagem.textContent = 'Gravação concluída! Clique em "Baixar vídeo" para fazer o download da gravação.';
        });

        pararBtn.addEventListener('click', () => {
            gravador.stop();
            stream.getTracks().forEach(track => track.stop());
        }, { once: true });

        stream.getVideoTracks()[0].addEventListener('ended', () => {
            pararBtn.click();
        });

        gravador.start();
        indicadorRec.classList.add('gravando');
        pararBtn.hidden = false;
        escolherBtn.hidden = true;
        usarMicrofone.disabled = true;

    } catch (erro) {
        console.log(erro);
        mensagem.textContent = 'A gravação não começou. Clique em "Escolher tela" de novo e permita o uso do microfone ou desmarque "Gravar com microfone" para gravar sem áudio.';
    
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    }
});