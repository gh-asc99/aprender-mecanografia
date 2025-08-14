const quoteElement = document.getElementById("quote");
const inputElement = document.getElementById("input");
const timerElement = document.getElementById("timer");
const speedElement = document.getElementById("speed");
const errorsElement = document.getElementById("errors");
const restartButton = document.getElementById("restart");

const changeQuoteButton = document.getElementById("changeQuote");

let frases = [
  "Cree en ti mismo y en todo lo que eres.",
  "No limites tus desafíos, desafía tus límites.",
  "La práctica constante mejora la velocidad y precisión.",
  "La única forma de hacer un gran trabajo es amar lo que haces.",
  "La paciencia y la persistencia son claves para aprender.",
  "No tengas miedo de fallar, ten miedo de no intentarlo.",
  "Cada día es una nueva oportunidad para brillar.",
  "Hazlo o no lo hagas, pero no lo intentes.",
  "La vida es como una caja de bombones, nunca sabes lo que te va a tocar."
];

let currentQuote = "";
let timer = 0;
let timerInterval = null;
let errors = 0;
let started = false;

function loadNewQuote() {
  currentQuote = frases[Math.floor(Math.random() * frases.length)];
  quoteElement.innerHTML = currentQuote
    .split("")
    .map(letter => `<span>${letter}</span>`)
    .join("");
  inputElement.value = "";
  resetStats();
}

function resetStats() {
  clearInterval(timerInterval);
  timer = 0;
  errors = 0;
  started = false;
  timerElement.textContent = "0s";
  speedElement.textContent = "0 PPM";
  errorsElement.textContent = "0";
}

function startTimer() {
  timerInterval = setInterval(() => {
    timer++;
    timerElement.textContent = `${timer}s`;
    updateSpeed();
  }, 1000);
}

function updateSpeed() {
  let words = inputElement.value.trim().split(/\s+/).filter(w => w.length > 0).length;
  let ppm = timer > 0 ? Math.round((words / timer) * 60) : 0;
  speedElement.textContent = `${ppm} PPM`;
}

function checkInput() {
  const inputArray = inputElement.value.split("");
  const quoteSpanArray = quoteElement.querySelectorAll("span");

  errors = 0;

  quoteSpanArray.forEach((charSpan, index) => {
    let typedChar = inputArray[index];

    if (typedChar == null) {
      charSpan.classList.remove("correct", "incorrect");
    } else if (typedChar === charSpan.textContent) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
    } else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");
      errors++;
    }
  });

  errorsElement.textContent = errors;

  if (inputElement.value === currentQuote) {
    clearInterval(timerInterval);
  }
}

inputElement.addEventListener("input", () => {
  if (!started) {
    startTimer();
    started = true;
  }
  checkInput();
});

restartButton.addEventListener("click", () => {
  inputElement.value = "";
  resetStats();
});

changeQuoteButton.addEventListener("click", () => {
  loadNewQuote();
});

loadNewQuote();
