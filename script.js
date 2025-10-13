const questions = [
    {
        text: "_____ libro es muy interesante.",
        options: ["Ese", "Aquel", "Este", "Esos"],
        correct: 2,
        explanation: 'Porque "Este" é o pronome demonstrativo correto para "libro" (masculino singular próximo).'
    },
    {
        text: "Mira _____ casa al final de la calle.",
        options: ["Aquella", "Esa", "Esas", "Esta"],
        correct: 3,
        explanation: 'Porque "Esta" indica uma casa próxima (feminino singular próximo).'
    },
    {
        text: "No me gusta _____ película que vimos ayer.",
        options: ["Aquella", "Esas", "Esa", "Esta"],
        correct: 2,
        explanation: 'Porque "Esa" é o pronome correto para "película" (feminino singular médio) que não está próxima.'
    },
    {
        text: "_____ zapatos son cómodos para caminar.",
        options: ["Aquellos", "Estas", "Esos", "Estos"],
        correct: 3,
        explanation: 'Porque "Estos" refere-se a sapatos próximos (masculino plural próximo).'
    },
    {
        text: "_____ árbol es el más alto del parque.",
        options: ["Ese", "Aquel", "Aquellos", "Este"],
        correct: 1,
        explanation: 'Porque "Aquel" indica um objeto distante (masculino singular distante), como a árvore.'
    },
    {
        text: "No toques _____ objetos frágiles.",
        options: ["Aquellos", "Esos", "Estas", "Esas"],
        correct: 1,
        explanation: 'Porque "Esos" refere-se a objetos frágeis próximos (masculino plural médio).'
    },
    {
        text: "_____ flores son hermosas en primavera.",
        options: ["Aquellas", "Esas", "Esos", "Estas"],
        correct: 3,
        explanation: 'Porque "Estas" refere-se a flores próximas (feminino plural próximo).'
    },
    {
        text: "Recuerda _____ lección de la semana pasada.",
        options: ["Esta", "Esa", "Aquella", "Aquellas"],
        correct: 2,
        explanation: 'Porque "Aquella" indica uma lição passada (feminino singular distante).'
    },
    {
        text: "_____ ideas son innovadoras para el proyecto.",
        options: ["Aquellas", "Esas", "Estas", "Esos"],
        correct: 2,
        explanation: 'Porque "Estas" refere-se a ideias próximas (feminino plural próximo).'
    },
    {
        text: "_____ edificio histórico está en el centro.",
        options: ["Ese", "Este", "Aquel", "Aquellos"],
        correct: 2,
        explanation: 'Porque "Aquel" indica um edifício distante (masculino singular distante).'
    }
];

let currentQuestionIndex = 0;
let score = 0;
let soundEnabled = true;
let correctStreak = 0;
let shuffledQuestions = [];

const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const nextButton = document.getElementById('next-button');
const scoreContainer = document.getElementById('score-container');
const finalScore = document.getElementById('final-score');
const bestScoreElement = document.getElementById('best-score');
const restartButton = document.getElementById('restart-button');
const startButton = document.getElementById('start-button');
const cover = document.getElementById('cover');
const tutorial = document.getElementById('tutorial');
const tutorialNextButton = document.getElementById('tutorial-next-button');
const quizContent = document.getElementById('quiz-content');
const progressBar = document.getElementById('progress');
const soundToggle = document.getElementById('sound-toggle');
const themeToggle = document.getElementById('theme-toggle');
const hintButton = document.getElementById('hint-button');
const currentScoreElement = document.getElementById('current-score');
const questionsRemainingElement = document.getElementById('questions-remaining');
const correctStreakElement = document.getElementById('correct-streak');
const videoContainer = document.getElementById('video-container');
const celebration = document.getElementById('celebration');

function playSound(correct) {
    if (!soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (correct) {
            oscillator.type = 'sine';
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.2;
        } else {
            oscillator.type = 'sawtooth';
            oscillator.frequency.value = 400;
            gainNode.gain.value = 0.1;
        }
        
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
        
        setTimeout(() => {
            oscillator.stop();
        }, 300);
    } catch (error) {
        console.log('Áudio não suportado:', error);
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function displayQuestion() {
    const question = shuffledQuestions[currentQuestionIndex];
    questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`;
    questionText.textContent = question.text;
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.className = 'option-button';
        button.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(button);
    });

    feedbackContainer.classList.add('hidden');

    const progressPercent = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';

    currentScoreElement.textContent = score;
    questionsRemainingElement.textContent = shuffledQuestions.length - currentQuestionIndex;
    correctStreakElement.textContent = correctStreak;
}

function checkAnswer(selectedIndex) {
    const question = shuffledQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-button');

    if (!feedbackContainer.classList.contains('hidden')) {
        return;
    }

    buttons.forEach((button) => {
        button.onclick = null;
    });

    buttons.forEach((button, index) => {
        button.classList.remove('correct', 'incorrect');
        button.textContent = button.textContent.replace(/ ✅| ❌/g, '');

        if (index === selectedIndex) {
            if (selectedIndex === question.correct) {
                button.classList.add('correct');
                button.textContent += ' ✅';
                playSound(true);
            } else {
                button.classList.add('incorrect');
                button.textContent += ' ❌';
                playSound(false);
            }
        } else if (index === question.correct) {
            button.classList.add('correct');
            button.textContent += ' ✅';
        }
    });

    if (selectedIndex === question.correct) {
        score++;
        correctStreak++;
        feedbackText.textContent = '¡Correcto! ¡Excelente trabajo!';
        feedbackText.style.color = 'var(--correct-color)';
    } else {
        correctStreak = 0;
        feedbackText.textContent = `Incorreto. A resposta correta é: ${question.options[question.correct]}. ${question.explanation}`;
        feedbackText.style.color = 'var(--incorrect-color)';
    }

    feedbackContainer.classList.remove('hidden');

    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        nextButton.textContent = 'Próxima Pergunta';
    } else {
        nextButton.textContent = 'Ver Resultado';
    }
}

function showScore() {
    quizContent.classList.add('hidden');
    scoreContainer.classList.remove('hidden');

    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    finalScore.textContent = `Você acertou ${score} de ${shuffledQuestions.length} perguntas (${percentage}%).`;

    videoContainer.classList.remove('hidden');

    if (percentage >= 90) {
        finalScore.textContent += ' ¡Perfecto! ¡Eres un genio!';
        celebration.classList.remove('hidden');
    } else if (percentage >= 70) {
        finalScore.textContent += ' ¡Felicidades! Você foi muito bem!';
        celebration.classList.remove('hidden');
    } else if (percentage >= 50) {
        finalScore.textContent += ' ¡Buen trabajo! Sigue practicando.';
    } else {
        finalScore.textContent += ' ¡Sigue practicando! Você pode melhorar.';
    }

    const bestScore = localStorage.getItem('bestScore');
    if (!bestScore || score > parseInt(bestScore)) {
        localStorage.setItem('bestScore', score);
        bestScoreElement.innerHTML = `<p style="color: var(--accent-color); font-weight: bold;">🎉 Novo recorde! Parabéns! 🎉</p>`;
    } else if (bestScore) {
        bestScoreElement.innerHTML = `<p>Seu melhor: ${bestScore} de ${shuffledQuestions.length}</p>`;
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    correctStreak = 0;
    scoreContainer.classList.add('hidden');
    videoContainer.classList.add('hidden');
    celebration.classList.add('hidden');
    feedbackContainer.classList.add('hidden');
    quizContent.classList.remove('hidden');
    shuffledQuestions = shuffleArray([...questions]);
    displayQuestion();
}

nextButton.onclick = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showScore();
    }
};

restartButton.onclick = restartQuiz;

startButton.onclick = () => {
    cover.classList.add('hidden');
    tutorial.classList.remove('hidden');
};

tutorialNextButton.onclick = () => {
    tutorial.classList.add('hidden');
    quizContent.classList.remove('hidden');
    shuffledQuestions = shuffleArray([...questions]);
    displayQuestion();
};

soundToggle.onclick = () => {
    soundEnabled = !soundEnabled;
    soundToggle.innerHTML = soundEnabled ? 
        '<i class="fas fa-volume-up"></i> Som' : 
        '<i class="fas fa-volume-mute"></i> Som';
};

themeToggle.onclick = () => {
    document.body.classList.toggle('light-theme');
    const isLightTheme = document.body.classList.contains('light-theme');
    themeToggle.innerHTML = isLightTheme ?
        '<i class="fas fa-moon"></i> Tema Escuro' :
        '<i class="fas fa-sun"></i> Tema Claro';

    const covers = document.querySelectorAll('.cover');
    covers.forEach(cover => {
        if (isLightTheme) {
            cover.classList.add('light-theme');
        } else {
            cover.classList.remove('light-theme');
        }
    });
};

hintButton.onclick = () => {
    alert('Dica: Considere a distância (próximo ao falante, próximo ao ouvinte, distante) e o gênero/número do substantivo.');
};


window.onload = () => {
    shuffledQuestions = shuffleArray([...questions]);
};