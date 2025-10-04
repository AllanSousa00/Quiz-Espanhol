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
    },
    {
        text: "_____ coche es rojo.",
        options: ["Este", "Aquel", "Esos", "Ese"],
        correct: 0,
        explanation: 'Porque "Este" refere-se a um carro próximo (masculino singular próximo).'
    },
    {
        text: "Mira _____ libros en la mesa.",
        options: ["Estos", "Esas", "Aquellos", "Esos"],
        correct: 3,
        explanation: 'Porque "Esos" indica livros na mesa (masculino plural médio).'
    },
    {
        text: "No me gusta _____ comida.",
        options: ["Esas", "Aquella", "Esta", "Esa"],
        correct: 3,
        explanation: 'Porque "Esa" refere-se à comida (feminino singular médio).'
    },
    {
        text: "_____ edificio es muy alto.",
        options: ["Aquel", "Ese", "Este", "Esos"],
        correct: 0,
        explanation: 'Porque "Aquel" indica um edifício distante (masculino singular distante).'
    },
    {
        text: "_____ flores huelen bien.",
        options: ["Aquellas", "Estas", "Esas", "Esos"],
        correct: 1,
        explanation: 'Porque "Estas" refere-se a flores próximas (feminino plural próximo).'
    },
    {
        text: "Recuerda _____ historia.",
        options: ["Esa", "Aquellas", "Aquella", "Esta"],
        correct: 2,
        explanation: 'Porque "Aquella" indica uma história passada (feminino singular distante).'
    },
    {
        text: "_____ niños juegan en el parque.",
        options: ["Estas", "Esas", "Esos", "Aquellos"],
        correct: 2,
        explanation: 'Porque "Esos" refere-se a crianças no parque (masculino plural médio).'
    },
    {
        text: "_____ mujer es mi profesora.",
        options: ["Esa", "Aquella", "Esta", "Esas"],
        correct: 0,
        explanation: 'Porque "Esa" indica a mulher que é a professora (feminino singular médio).'
    },
    {
        text: "_____ montañas son hermosas.",
        options: ["Aquellas", "Esas", "Estas", "Esos"],
        correct: 0,
        explanation: 'Porque "Aquellas" refere-se a montanhas distantes (feminino plural distante).'
    },
    {
        text: "_____ perro es mío.",
        options: ["Ese", "Aquel", "Esos", "Este"],
        correct: 3,
        explanation: 'Porque "Este" indica o cachorro próximo (masculino singular próximo).'
    }
];


let currentQuestionIndex = 0;
let score = 0;
let soundEnabled = true;

const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const nextButton = document.getElementById('next-button');
const scoreContainer = document.getElementById('score-container');
const finalScore = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');
const startButton = document.getElementById('start-button');
const cover = document.getElementById('cover');
const tutorial = document.getElementById('tutorial');
const tutorialNextButton = document.getElementById('tutorial-next-button');
const container = document.querySelector('.container');
const progressBar = document.getElementById('progress');
const soundToggle = document.getElementById('sound-toggle');
const themeToggle = document.getElementById('theme-toggle');

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function displayQuestion() {
    const question = questions[currentQuestionIndex];
    questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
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

    // Update progress bar
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = progressPercent + '%';

    // Add fade-in effect
    const questionContainer = document.getElementById('question-container');
    questionContainer.classList.remove('fade-in');
    setTimeout(() => questionContainer.classList.add('fade-in'), 10);
}

function playSound(correct) {
    if (!soundEnabled) return;
    const audio = new Audio(correct ? 'sounds/correct.mp3' : 'sounds/incorrect.mp3');
    audio.play();
}

function checkAnswer(selectedIndex) {
    const question = questions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-button');

    // Prevent multiple scoring for the same question
    if (!feedbackContainer.classList.contains('hidden')) {
        return; // Already answered, ignore further clicks
    }

    // Disable all buttons after one is clicked
    buttons.forEach((button) => {
        button.onclick = null;
    });

    // Find the button that matches the selected option text (to handle shuffled options)
    let selectedButtonIndex = -1;
    buttons.forEach((button, index) => {
        if (button.textContent === question.options[selectedIndex]) {
            selectedButtonIndex = index;
        }
    });

    buttons.forEach((button, index) => {
        // Remove any existing correct/incorrect classes and symbols before adding new ones
        button.classList.remove('correct', 'incorrect');
        button.textContent = button.textContent.replace(/ ✅| ❌/g, '');

        if (index === selectedButtonIndex) {
            if (selectedIndex === question.correct) {
                button.classList.add('correct');
                button.textContent += ' ✅';
            } else {
                button.classList.add('incorrect');
                button.textContent += ' ❌';
            }
        } else if (index === question.correct && selectedIndex !== question.correct) {
            button.classList.add('correct');
            button.textContent += ' ✅';
        }
    });

    if (selectedIndex === question.correct) {
        score++;
        feedbackText.textContent = '¡Correcto! ¡Excelente trabajo!';
        feedbackText.style.color = '#4CAF50';
        playSound(true);
    } else {
        feedbackText.textContent = `Incorreto. A resposta correta é: ${question.options[question.correct]}. ${question.explanation}`;
        feedbackText.style.color = '#f44336';
        playSound(false);
    }

    feedbackContainer.classList.remove('hidden');

    if (currentQuestionIndex < questions.length - 1) {
        nextButton.textContent = 'Próxima Pergunta';
    } else {
        nextButton.textContent = 'Ver Pontuação';
    }
}

function showScore() {
    scoreContainer.classList.remove('hidden');
    container.classList.add('hidden'); // Hide quiz container when showing score
    const percentage = Math.round((score / questions.length) * 100);
    finalScore.textContent = `Você acertou ${score} de ${questions.length} perguntas (${percentage}%).`;
    if (percentage >= 70) {
        finalScore.textContent += ' ¡Felicidades! Você foi muito bem!';
    } else if (percentage >= 50) {
        finalScore.textContent += ' ¡Buen trabajo! Sigue practicando para mejorar.';
    } else {
        finalScore.textContent += ' ¡Sigue practicando! Você pode melhorar.';
    }
    // Show best score from localStorage
    const bestScore = localStorage.getItem('bestScore');
    if (!bestScore || score > bestScore) {
        localStorage.setItem('bestScore', score);
        alert('Novo recorde! Parabéns!');
    }
    if (bestScore) {
        const bestScoreText = document.createElement('p');
        bestScoreText.textContent = `Seu melhor resultado: ${bestScore} de ${questions.length}`;
        scoreContainer.appendChild(bestScoreText);
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreContainer.classList.add('hidden');
    feedbackContainer.classList.add('hidden');
    container.classList.remove('hidden');
    displayQuestion();
}

nextButton.onclick = () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showScore();
        container.classList.add('hidden');
    }
};

restartButton.onclick = restartQuiz;

startButton.onclick = () => {
    cover.classList.add('hidden');
    tutorial.classList.remove('hidden');
};

tutorialNextButton.onclick = () => {
    tutorial.classList.add('hidden');
    container.classList.remove('hidden');
    shuffleArray(questions);
    currentQuestionIndex = 0;
    score = 0;
    displayQuestion();
};

soundToggle.onclick = () => {
    soundEnabled = !soundEnabled;
    soundToggle.textContent = soundEnabled ? '🔊 Som Ligado' : '🔇 Som Desligado';
};

themeToggle.onclick = () => {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️ Tema Claro' : '🌙 Tema Escuro';
};
