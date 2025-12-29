const questions = [
  { question: "who is the current persident of USA? ", options: ["joe biden", "Hillary clinton", "Obama", "Donald J Trump"], correct: 3 },
  { question: "What is the Capital of Germany?", options: ["Berlin", "moscow", "Delhi", "Paris"], correct: 0 },
  { question: "How many Continents are there?", options: ["6", "3", "7", "4"], correct: 2 },
  { question: "In which country Mt.Everest is situated in?", options: ["India", "Nepal", "Butan", "Tibet"], correct: 1 },
  { question: "What is the Capital of AP?", options: ["Amaravathi", "Vizag", "Vijaywada", "Kurnool"], correct: 0 },
  { question: "Who is the current world's Richest Man?", options: ["Ambani", "Arnold", "Jeff", "Elon"], correct: 3 },
  { question: "what is the capital of Italy?", options: ["Bern", "Rome", "Oslo", "Warsaw"], correct: 1 },
  { question: "Which keyword declares a variable?", options: ["var", "int", "string", "float"], correct: 0 },
  { question: "Which Country is not the founding member of BRICS?", options: ["India", "China", "South America", "Russia", "South Afirca"], correct: 2 },
  { question: "What is the Capital of Japan?", options: ["Seoul", "Tokyo", "Sydney", "None"], correct: 1 }
];

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 10;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timeEl = document.getElementById("time");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

const quizBox = document.querySelector(".quiz-container");
const resultsBox = document.querySelector(".results-container");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  timeEl.textContent = timeLeft;
  selectedOption = null;

  const q = questions[currentQ];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(btn, index);
    optionsEl.appendChild(btn);
  });

  updateProgress();
  startTimer();
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function selectAnswer(button, index) {
  if (selectedOption !== null) return;

  selectedOption = index;
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(btn => btn.classList.remove("selected"));

  button.classList.add("selected");
}

function nextQuestion() {
  clearInterval(timer);

  if (selectedOption === questions[currentQ].correct) {
    score++;
  }

  currentQ++;

  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function updateProgress() {
  const percent = (currentQ / questions.length) * 100;
  progressEl.style.width = percent + "%";
}

function showResults() {
  quizBox.classList.add("hidden");
  resultsBox.classList.remove("hidden");

  const highScore = Math.max(score, localStorage.getItem("highScore") || 0);
  localStorage.setItem("highScore", highScore);

  document.getElementById("scoreText").textContent =
    `You scored ${score} out of ${questions.length}`;

  document.getElementById("highScoreText").textContent =
    `High Score: ${highScore}`;

  const breakdown = document.getElementById("breakdown");
  breakdown.innerHTML = "";

  questions.forEach((q, i) => {
    const li = document.createElement("li");
    li.textContent = q.question;
    breakdown.appendChild(li);
  });
}

nextBtn.onclick = nextQuestion;

document.getElementById("retryBtn").onclick = () => {
  currentQ = 0;
  score = 0;
  resultsBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
};

loadQuestion();
