const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Machine Language",
    ],
    answer: 0,
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2,
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: 2,
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "#", "<!-- -->"],
    answer: 0,
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<script>", "<js>", "<javascript>", "<code>"],
    answer: 0,
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: 1,
  },
  {
    question: "Which tag is used to define an unordered list in HTML?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: 1,
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: 2,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of these"],
    answer: 3,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
    ],
    answer: 0,
  },
];

let currentQuestion = 0;
let score = 0;
let wrong = 0;
let timeLeft = 15;
let timer;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const timeDisplay = document.getElementById("time");
const progressBar = document.getElementById("progress-bar");
const themeBtn = document.getElementById("theme-btn");
const progressBox = document.getElementById("progress-box");
const summaryText = document.getElementById("summary");
const finalBtn = document.getElementById("final-btn");
const finalProgress = document.getElementById("final-progress");

function loadQuestion() {
  resetState();
  const q = questions[currentQuestion];
  questionElement.textContent = q.question;

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index);
    optionsElement.appendChild(btn);
  });

  startTimer();
  updateProgressBar();
}

function resetState() {
  clearInterval(timer);
  timeLeft = 15;
  timeDisplay.textContent = timeLeft;
  nextBtn.style.display = "none";
  optionsElement.innerHTML = "";
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      wrong++;
      nextQuestion();
    }
  }, 1000);
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score++;
  } else {
    wrong++;
  }
  clearInterval(timer);
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showProgressSummary();
  }
}

function updateProgressBar() {
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  progressBar.style.width = progress + "%";
}

function showProgressSummary() {
  quizBox.classList.add("hidden");
  progressBox.classList.remove("hidden");

  let percentage = Math.round((score / questions.length) * 100);
  summaryText.textContent = `✅ Correct: ${score} | ❌ Wrong: ${wrong} | 📊 Score: ${percentage}%`;

  finalProgress.style.width = percentage + "%";
}

finalBtn.addEventListener("click", showResult);

function showResult() {
  progressBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.textContent = `🎯 Final Score: ${score} out of ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  wrong = 0;
  resultBox.classList.add("hidden");
  progressBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

// Dark mode toggle
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Start quiz
loadQuestion();
