// Обработка нажатия на кнопку "Accept"
document.getElementById('accept').addEventListener('click', function() {
    // Скрываем предупреждение и кнопки
    document.querySelector('.cookie-warning').classList.add('hidden');
    document.querySelector('.buttons').classList.add('hidden');

    // Показ гифки
    document.getElementById('gif-container').classList.remove('hidden');

    // Получаем элемент аудио
    const acceptSound = document.getElementById('accept-sound');

    // Воспроизведение звука
    acceptSound.play();

    // Устанавливаем повторение звука
    acceptSound.loop = true;

    // Полноэкранный режим для документа
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    } else if (document.documentElement.mozRequestFullScreen) { // Firefox
        document.documentElement.mozRequestFullScreen();
    } else if (document.documentElement.webkitRequestFullscreen) { // Chrome, Safari и Opera
        document.documentElement.webkitRequestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) { // IE/Edge
        document.documentElement.msRequestFullscreen();
    }
});

// Обработка нажатия на кнопку "Decline"
document.getElementById('decline').addEventListener('click', function() {
    // Перенаправляем на сайт Google
    window.location.href = "https://www.google.com";
});
