const escolherBtn = document.getElementById('escolher-btn');
const indicadorRec = document.getElementById('indicador-rec');

escolherBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: true
        });

        const pedacos = [];
        const gravador = new MediaRecorder(stream);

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
        });

        gravador.start();
        indicadorRec.classList.add('gravando');

    } catch (erro) {
        console.log(erro);
    }
});