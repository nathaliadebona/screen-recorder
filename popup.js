const gravarBtn = document.getElementById('gravar-btn');

gravarBtn.addEventListener('click', () => {
    chrome.tabs.create({url: "recorder.html"});
});