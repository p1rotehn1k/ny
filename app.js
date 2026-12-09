const envelopeWrapper = document.getElementById('envelope-wrapper');
const letter = document.getElementById('letter');
const hint = document.getElementById('hint');
const audio = document.getElementById('bg-music');
const muteBtn = document.getElementById('mute-btn');

// 1. Обработка клика по конверту
envelopeWrapper.addEventListener('click', () => {
  // Прячем конверт, показываем письмо
  envelopeWrapper.classList.add('open');
  letter.classList.add('open');
  hint.style.opacity = '0';
  
  // Включаем музыку (сработает только по клику пользователя)
  audio.volume = 0.01; // Громкость 1%
  audio.play().then(() => {
    muteBtn.textContent = '🔊'; // Меняем иконку на "звук включен"
  }).catch(err => {
    console.log('Браузер заблокировал автоплей:', err);
  });

  // Легкая вибрация на телефоне
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
});

// 2. Кнопка выключения/включения звука
muteBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // Останавливаем клик, чтобы конверт не открылся случайно
  
  if (audio.paused) {
    audio.play();
    muteBtn.textContent = '🔊';
  } else {
    audio.pause();
    muteBtn.textContent = '🔇';
  }
});

// 3. Генерация снега
function createSnow(count = 60) {
  const container = document.getElementById('snow');
  if (!container) return;
  
  const symbols = ['❄', '❅', '❆', '•'];
  
  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    
    const size = 6 + Math.random() * 14;
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 12;
    const delay = -Math.random() * duration;
    const drift = (Math.random() - 0.5) * 100;
    
    flake.style.left = `${left}%`;
    flake.style.fontSize = `${size}px`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', `${drift}px`);
    flake.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
    
    container.appendChild(flake);
  }
}

createSnow(60);