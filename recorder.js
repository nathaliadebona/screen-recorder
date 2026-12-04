const escolherBtn = document.getElementById('escolher-btn');
const indicadorRec = document.getElementById('indicador-rec');
const pararBtn = document.getElementById('parar-btn');

escolherBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true
        });

        const microfone = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        const pedacos = [];
        const combinado = new MediaStream([
            ...stream.getVideoTracks(),
            ...microfone.getAudioTracks()
        ]);
        const gravador = new MediaRecorder(combinado);

        gravador.addEventListener('dataavailable', (event) => {
            pedacos.push(event.data);
        });

        gravador.addEventListener('stop', () => {
            const video = new Blob(pedacos, { type: 'video/webm' });
            const endereco = URL.createObjectURL(video);
            const link = document.createElement('a');
            link.href = endereco;
            link.download = 'gravacao.webm';
            link.click();

            indicadorRec.classList.remove('gravando');

            pararBtn.hidden = true;
            escolherBtn.hidden = false;

            microfone.getTracks().forEach(track => track.stop());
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

    } catch (erro) {
        console.log(erro);
    }
});