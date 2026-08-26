// TEMA LIGHT/DARK
const html = document.documentElement;
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeBtn.textContent = next === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro';
});

// BANCO DE PERGUNTAS DO QUIZ
const questions = [
  {
    question: "Em JavaScript, a expressão <code>0 == '0'</code> retorna <code>true</code>?",
    answer: true,
    explanation: "Correto! O operador '==' realiza coerção de tipos antes de comparar."
  },
  {
    question: "CSS Grid só pode ser usado para criar layouts de uma única linha ou coluna.",
    answer: false,
    explanation: "Incorreto! O Flexbox é focado em 1D, enquanto o CSS Grid é feito para layouts 2D."
  },
  {
    question: "A palavra-chave <code>const</code> impede que um objeto seja modificado.",
    answer: false,
    explanation: "Incorreto! O <code>const</code> impede a reatribuição da variável, mas as propriedades do objeto ainda podem ser alteradas."
  }
];

let currentIndex = 0;

function loadQuestion() {
  const q = questions[currentIndex];
  document.getElementById('quiz-q').innerHTML = q.question;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('next-btn').style.display = 'none';
  
  const buttons = document.querySelectorAll('.quiz-options .quiz-btn');
  buttons.forEach(btn => btn.disabled = false);
}

function checkAnswer(userAnswer) {
  const q = questions[currentIndex];
  const feedback = document.getElementById('quiz-feedback');
  const buttons = document.querySelectorAll('.quiz-options .quiz-btn');
  
  buttons.forEach(btn => btn.disabled = true);

  if (userAnswer === q.answer) {
    feedback.textContent = `✅ ${q.explanation}`;
    feedback.className = "quiz-feedback feedback-correct";
  } else {
    feedback.textContent = `❌ ${q.explanation}`;
    feedback.className = "quiz-feedback feedback-wrong";
  }

  document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
  currentIndex = (currentIndex + 1) % questions.length;
  loadQuestion();
}

// Inicializa a primeira pergunta ao carregar a página
loadQuestion();
