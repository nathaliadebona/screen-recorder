const escolherBtn = document.getElementById('escolher-btn');

escolherBtn.addEventListener('click', async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
    });

    console.log(stream);
});