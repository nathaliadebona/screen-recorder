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
        console.log(pedacos);
    });

    gravador.start();
});