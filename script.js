

// ===== ТЕМА =====
const themeBtn  = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ===== МУЗЫКА + ГРОМКОСТЬ =====
const musicBtn     = document.getElementById('musicBtn');
const musicIcon    = document.getElementById('musicIcon');
const music        = document.getElementById('bgMusic');
const volumeSlider = document.getElementById('volumeSlider');

// Восстанавливаем громкость из localStorage (по умолчанию 0.5)
const savedVolume = parseFloat(localStorage.getItem('volume'));
const initialVolume = isNaN(savedVolume) ? 0.5 : savedVolume;
music.volume = initialVolume;
volumeSlider.value = Math.round(initialVolume * 100);

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play().then(() => {
            musicBtn.classList.add('playing');
            musicIcon.textContent = '🔊';
        }).catch(err => {
            console.warn('Не удалось воспроизвести:', err);
            alert('Не удалось запустить музыку. Проверьте, что файл music/track.mp3 существует.');
        });
    } else {
        music.pause();
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🔇';
    }
});

volumeSlider.addEventListener('input', () => {
    const v = volumeSlider.value / 100;
    music.volume = v;
    localStorage.setItem('volume', v);
    // Если музыка на паузе и пользователь двигает ползунок — можно оставить как есть.
    // Если хочешь автозапуск при движении — раскомментируй:
    // if (music.paused && v > 0) musicBtn.click();
});