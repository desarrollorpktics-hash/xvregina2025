// Música
const audio = new Audio("https://www.bensound.com/bensound-music/bensound-sunny.mp3");
document.getElementById("playMusic").addEventListener("click", () => {
  audio.play();
});

// Cuenta regresiva con animación de rebote
const countdown = document.getElementById("countdown");
const targetDate = new Date("Nov 15, 2025 17:00:00").getTime();
let previousValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };

const interval = setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    clearInterval(interval);
    countdown.innerHTML = "¡Hoy es el gran día!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdown.innerHTML = `
    <span class="${days !== previousValues.days ? 'bounce' : ''}">${days}<small>DÍAS</small></span>
    <span class="${hours !== previousValues.hours ? 'bounce' : ''}">${hours}<small>HRS</small></span>
    <span class="${minutes !== previousValues.minutes ? 'bounce' : ''}">${minutes}<small>MIN</small></span>
    <span class="${seconds !== previousValues.seconds ? 'bounce' : ''}">${seconds}<small>SEG</small></span>
  `;

  previousValues = { days, hours, minutes, seconds };
}, 1000);
// Mostrar y ocultar formulario
const showFormBtn = document.getElementById("showFormBtn");
const confirmForm = document.getElementById("confirmForm");

showFormBtn.addEventListener("click", () => {
  confirmForm.classList.toggle("hidden");

  // Cambiar el texto del botón al mostrar/ocultar
  if (!confirmForm.classList.contains("hidden")) {
    showFormBtn.textContent = "Cerrar formulario ❌";
  } else {
    showFormBtn.textContent = "Confirmar asistencia 💌";
  }
});
