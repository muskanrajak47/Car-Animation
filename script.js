document.addEventListener('DOMContentLoaded', function () {
    var audio = document.createElement('audio');
    audio.src = 'sound.mp3';
    audio.loop = true;

    // Wait for user interaction
    document.body.addEventListener('click', function () {
        audio.play().catch(function(error) {
            console.error('Audio play failed:', error);
        });
    }, { once: true }); // Only need to click once
});
