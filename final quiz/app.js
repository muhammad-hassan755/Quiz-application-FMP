// ✅ Firebase Config & Initialization
const firebaseConfig = {
  apiKey: "AIzaSyADN0pF5JGgeodQ-wk4EDK5QiUj4JEZt5E",
  authDomain: "quiz-app-f341b.firebaseapp.com",
  databaseURL: "https://quiz-app-f341b-default-rtdb.firebaseio.com",
  projectId: "quiz-app-f341b",
  storageBucket: "quiz-app-f341b.firebasestorage.app",
  messagingSenderId: "712466336578",
  appId: "1:712466336578:web:974f69f1966ab5d16116db"
};

firebase.initializeApp(firebaseConfig);

// =================== QUIZ DATA ===================
const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Hyper Tool Multi Language"
    ],
    correct: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "Python", "CSS", "Java"],
    correct: 2
  },
  {
    question: "What does JS stand for?",
    options: ["JavaScript", "JustScript", "JollyScript", "JavaSuper"],
    correct: 0
  },
  {
    question: "Which of these is a JavaScript framework?",
    options: ["Laravel", "Django", "React", "Flask"],
    correct: 2
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None of the above"],
    correct: 1
  }
];

// =================== DOM ELEMENTS ===================
const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("options");
const scoreText = document.getElementById("scoreText");

// =================== VARIABLES ===================
let currentQuestion = 0;
let score = 0;

// =================== EVENT LISTENERS ===================
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// ✅ Start Quiz
function startQuiz() {
  welcome.classList.add("hidden");
  quiz.classList.remove("hidden");
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

// ✅ Show Question
function showQuestion() {
  const q = quizData[currentQuestion];
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";
  nextBtn.classList.add("hidden"); // Hide Next button until answer selected

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(btn);
  });
}

// ✅ Save Answer in Firebase
function saveAnswerToDB(question, selected, correctAnswer) {
  firebase.database().ref("quizAnswers").push({
    question: question,
    selectedAnswer: selected,
    correctAnswer: correctAnswer,
    isCorrect: selected === correctAnswer,
    time: new Date().toLocaleString()
  });
}

// ✅ Save Final Score in DB
function saveFinalScore() {
  firebase.database().ref("quizScores").push({
    score: score,
    total: quizData.length,
    time: new Date().toLocaleString()
  });
}

// ✅ Select Answer
function selectAnswer(index) {
  const q = quizData[currentQuestion];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
  });

  const selectedText = q.options[index];
  const correctText = q.options[q.correct];

  saveAnswerToDB(q.question, selectedText, correctText);

  if (index === q.correct) score++;

  // ✅ Show Next button NOW
  nextBtn.classList.remove("hidden");
}

// ✅ Next Question
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// ✅ End Quiz
function endQuiz() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");
  scoreText.textContent = `Your Score: ${score} / ${quizData.length}`;
  saveFinalScore();

  Swal.fire({
    title: "Quiz Completed! 🎉",
    text: `You scored ${score} out of ${quizData.length}`,
    icon: "success",
    confirmButtonText: "OK"
  });
}

// ✅ Restart
function restartQuiz() {
  result.classList.add("hidden");
  welcome.classList.remove("hidden");
}
