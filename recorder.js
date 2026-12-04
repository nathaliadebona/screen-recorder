const escolherBtn = document.getElementById('escolher-btn');

escolherBtn.addEventListener('click', async () => {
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
    });

    gravador.start();
});