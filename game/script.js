const questions = [
    {
        question: 'Qual foi nosso primeiro assunto?',
        options: ['Bolsonaro', 'Bebida', 'Vilela', 'Minecraft'],
        correctIndex: 0
    },
    {
        question: 'Quem se apaixonou primeiro?',
        options: ['Alexandre', 'Guinho'],
        correctIndex: 1
    },
    {
        question: 'Quem deu o primeiro beijo?',
        options: ['Alexandre', 'Guinho'],
        correctIndex: 0
    },
    {
        question: 'Onde foi nosso primeiro encontro?',
        options: ['Boullevard', 'Minas shopping', 'Bh Shopping', 'Cursinho'],
        correctIndex: 0
    },
    {
        question: 'A quantos meses a gente se conhece?',
        options: ['6', '7', '8', '9'],
        correctIndex: 3
    }
];

const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const answersEl = document.getElementById('answers');
const scoreText = document.getElementById('scoreText');
const feedbackEl = document.getElementById('feedback');
const unlockBtn = document.getElementById('unlockBtn');
const restartBtn = document.getElementById('restartBtn');

let currentIndex = 0;
let score = 0;
let answered = false;

function updateScore() {
    scoreText.textContent = `Pontuação: ${score}`;
    if (score >= 20) {
        unlockBtn.disabled = false;
        unlockBtn.textContent = 'Liberado! Ir para o site';
        unlockBtn.classList.add('enabled');
    } else {
        unlockBtn.disabled = true;
        unlockBtn.textContent = 'Ganhe 20 pontos para liberar';
        unlockBtn.classList.remove('enabled');
    }
}

function loadQuestion() {
    answered = false;
    feedbackEl.textContent = '';
    const current = questions[currentIndex];
    questionNumber.textContent = `Pergunta ${currentIndex + 1} de ${questions.length}`;
    questionText.textContent = current.question;
    answersEl.innerHTML = '';

    current.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'button answer-button';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        answersEl.appendChild(button);
    });
}

function selectAnswer(index) {
    if (answered) return;
    answered = true;
    const current = questions[currentIndex];
    const buttons = answersEl.querySelectorAll('button');

    buttons.forEach((btn, btnIndex) => {
        btn.disabled = true;
        if (btnIndex === current.correctIndex) {
            btn.classList.add('correct');
        } else if (btnIndex === index) {
            btn.classList.add('wrong');
        }
    });

    if (index === current.correctIndex) {
        score += 5;
        feedbackEl.textContent = 'Resposta correta! +5 pontos.';
    } else {
        feedbackEl.textContent = `Errado! A resposta certa é: ${current.options[current.correctIndex]}.`;
    }

    updateScore();

    setTimeout(() => {
        currentIndex += 1;
        if (currentIndex < questions.length) {
            loadQuestion();
        } else {
            showFinalResult();
        }
    }, 900);
}

function showFinalResult() {
    questionNumber.textContent = 'Quiz finalizado';
    questionText.textContent = `Você marcou ${score} pontos de ${questions.length * 5}.`;
    answersEl.innerHTML = '<p class="final-text">Parabens amorrr! Se você atingiu 20 pontos, o botão abaixo está liberado.</p>';
    feedbackEl.textContent = '';
    unlockBtn.disabled = score < 20;
    if (score >= 20) {
        unlockBtn.textContent = 'Ir para o site liberado';
        unlockBtn.classList.add('enabled');
    }
}

unlockBtn.addEventListener('click', () => {
    if (score >= 20) {
        window.location.href = '../gamerro/main.html';
    }
});

restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    updateScore();
    loadQuestion();
});

updateScore();
loadQuestion();